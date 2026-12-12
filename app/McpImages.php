<?php
declare(strict_types=1);

final class McpImageUploadException extends RuntimeException
{
    public function __construct(public string $errorCode, string $message)
    {
        parent::__construct($message);
    }
}

function mcp_image_file_schema(): array
{
    return [
        'type' => 'object',
        'description' => 'Host-provided image attachment. On compatible ChatGPT hosts, openai/fileParams supplies a temporary download_url and file_id. The server fetches bytes from download_url only; a file ID or local path alone cannot be resolved.',
        'properties' => [
            'download_url' => ['type' => 'string'],
            'file_id' => ['type' => 'string'],
            'mime_type' => ['type' => 'string'],
            'file_name' => ['type' => 'string'],
        ],
        'required' => ['download_url', 'file_id'],
        'additionalProperties' => false,
    ];
}

function mcp_image_max_bytes(): int
{
    return max(1024, min(32 * 1024 * 1024, (int) (env_value('MCP_IMAGE_MAX_BYTES', '8388608') ?? '8388608')));
}

function mcp_image_check_size(int $size): void
{
    if ($size > mcp_image_max_bytes()) {
        throw new McpImageUploadException('IMAGE_TOO_LARGE', 'Image exceeds the configured limit of ' . mcp_image_max_bytes() . ' bytes.');
    }
}

function mcp_image_is_opaque(string $value): bool
{
    return stripos($value, 'application/vnd.openai.code-mode-image') !== false
        || preg_match('#^(?:sandbox:|file:|image:|attachment:|/mnt/|[A-Za-z]:[\\\\/]|file[-_][A-Za-z0-9])#i', ltrim($value)) === 1;
}

function mcp_image_reject_opaque(string $value): void
{
    if (mcp_image_is_opaque($value)) {
        throw new McpImageUploadException('OPAQUE_IMAGE_REFERENCE', 'Received an opaque image reference or local path, not image bytes. Pass a host-provided file attachment with a temporary HTTPS download_url, actual Base64 image bytes, or a public HTTPS image URL. Nitross cannot resolve ChatGPT internal file IDs or sandbox paths.');
    }
}

function mcp_image_check_mime(string $mime): void
{
    $mime = strtolower(trim(explode(';', $mime, 2)[0]));
    mcp_image_reject_opaque($mime);
    if (!in_array($mime, ['', 'application/octet-stream', 'binary/octet-stream', 'image/jpeg', 'image/png', 'image/webp', 'image/gif'], true)) {
        throw new McpImageUploadException('UNSUPPORTED_IMAGE_MIME', 'Unsupported image MIME type. Upload JPEG, PNG, WebP or GIF image bytes.');
    }
}

/** A public address must also exclude non-global transition/shared/documentation ranges. */
function mcp_image_public_ip(string $ip): bool
{
    if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return false;
    $packed = inet_pton($ip);
    if ($packed === false) return false;
    if (strlen($packed) === 16 && (ord($packed[0]) & 0xe0) !== 0x20) return false;
    $denied = strlen($packed) === 4
        ? ['0.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8', '169.254.0.0/16', '192.0.0.0/24', '192.0.2.0/24', '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24', '224.0.0.0/4', '240.0.0.0/4']
        : ['::/96', '::ffff:0:0/96', '64:ff9b::/96', '64:ff9b:1::/48', '100::/64', '2001::/23', '2002::/16', '3fff::/20', 'fc00::/7', 'fe80::/10', 'ff00::/8'];
    foreach ($denied as $cidr) {
        [$network, $bits] = explode('/', $cidr);
        $networkBytes = inet_pton($network);
        $bytes = intdiv((int) $bits, 8);
        $remainder = (int) $bits % 8;
        if (substr($packed, 0, $bytes) === substr($networkBytes, 0, $bytes)
            && (!$remainder || ((ord($packed[$bytes]) ^ ord($networkBytes[$bytes])) & (255 << (8 - $remainder))) === 0)) return false;
    }
    return true;
}

/** Resolve once and pin the connection to the checked IP to prevent DNS rebinding. */
function mcp_image_remote_target(string $url): array
{
    mcp_image_reject_opaque($url);
    if (strlen($url) > 8192 || preg_match('/[\x00-\x20\x7f\\\\]/', $url)) {
        throw new McpImageUploadException('INVALID_IMAGE_URL', 'Image URL contains invalid characters.');
    }
    $parts = parse_url($url);
    if (!$parts || strtolower((string) ($parts['scheme'] ?? '')) !== 'https' || empty($parts['host'])
        || isset($parts['user']) || isset($parts['pass']) || isset($parts['fragment']) || (isset($parts['port']) && $parts['port'] !== 443)) {
        throw new McpImageUploadException('INVALID_IMAGE_URL', 'Use a public HTTPS image URL on port 443 without credentials or fragments.');
    }
    $host = strtolower(trim((string) $parts['host'], '[]'));
    if (filter_var($host, FILTER_VALIDATE_IP)) {
        $addresses = [$host];
    } else {
        if (!preg_match('/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/D', $host)) {
            throw new McpImageUploadException('INVALID_IMAGE_URL', 'Use a fully qualified public image hostname.');
        }
        $records = @dns_get_record($host, DNS_A | DNS_AAAA);
        $addresses = [];
        foreach ($records ?: [] as $record) {
            if (isset($record['ip'])) $addresses[] = $record['ip'];
            if (isset($record['ipv6'])) $addresses[] = $record['ipv6'];
        }
    }
    if (!$addresses) throw new McpImageUploadException('INACCESSIBLE_FILE_RESOURCE', 'The image host could not be resolved. Supply a fresh, accessible HTTPS download URL.');
    foreach ($addresses as $ip) {
        if (!mcp_image_public_ip($ip)) throw new McpImageUploadException('INVALID_IMAGE_URL', 'Private, local and reserved network destinations are not allowed.');
    }
    // Prefer IPv4 where available, without ever letting cURL resolve a different address.
    usort($addresses, fn($a, $b) => (int) str_contains($a, ':') <=> (int) str_contains($b, ':'));
    return ['host' => $host, 'ip' => $addresses[0]];
}

function mcp_image_download(string $url): array
{
    $target = mcp_image_remote_target($url);
    if (!function_exists('curl_init')) throw new McpImageUploadException('INACCESSIBLE_FILE_RESOURCE', 'Secure image downloads require the PHP cURL extension. Use actual Base64 image bytes or enable cURL.');
    $bytes = '';
    $contentType = '';
    $tooLarge = false;
    $curl = curl_init($url);
    $ip = str_contains($target['ip'], ':') ? '[' . $target['ip'] . ']' : $target['ip'];
    curl_setopt_array($curl, [
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_REDIR_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_MAXREDIRS => 0,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_PROXY => '',
        CURLOPT_USERAGENT => 'Nitross-MCP-Image-Upload/1.0',
        CURLOPT_HTTPHEADER => ['Accept: image/jpeg, image/png, image/webp, image/gif', 'Accept-Encoding: identity'],
        CURLOPT_HEADERFUNCTION => function ($handle, string $line) use (&$tooLarge, &$contentType): int {
            if (stripos($line, 'Content-Length:') === 0 && (float) trim(substr($line, 15)) > mcp_image_max_bytes()) {
                $tooLarge = true;
                return 0;
            }
            if (stripos($line, 'Content-Type:') === 0) $contentType = strtolower(trim(explode(';', substr($line, 13), 2)[0]));
            return strlen($line);
        },
        CURLOPT_WRITEFUNCTION => function ($handle, string $chunk) use (&$bytes, &$tooLarge): int {
            if (strlen($bytes) + strlen($chunk) > mcp_image_max_bytes()) { $tooLarge = true; return 0; }
            $bytes .= $chunk;
            return strlen($chunk);
        },
    ]);
    if (!filter_var($target['host'], FILTER_VALIDATE_IP)) {
        curl_setopt($curl, CURLOPT_RESOLVE, [$target['host'] . ':443:' . $ip]);
    }
    $success = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);
    if ($tooLarge) mcp_image_check_size(mcp_image_max_bytes() + 1);
    if ($success === false || $status !== 200 || $bytes === '') {
        // Do not echo signed URLs, tokens or cURL diagnostics into logs/tool results.
        throw new McpImageUploadException('INACCESSIBLE_FILE_RESOURCE', 'Image download failed' . ($status ? ' (HTTP ' . $status . ')' : '') . '. The URL must return image bytes with HTTP 200 over trusted HTTPS, without redirects. File links may expire; request a fresh host-provided attachment.');
    }
    mcp_image_check_mime($contentType);
    return ['bytes' => $bytes, 'mime' => $contentType];
}

function mcp_image_decode_base64(string $data): array
{
    mcp_image_reject_opaque($data);
    $mime = '';
    if (str_starts_with(strtolower($data), 'data:')) {
        if (!preg_match('#^data:([^;,]+);base64,(.*)$#isD', $data, $match)) {
            throw new McpImageUploadException('INVALID_BASE64', 'Use raw Base64 image bytes or data:image/jpeg;base64,..., data:image/png;base64,... or data:image/webp;base64,... .');
        }
        $mime = strtolower($match[1]);
        mcp_image_check_mime($mime);
        $data = $match[2];
    }
    // Bound both the encoded input and decoded allocation. Whitespace wrapping is allowed.
    if (strlen($data) > (int) ceil(mcp_image_max_bytes() / 3) * 4 + 65536) mcp_image_check_size(mcp_image_max_bytes() + 1);
    $data = preg_replace('/\s+/', '', $data) ?? '';
    if ($data === '' || !preg_match('#^[A-Za-z0-9+/]*={0,2}$#D', $data) || strlen($data) % 4 === 1
        || (str_contains($data, '=') && strlen($data) % 4 !== 0)) {
        throw new McpImageUploadException('INVALID_BASE64', 'The image payload is not valid standard Base64. Encode the actual binary image file, not its name, reference or URL.');
    }
    $bytes = base64_decode($data, true);
    if (!is_string($bytes) || $bytes === '' || rtrim(base64_encode($bytes), '=') !== rtrim($data, '=')) {
        throw new McpImageUploadException('INVALID_BASE64', 'The image payload is invalid or truncated Base64. Send complete image bytes.');
    }
    mcp_image_check_size(strlen($bytes));
    // References are sometimes Base64-wrapped. They remain references after decoding.
    mcp_image_reject_opaque(substr($bytes, 0, 4096));
    return ['bytes' => $bytes, 'mime' => $mime];
}

function mcp_image_receive(array $arguments): array
{
    $sourceUrl = trim((string) ($arguments['sourceUrl'] ?? ''));
    $data = trim((string) ($arguments['dataBase64'] ?? ''));
    // Keep legacy sourceUrl precedence when both legacy fields are present.
    if ($sourceUrl !== '') {
        return mcp_image_download($sourceUrl) + ['filename' => basename(parse_url($sourceUrl, PHP_URL_PATH) ?: 'remote-image')];
    }
    if ($data !== '') return mcp_image_decode_base64($data) + ['filename' => 'mcp-image'];
    if (array_key_exists('file', $arguments)) {
        $file = $arguments['file'];
        if (!is_array($file) || empty($file['download_url']) || !is_string($file['download_url'])) {
            if (is_string($file)) mcp_image_reject_opaque($file);
            if (is_array($file)) mcp_image_reject_opaque((string) ($file['mime_type'] ?? ''));
            throw new McpImageUploadException('INACCESSIBLE_FILE_RESOURCE', 'The host must supply file.download_url and file.file_id. A file ID, resource URI or sandbox path alone is not accessible to Nitross.');
        }
        mcp_image_check_mime((string) ($file['mime_type'] ?? ''));
        if (empty($file['file_id'])) throw new McpImageUploadException('INACCESSIBLE_FILE_RESOURCE', 'The host-provided file attachment is missing file_id.');
        return mcp_image_download(trim($file['download_url'])) + ['filename' => (string) ($file['file_name'] ?? 'attached-image'), 'declaredMime' => (string) ($file['mime_type'] ?? '')];
    }
    throw new McpImageUploadException('IMAGE_SOURCE_REQUIRED', 'Provide dataBase64, sourceUrl, or a host-provided file attachment containing an accessible download_url.');
}

function mcp_image_validate(string $bytes, array $declaredMimes = []): array
{
    mcp_image_check_size(strlen($bytes));
    $info = @getimagesizefromstring($bytes);
    if (!$info) {
        $detected = (new finfo(FILEINFO_MIME_TYPE))->buffer($bytes) ?: '';
        if (str_starts_with($detected, 'image/') || in_array($detected, ['application/pdf', 'application/zip'], true)) mcp_image_check_mime($detected);
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'The supplied bytes do not contain a valid JPEG, PNG, WebP or GIF image. Do not send an encoded image reference in place of the image file.');
    }
    mcp_image_check_mime((string) ($info['mime'] ?? ''));
    if (!image_dimensions_are_safe($info)) throw new McpImageUploadException('IMAGE_TOO_LARGE', 'Image dimensions exceed the safe processing limit: at most 12000 pixels per side and 40 million pixels total.');
    foreach ($declaredMimes as $mime) {
        $mime = strtolower(trim(explode(';', $mime, 2)[0]));
        mcp_image_check_mime($mime);
        if (str_starts_with($mime, 'image/') && $mime !== $info['mime']) {
            throw new McpImageUploadException('UNSUPPORTED_IMAGE_MIME', 'The declared image MIME type does not match the actual image bytes.');
        }
    }
    return $info;
}

function mcp_image_prepare_featured(string $bytes, array $info): array
{
    if (!function_exists('imagecreatefromstring') || (!function_exists('imagewebp') && !function_exists('imagejpeg'))) {
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'Featured image processing requires PHP GD with WebP or JPEG encoding enabled.');
    }
    $limit = trim((string) ini_get('memory_limit'));
    $memory = (int) $limit;
    if (preg_match('/[gmk]$/i', $limit, $unit)) $memory *= 1024 ** (strpos('kmg', strtolower($unit[0])) + 1);
    $estimated = $info[0] * $info[1] * 8 + 1600 * 900 * 8 + strlen($bytes) * 2 + 16 * 1024 * 1024;
    if ($memory > 0 && $estimated + memory_get_usage(true) > $memory) {
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'The server has insufficient memory to safely process these image dimensions. Supply a smaller image or increase PHP memory_limit.');
    }
    $source = null;
    $canvas = null;
    try {
        $source = @imagecreatefromstring($bytes);
        if (!$source) throw new RuntimeException('Image decoder failed.');
        // Honor common JPEG camera orientations before the center crop. EXIF is stripped on output.
        if ($info['mime'] === 'image/jpeg' && function_exists('exif_read_data')) {
            $exifStream = fopen('php://temp', 'w+b');
            if ($exifStream) {
                try {
                    fwrite($exifStream, $bytes); rewind($exifStream);
                    $exif = @exif_read_data($exifStream);
                    $orientation = (int) ($exif['Orientation'] ?? 1);
                    if (in_array($orientation, [2, 4, 5, 7], true)) imageflip($source, IMG_FLIP_HORIZONTAL);
                    $angle = match ($orientation) { 3, 4 => 180, 6, 7 => -90, 5, 8 => 90, default => 0 };
                    if ($angle !== 0) {
                        $rotated = imagerotate($source, $angle, 0);
                        if (!$rotated) throw new RuntimeException('Image orientation failed.');
                        imagedestroy($source); $source = $rotated;
                    }
                } finally { fclose($exifStream); }
            }
        }
        $width = imagesx($source); $height = imagesy($source);
        $cropWidth = min($width, (int) round($height * 16 / 9));
        $cropHeight = min($height, (int) round($width * 9 / 16));
        $canvas = imagecreatetruecolor(1600, 900);
        if (!$canvas) throw new RuntimeException('Image canvas failed.');
        // Flatten transparency onto white so JPEG/WebP output has predictable appearance.
        imagefill($canvas, 0, 0, imagecolorallocate($canvas, 255, 255, 255));
        if (!imagecopyresampled($canvas, $source, 0, 0, intdiv($width - $cropWidth, 2), intdiv($height - $cropHeight, 2), 1600, 900, max(1, $cropWidth), max(1, $cropHeight))) throw new RuntimeException('Image resize failed.');
        $webp = function_exists('imagewebp') && (imagetypes() & IMG_WEBP);
        $encoded = '';
        $quality = 86;
        foreach ([86, 80, 74, 68, 62] as $quality) {
            ob_start();
            try {
                $success = $webp ? @imagewebp($canvas, null, $quality) : @imagejpeg($canvas, null, $quality);
                $encoded = (string) ob_get_contents();
            } finally { ob_end_clean(); }
            if (!$success || $encoded === '') throw new RuntimeException('Image encoding failed.');
            if (strlen($encoded) < 500000) break;
        }
        $outputInfo = @getimagesizefromstring($encoded);
        if (!$outputInfo || $outputInfo[0] !== 1600 || $outputInfo[1] !== 900) throw new RuntimeException('Image output validation failed.');
        mcp_image_check_size(strlen($encoded));
        return ['bytes' => $encoded, 'info' => $outputInfo, 'processing' => ['preset' => 'featured', 'quality' => $quality, 'targetBytes' => 500000, 'withinTarget' => strlen($encoded) < 500000]];
    } catch (McpImageUploadException $error) {
        throw $error;
    } catch (Throwable $error) {
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'The image could not be decoded, resized or encoded. Supply a complete image and ensure PHP GD supports its format.');
    } finally {
        if ($source) imagedestroy($source);
        if ($canvas) imagedestroy($canvas);
    }
}

/** Profile uploads deliberately retain original dimensions/bytes for backward compatibility. */
function store_mcp_image_asset(array $arguments, string $userId, bool $articleImage = true): array
{
    $received = mcp_image_receive($arguments);
    $bytes = $received['bytes'];
    $info = mcp_image_validate($bytes, [$received['mime'], $received['declaredMime'] ?? '']);
    $purpose = $articleImage ? (string) ($arguments['purpose'] ?? 'featured') : 'original';
    if (!in_array($purpose, ['featured', 'original'], true)) throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'Image purpose must be featured or original.');
    $processed = [];
    if ($purpose === 'featured') {
        $processed = mcp_image_prepare_featured($bytes, $info);
        $bytes = $processed['bytes']; $info = $processed['info'];
    }
    $mime = $info['mime'];
    $extension = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'][$mime];
    $relativeDir = 'uploads/' . gmdate('Y/m');
    $absoluteDir = public_path($relativeDir);
    if (!is_dir($absoluteDir) && !@mkdir($absoluteDir, 0775, true) && !is_dir($absoluteDir)) {
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'Nitross media storage is not writable.');
    }
    $storedName = uuid_value('media-') . '.' . $extension;
    $target = $absoluteDir . '/' . $storedName;
    $url = '/' . $relativeDir . '/' . $storedName;
    $id = uuid_value('MED-');
    $pdo = Database::pdo();
    try {
        if (@file_put_contents($target, $bytes, LOCK_EX) !== strlen($bytes)) throw new RuntimeException('Image storage failed.');
        $pdo->beginTransaction();
        $filename = basename(str_replace('\\', '/', (string) ($arguments['filename'] ?? $received['filename'])));
        $pdo->prepare('INSERT INTO media_assets (id, uploader_user_id, original_name, stored_name, url, mime_type, size_bytes, width, height, alt_text, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$id, $userId, substr($filename, 0, 240), $storedName, $url, $mime, strlen($bytes), (int) $info[0], (int) $info[1], substr((string) ($arguments['altText'] ?? ''), 0, 500), now_iso()]);
        enqueue_background_job('media.variants', ['mediaAssetId' => $id]);
        audit_log($userId, 'mcp.media_upload', 'media_asset', $id);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        if (is_file($target)) @unlink($target);
        throw new McpImageUploadException('IMAGE_PROCESSING_FAILED', 'The image could not be stored in Nitross media storage.');
    }
    $stmt = $pdo->prepare('SELECT * FROM media_assets WHERE id = ?');
    $stmt->execute([$id]);
    $asset = public_media_asset($stmt->fetch());
    $asset['publicUrl'] = rtrim(app_origin(), '/') . $url;
    if (isset($processed['processing'])) $asset['processing'] = $processed['processing'];
    return $asset;
}
