# MCP image uploads

`upload_blog_image` imports actual JPEG, PNG, WebP or GIF bytes into Nitross storage. It preserves the existing `dataBase64`, `sourceUrl`, `filename`, `altText` inputs and `asset` response. It adds a host-provided `file` input, `purpose`, `asset.publicUrl`, and featured-image processing. Article creation fields and editorial statuses are unchanged.

## Investigation and ChatGPT support

The previous uploader already accepted valid raw Base64 through PHP's strict `base64_decode`, checked byte size, and used `getimagesizefromstring` to identify images. It also removed everything before the first comma, which incidentally accepted standard data URLs without validating their MIME header. Its generic “Only valid image files can be uploaded” error correctly rejected decoded opaque references: encoding a reference does not turn it into an image. The old remote downloader followed redirects and did not protect private network destinations; it has been replaced with the bounded HTTPS downloader described below.

As verified against OpenAI's documentation on December 12, 2026, compatible ChatGPT hosts support file inputs declared in a tool descriptor's `_meta["openai/fileParams"]`. Nitross now declares `["file"]`. The schema defines all four documented snake-case fields, requiring only `download_url` and `file_id`. The host, when it supports and authorizes that file, supplies a temporary download URL. Nitross retrieves actual binary content from that URL immediately, validates it, processes it and stores its own copy. No manual download or third-party image-hosting step is required when the host supplies this attachment.

```json
{
  "file": {
    "download_url": "https://host-provided-temporary-download-url.example/generated-image.png",
    "file_id": "host-provided-file-id",
    "mime_type": "image/png",
    "file_name": "generated-image.png"
  },
  "altText": "Describe the generated featured image",
  "purpose": "featured"
}
```

The URL and ID above are shape examples, not working resources. The host must populate real values; the model must not fabricate or derive a download URL from a file ID. This is the Apps SDK/OpenAI file-parameter extension, not GPT Actions' separate `openaiFileIdRefs` mechanism. Adding an `openaiFileIdRefs` property to a generic MCP tool does not enable that Actions bridge.

`application/vnd.openai.code-mode-image` is an opaque host-side image reference in the reported failing workflow. Nitross has no resolver for it. Local paths such as `sandbox:/mnt/data/image.png`, bare file IDs and resource URIs do not expose bytes to a remote server. Standard MCP resource reads retrieve server-provided resources for a client; they do not grant this server access to ChatGPT's private image store, another server's files, or the client's filesystem. An embedded resource must be materialized as actual bytes/Base64 by a capable host before using `dataBase64`.

**Host-side limit:** declaring a file input does not guarantee that every ChatGPT surface will export every generated image. If the host only returns an opaque code-mode reference and cannot supply an authorized file parameter/download URL or actual bytes, a server-only change cannot complete the transfer. Retry using the host's supported file attachment flow, or supply actual image bytes through a capable client. Do not retry by Base64-encoding the opaque reference. Hosts with widget file APIs can obtain a fresh temporary URL using `window.openai.getFileDownloadUrl` for files authorized to that app; Nitross itself cannot call this client-side API or exchange an arbitrary ChatGPT ID for bytes.

Deploy the updated MCP code and refresh/reconnect the Nitross connection so ChatGPT receives the new file schema and metadata. If the website and MCP use separate checkouts, deploy both and use a shared `PUBLIC_UPLOADS_PATH` so the returned public website URL serves the uploaded file. The server advertises MCP version `1.6.0`.

Sources:

- [OpenAI reference: define file inputs and runtime file objects](https://developers.openai.com/plugins/reference#define-file-inputs)
- [OpenAI reference: file APIs and authorized temporary download URLs](https://developers.openai.com/plugins/reference#file-apis)
- [OpenAI GPT Actions file transfer](https://developers.openai.com/api/docs/actions/sending-files) describes a separate integration.
- [MCP 2025-06-18 tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) describes JSON tool arguments and resource content in tool results.

## Other supported methods

Supply actual image bytes as raw standard Base64:

```json
{"dataBase64":"<Base64 of the binary image file>","filename":"featured.png","altText":"Image description"}
```

Or use a standard Base64 data URL. JPEG, PNG and WebP are explicitly supported, along with existing GIF uploads:

```text
data:image/jpeg;base64,...
data:image/png;base64,...
data:image/webp;base64,...
data:image/gif;base64,...
```

Whitespace-wrapped Base64 is accepted. Invalid alphabet, malformed padding, truncated encodings and MIME/byte mismatches are rejected. MIME declarations never override the detected image type. Known opaque references are also rejected after Base64 decoding. An unrecognized opaque token that contains no identifiable reference marker still fails image validation; arbitrary tokens never become accepted images.

A public HTTPS image URL remains supported:

```json
{"sourceUrl":"https://example.com/actual-image.webp","altText":"Image description"}
```

Only HTTPS on port 443 is allowed. Credentials, local/private/reserved addresses, redirects and unsupported response MIME types are rejected. DNS results are checked and the connection is pinned to a checked public IP to prevent DNS rebinding. TLS certificate and hostname verification remain enabled; proxy environment settings are not used. The downloader requires HTTP 200, has a 10-second connect timeout and 30-second total timeout, and enforces byte limits while streaming regardless of `Content-Length`. HTML landing pages, expired links and metadata objects are not image files. Signed download URLs are not persisted or echoed in error messages. Obtain a fresh attachment if a URL expires or redirects.

Use one source per call. For compatibility with legacy calls, nonempty `sourceUrl` takes precedence over `dataBase64`; a nonempty `dataBase64` takes precedence over `file`.

## Processing and storage

`purpose` defaults to `featured`. Nitross checks dimensions before decoding, honors JPEG orientation when EXIF support is available, center-crops to 16:9 and resizes to exactly **1600 × 900**. It flattens transparency onto white and encodes WebP when GD supports it, otherwise JPEG. Metadata is stripped by re-encoding; animated GIF input becomes a static featured image. Quality is reduced from 86 down to 62 while trying to stay below **500,000 bytes**. Highly detailed images may remain larger to preserve useful quality; `asset.processing.withinTarget` reports whether the target was met. No output bypasses the configured image byte limit.

Use `purpose: "original"` for inline media whose original dimensions, encoding or animation must be preserved. Company logos and founder headshots uploaded with the existing profile tools retain original bytes and dimensions automatically; they do not receive the article crop. Existing media records are not modified.

Deployment requires PHP GD with JPEG, PNG and preferably WebP support for featured images, plus PHP cURL for remote/file downloads. GD is not required for the legacy original-storage path. The default decoded/downloaded size limit is **8 MiB**, configurable with `MCP_IMAGE_MAX_BYTES` (bounded to 1 KiB–32 MiB). The existing dimension safety cap remains 12,000 pixels per side and 40 million pixels total. Featured processing also checks PHP memory headroom before decoding. Missing encoders or insufficient processing memory return a descriptive processing error.

Base64 increases request size by about one third. The default 12 MiB `MCP_REQUEST_MAX_BYTES` accommodates an 8 MiB image plus Base64 overhead; web-server limits must also allow the request. Requests larger than that transport limit still return HTTP 413 `REQUEST_TOO_LARGE` before tool execution. The `file` or `sourceUrl` methods avoid putting image bytes into the incoming JSON body. Raising the image limit alone does not raise MCP or web-server request limits.

The processed image is stored under the existing `uploads/YYYY/MM` media path (or configured shared uploads root), recorded in `media_assets`, and queued for the existing responsive variants. Database/storage failures roll back the record and remove the newly written file.

## Response and article approval workflow

Success returns the existing `asset` object, including:

| Field | Meaning |
| --- | --- |
| `id` | Asset ID |
| `url` | Existing relative media URL, retained for compatibility |
| `publicUrl` | Absolute hosted URL on `APP_ORIGIN`; use for articles and social metadata |
| `mimeType` | Actual stored MIME type |
| `sizeBytes` | Actual stored file size |
| `width`, `height` | Actual stored dimensions |
| `altText` | Stored image description |
| `processing` | Featured preset, encoding quality, target bytes and `withinTarget` |

After generation, call `upload_blog_image` using the host-provided `file` attachment when available. Once upload succeeds, use **the same returned `asset.publicUrl`** in both article fields:

```json
{
  "title": "Article title",
  "contentHtml": "<p>Article body.</p>",
  "featuredImageUrl": "<asset.publicUrl from the successful upload>",
  "seo": {"socialImage": "<the same asset.publicUrl>"},
  "status": "review"
}
```

Submit that object to `create_or_update_blog`. The upload does not publish an article or change its approval state.

## Tool errors

Image failures use MCP tool execution results with `isError: true`, rather than accepting invalid image content. The text content contains JSON of this form:

```json
{"error":{"code":"OPAQUE_IMAGE_REFERENCE","message":"Received an opaque image reference or local path, not image bytes. ..."}}
```

| Code | Meaning |
| --- | --- |
| `INVALID_BASE64` | Invalid Base64 alphabet, padding, encoding or data-URL format |
| `UNSUPPORTED_IMAGE_MIME` | Unsupported MIME type or declaration that disagrees with the image bytes |
| `INACCESSIBLE_FILE_RESOURCE` | Missing/unresolvable host file attachment, unavailable resource, expired URL, TLS/download failure, non-200 response or redirect |
| `OPAQUE_IMAGE_REFERENCE` | Recognized opaque code-mode image, local path or internal file reference supplied instead of bytes |
| `IMAGE_TOO_LARGE` | Configured image byte limit or dimension safety cap exceeded |
| `IMAGE_PROCESSING_FAILED` | Invalid image file, failed decode/resize/encode, unavailable processing dependency, insufficient memory or media-storage failure |
| `INVALID_IMAGE_URL` | Non-HTTPS URL, credentials, disallowed port, invalid hostname or private/reserved network destination |
| `IMAGE_SOURCE_REQUIRED` | No supported image input provided |

Authentication failures and malformed JSON-RPC requests retain the existing protocol/HTTP error handling. Success keeps the existing `asset` response shape; no error result is disguised as a successful asset.

## Validation

```sh
php tests/smoke.php
php tests/mcp-images.php
php tests/mcp-images.php --https
```

On the development Windows XAMPP installation, GD is installed but disabled in the default CLI configuration. Run the image suite with `php -d extension=gd tests/mcp-images.php --https`; production must enable GD in its PHP configuration.

The suite starts an authenticated local HTTP MCP server with isolated temporary database/media storage. It uploads real JPEG/PNG/WebP bytes as raw Base64 and standard data URLs, retrieves the resulting public files, checks metadata/dimensions/crop/compression, checks legacy GIF and profile preservation, and submits an article for review with the returned URL in both fields. It checks transparency flattening, JPEG encoder fallback, missing-GD errors, malformed/opaque/oversize input errors, truncated image bytes, MIME mismatches, private-network destinations and rejection without asset creation. `--https` additionally uploads real images from public HTTPS hosts using both `sourceUrl` and host-file-shaped arguments, and checks inaccessible/redirect responses.

These tests exercise the actual Nitross HTTP MCP transport and real remote image downloads. They simulate the host's documented file object; they do **not** prove that a particular live ChatGPT session can export an opaque generated image. That final host-dependent behavior must be verified after deploying and reconnecting with a ChatGPT surface that supports file params.
