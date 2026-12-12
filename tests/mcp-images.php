<?php
declare(strict_types=1);

// Run: php -d extension=gd tests/mcp-images.php [--https]
// The optional network suite fetches real JPEG/PNG/WebP files from public HTTPS hosts.
require_once dirname(__DIR__) . '/app/Api.php';

if (PHP_SAPI === 'cli-server') {
    if ($_SERVER['REQUEST_URI'] === '/mcp') handle_mcp($_SERVER['REQUEST_METHOD']);
    if (str_starts_with($_SERVER['REQUEST_URI'], '/uploads/')) {
        $path = public_path(ltrim($_SERVER['REQUEST_URI'], '/'));
        if (is_file($path)) {
            header('Content-Type: ' . ((new finfo(FILEINFO_MIME_TYPE))->file($path)));
            readfile($path); exit;
        }
    }
    http_response_code(404); exit;
}

function image_test(bool $condition, string $message): void
{
    if (!$condition) throw new RuntimeException('FAIL: ' . $message);
}

function image_test_error(callable $action, string $code): void
{
    try { $action(); } catch (McpImageUploadException $error) {
        image_test($error->errorCode === $code, 'Expected ' . $code . ', got ' . $error->errorCode);
        return;
    }
    throw new RuntimeException('FAIL: Expected ' . $code);
}

image_test(function_exists('imagewebp') && function_exists('imagejpeg'), 'Enable PHP GD with JPEG/PNG/WebP for this test.');
$directory = sys_get_temp_dir() . '/nitross-mcp-images-' . bin2hex(random_bytes(6));
mkdir($directory, 0700, true);
putenv('DATABASE_PATH=' . $directory . '/test.sqlite');
putenv('PUBLIC_UPLOADS_PATH=' . $directory . '/uploads');
putenv('APP_SECRET=image-upload-test-secret-at-least-32-characters');
putenv('APP_ENV=testing');
putenv('MCP_API_TOKEN=mcp-image-test-token');
putenv('MCP_IMAGE_MAX_BYTES=8388608');
putenv('MCP_RATE_LIMIT_PER_MINUTE=1000');
$socket = stream_socket_server('tcp://127.0.0.1:0');
$address = stream_socket_get_name($socket, false); fclose($socket);
putenv('APP_ORIGIN=http://' . $address);
putenv('MCP_ORIGIN=http://' . $address);
$pdo = Database::pdo();
$pdo->prepare("INSERT INTO users (id, name, email, password_hash, role, created_at, updated_at) VALUES ('image-admin', 'Image Admin', 'image-admin@example.test', '', 'admin', ?, ?)")->execute([now_iso(), now_iso()]);

// Real fixtures have visible center/edge colors so crop behavior is measurable.
$canvas = imagecreatetruecolor(2400, 1200);
imagefill($canvas, 0, 0, imagecolorallocate($canvas, 220, 20, 20));
imagefilledrectangle($canvas, 400, 0, 2000, 1199, imagecolorallocate($canvas, 20, 150, 70));
$fixtures = [];
foreach (['jpeg', 'png', 'webp', 'gif'] as $format) {
    ob_start();
    $encoder = 'image' . $format;
    $encoder($canvas);
    $fixtures[$format] = (string) ob_get_clean();
}
imagedestroy($canvas);

$server = null;
$pipes = [];
try {
    $server = proc_open([PHP_BINARY, '-d', 'extension=gd', '-d', 'display_errors=0', '-S', $address, __FILE__], [0 => ['pipe', 'r'], 1 => ['file', $directory . '/server.log', 'a'], 2 => ['file', $directory . '/server.log', 'a']], $pipes);
    $ready = false;
    for ($i = 0; $i < 100; $i++) {
        $connection = @stream_socket_client('tcp://' . $address, $errno, $error, 0.1);
        if ($connection) { fclose($connection); $ready = true; break; }
        usleep(20000);
    }
    image_test($ready, 'MCP HTTP test server starts');
    $requestId = 0;
    $rpc = function (string $method, array $params = []) use ($address, &$requestId): array {
        $curl = curl_init('http://' . $address . '/mcp');
        curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 45, CURLOPT_PROXY => '', CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer mcp-image-test-token'], CURLOPT_POSTFIELDS => json_encode(['jsonrpc' => '2.0', 'id' => ++$requestId, 'method' => $method, 'params' => $params ?: new stdClass()])]);
        $raw = curl_exec($curl);
        image_test($raw !== false, 'HTTP request succeeds: ' . curl_error($curl));
        image_test(curl_getinfo($curl, CURLINFO_HTTP_CODE) === 200, 'MCP HTTP 200');
        curl_close($curl);
        $decoded = json_decode((string) $raw, true);
        image_test(is_array($decoded) && !isset($decoded['error']), 'Valid JSON-RPC result: ' . substr((string) $raw, 0, 300));
        return $decoded['result'];
    };
    $upload = function (array $arguments) use ($rpc): array {
        $result = $rpc('tools/call', ['name' => 'upload_blog_image', 'arguments' => $arguments + ['altText' => 'Featured image test']]);
        image_test(empty($result['isError']), 'Upload succeeds: ' . json_encode($result['content']));
        return $result['structuredContent']['asset'];
    };
    $verify = function (array $asset, bool $featured = true, bool $checkCenter = true) use ($address): void {
        foreach (['id', 'url', 'publicUrl', 'mimeType', 'sizeBytes', 'width', 'height', 'altText'] as $key) image_test(isset($asset[$key]), 'Asset returns ' . $key);
        image_test($asset['publicUrl'] === 'http://' . $address . $asset['url'], 'Absolute public website URL returned');
        $bytes = file_get_contents($asset['publicUrl']);
        $info = getimagesizefromstring($bytes);
        image_test(strlen($bytes) === $asset['sizeBytes'] && $info['mime'] === $asset['mimeType'], 'Stored public bytes match metadata');
        if ($featured) {
            image_test($asset['width'] === 1600 && $asset['height'] === 900 && $info[0] === 1600 && $info[1] === 900, '1600x900 featured crop');
            image_test(in_array($asset['mimeType'], ['image/webp', 'image/jpeg'], true), 'Featured output converted');
            image_test($asset['sizeBytes'] < 500000 && $asset['processing']['withinTarget'], 'Simple fixture compressed below 500 KB');
            if ($checkCenter) {
                $image = imagecreatefromstring($bytes);
                $center = imagecolorsforindex($image, imagecolorat($image, 800, 450));
                image_test($center['green'] > $center['red'] * 2, 'Crop preserves the center content');
                $croppedEdge = imagecolorsforindex($image, imagecolorat($image, 220, 450));
                image_test($croppedEdge['green'] > $croppedEdge['red'] * 2, 'Image is center-cropped rather than stretched');
                imagedestroy($image);
            }
        }
    };
    $tools = array_column($rpc('tools/list')['tools'], null, 'name');
    $definition = $tools['upload_blog_image'];
    image_test($definition['_meta']['openai/fileParams'] === ['file'], 'ChatGPT file bridge declared');
    image_test($definition['inputSchema']['properties']['file']['required'] === ['download_url', 'file_id'], 'Host file schema declares required fields');
    image_test(!isset($definition['inputSchema']['required']), 'Legacy upload fields remain optional alternatives');

    foreach (['jpeg', 'png', 'webp'] as $format) {
        $asset = $upload(['dataBase64' => base64_encode($fixtures[$format]), 'filename' => 'actual.' . $format]);
        $verify($asset);
        $asset = $upload(['dataBase64' => 'data:image/' . $format . ';base64,' . chunk_split(base64_encode($fixtures[$format]), 76, "\n")]);
        $verify($asset);
    }
    $transparent = imagecreatetruecolor(100, 100);
    imagealphablending($transparent, false); imagesavealpha($transparent, true);
    imagefill($transparent, 0, 0, imagecolorallocatealpha($transparent, 0, 0, 0, 127));
    ob_start(); imagepng($transparent); $transparentBytes = (string) ob_get_clean();
    imagedestroy($transparent);
    $transparentAsset = $upload(['dataBase64' => base64_encode($transparentBytes)]);
    $transparentOutput = imagecreatefromstring(file_get_contents($transparentAsset['publicUrl']));
    $pixel = imagecolorsforindex($transparentOutput, imagecolorat($transparentOutput, 800, 450));
    image_test($pixel['red'] > 245 && $pixel['green'] > 245 && $pixel['blue'] > 245, 'Transparency flattened onto white');
    imagedestroy($transparentOutput);
    $legacy = $upload(['dataBase64' => base64_encode($fixtures['gif']), 'purpose' => 'original']);
    $verify($legacy, false);
    image_test($legacy['mimeType'] === 'image/gif' && $legacy['width'] === 2400 && file_get_contents($legacy['publicUrl']) === $fixtures['gif'], 'Legacy GIF/original bytes preserved');
    $profile = $rpc('tools/call', ['name' => 'upload_profile_image', 'arguments' => ['profileType' => 'founder', 'dataBase64' => base64_encode($fixtures['png'])]]);
    image_test($profile['structuredContent']['asset']['width'] === 2400 && $profile['structuredContent']['assignToField'] === 'image_url', 'Profile upload dimensions and mapping unchanged');

    $errorCases = [
        [['dataBase64' => '%%%bad%%%'], 'INVALID_BASE64'],
        [['dataBase64' => 'YQ='], 'INVALID_BASE64'],
        [['dataBase64' => 'data:image/png,not-base64'], 'INVALID_BASE64'],
        [['dataBase64' => 'data:image/svg+xml;base64,' . base64_encode('<svg/>')], 'UNSUPPORTED_IMAGE_MIME'],
        [['dataBase64' => 'data:image/jpeg;base64,' . base64_encode($fixtures['png'])], 'UNSUPPORTED_IMAGE_MIME'],
        [['dataBase64' => 'data:application/vnd.openai.code-mode-image;base64,' . base64_encode('opaque')], 'OPAQUE_IMAGE_REFERENCE'],
        [['dataBase64' => base64_encode('{"mimeType":"application/vnd.openai.code-mode-image","id":"opaque"}')], 'OPAQUE_IMAGE_REFERENCE'],
        [['dataBase64' => base64_encode('file_opaque_image_id')], 'OPAQUE_IMAGE_REFERENCE'],
        [['file' => ['file_id' => 'file_opaque']], 'INACCESSIBLE_FILE_RESOURCE'],
        [['file' => ['download_url' => 'sandbox:/mnt/data/generated.png', 'file_id' => 'file_opaque']], 'OPAQUE_IMAGE_REFERENCE'],
        [['file' => ['download_url' => 'https://example.com/a.png', 'file_id' => 'file_opaque', 'mime_type' => 'application/vnd.openai.code-mode-image']], 'OPAQUE_IMAGE_REFERENCE'],
        [['dataBase64' => base64_encode('not an image')], 'IMAGE_PROCESSING_FAILED'],
        [['dataBase64' => base64_encode(substr($fixtures['png'], 0, 33))], 'IMAGE_PROCESSING_FAILED'],
        [['dataBase64' => base64_encode(str_repeat('x', mcp_image_max_bytes() + 1))], 'IMAGE_TOO_LARGE'],
        [['sourceUrl' => 'http://example.com/image.jpg'], 'INVALID_IMAGE_URL'],
        [['sourceUrl' => 'https://127.0.0.1/image.jpg'], 'INVALID_IMAGE_URL'],
        [['sourceUrl' => 'https://user:secret@example.com/image.jpg'], 'INVALID_IMAGE_URL'],
        [[], 'IMAGE_SOURCE_REQUIRED'],
    ];
    $before = (int) $pdo->query('SELECT COUNT(*) FROM media_assets')->fetchColumn();
    foreach ($errorCases as [$arguments, $expected]) {
        $result = $rpc('tools/call', ['name' => 'upload_blog_image', 'arguments' => $arguments]);
        $error = json_decode($result['content'][0]['text'], true)['error'] ?? [];
        image_test(($result['isError'] ?? false) && ($error['code'] ?? '') === $expected, 'Structured tool error ' . $expected . ': ' . json_encode($result));
    }
    image_test((int) $pdo->query('SELECT COUNT(*) FROM media_assets')->fetchColumn() === $before, 'Rejected uploads create no assets');
    foreach (['127.0.0.1', '10.0.0.1', '172.16.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1', '198.18.0.1', '224.0.0.1', '::1', '::ffff:127.0.0.1', 'fc00::1', 'fe80::1', '2001:db8::1', '2002:7f00:1::1', '64:ff9b::7f00:1'] as $ip) image_test(!mcp_image_public_ip($ip), 'SSRF address blocked: ' . $ip);
    foreach (['8.8.8.8', '1.1.1.1', '2606:4700:4700::1111'] as $ip) image_test(mcp_image_public_ip($ip), 'Public IP allowed: ' . $ip);
    putenv('MCP_IMAGE_MAX_BYTES=1024');
    image_test_error(fn() => mcp_image_decode_base64(base64_encode($fixtures['png'])), 'IMAGE_TOO_LARGE');
    putenv('MCP_IMAGE_MAX_BYTES=8388608');

    // Check encoder fallback and missing-dependency errors in isolated PHP runtimes.
    $require = 'require ' . var_export(dirname(__DIR__) . '/app/Api.php', true) . ';';
    $fallbackCode = $require . '$im=imagecreatetruecolor(100,100); ob_start(); imagepng($im); $b=ob_get_clean(); $out=mcp_image_prepare_featured($b,getimagesizefromstring($b)); exit($out["info"]["mime"] === "image/jpeg" ? 0 : 1);';
    $missingCode = $require . 'try { mcp_image_prepare_featured("x",[1,1,"mime"=>"image/png"]); } catch (McpImageUploadException $e) { exit($e->errorCode === "IMAGE_PROCESSING_FAILED" ? 0 : 1); } exit(1);';
    foreach ([['-d', 'extension=gd', '-d', 'disable_functions=imagewebp', '-r', $fallbackCode], ['-n', '-r', $missingCode]] as $options) {
        $child = proc_open(array_merge([PHP_BINARY], $options), [0 => ['pipe', 'r'], 1 => ['file', $directory . '/processing.log', 'a'], 2 => ['file', $directory . '/processing.log', 'a']], $childPipes);
        foreach ($childPipes as $pipe) fclose($pipe);
        image_test(proc_close($child) === 0, 'JPEG fallback / missing GD behavior');
    }

    if (in_array('--https', $argv, true)) {
        foreach ([
            'jpeg' => 'https://httpbin.org/image/jpeg',
            'png' => 'https://raw.githubusercontent.com/github/explore/main/topics/php/php.png',
            'webp' => 'https://www.gstatic.com/webp/gallery/1.webp',
        ] as $format => $url) {
            $asset = $upload(['sourceUrl' => $url]);
            $verify($asset, true, false);
            $asset = $upload(['file' => ['download_url' => $url, 'file_id' => 'host-fixture-' . $format, 'mime_type' => 'image/' . $format, 'file_name' => 'host-image.' . $format]]);
            $verify($asset, true, false);
        }
        foreach (['https://httpbin.org/status/404', 'https://httpbin.org/redirect-to?url=https://example.com/image.jpg'] as $url) {
            $result = $rpc('tools/call', ['name' => 'upload_blog_image', 'arguments' => ['file' => ['download_url' => $url, 'file_id' => 'expired-or-redirected']]]);
            image_test(($result['isError'] ?? false) && json_decode($result['content'][0]['text'], true)['error']['code'] === 'INACCESSIBLE_FILE_RESOURCE', 'HTTP failures and redirects rejected');
        }
        echo "Real HTTPS JPEG/PNG/WebP URL and host-file upload tests passed\n";
    }
    // Complete the requested editorial workflow with the returned hosted URL.
    $article = $rpc('tools/call', ['name' => 'create_or_update_blog', 'arguments' => ['title' => 'Image upload editorial workflow', 'contentHtml' => '<p>An article with a generated featured image.</p>', 'featuredImageUrl' => $asset['publicUrl'], 'seo' => ['socialImage' => $asset['publicUrl']], 'status' => 'review']]);
    $story = $article['structuredContent']['story'];
    image_test($story['status'] === 'review' && $story['imageUrl'] === $asset['publicUrl'] && $story['seo']['socialImage'] === $asset['publicUrl'], 'Hosted image assigned to featured and social fields before review');
    echo "MCP HTTP image upload, processing, validation, storage and article review tests passed\n";
} finally {
    if (is_resource($server)) { proc_terminate($server); proc_close($server); }
    foreach ($pipes as $pipe) if (is_resource($pipe)) fclose($pipe);
    // Remove only this test's freshly-created temporary directory.
    $files = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($directory, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST);
    foreach ($files as $file) { if ($file->isDir()) @rmdir($file->getPathname()); else @unlink($file->getPathname()); }
    @rmdir($directory);
}
