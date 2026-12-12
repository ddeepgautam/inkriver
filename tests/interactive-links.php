<?php
declare(strict_types=1);
// A separate local HTTP fixture checks real status handling without external requests.
if (PHP_SAPI === 'cli-server') {
    if ($_SERVER['REQUEST_URI'] === '/stories/redirect') { header('Location: /stories/ok', true, 302); exit; }
    http_response_code($_SERVER['REQUEST_URI'] === '/stories/ok' ? 200 : 404);
    echo '<article>Fixture article</article>';
    exit;
}
$db = tempnam(sys_get_temp_dir(), 'nitross-links-');
putenv('DATABASE_PATH=' . $db);
putenv('APP_SECRET=interactive-tests-secret-at-least-32-characters');
require_once dirname(__DIR__) . '/app/Api.php';
function check(bool $ok, string $message): void { if (!$ok) throw new RuntimeException($message); }
$block = ['type' => 'calculator', 'question' => 'Profit', 'inputs' => [['key' => 'revenue', 'default' => 100], ['key' => 'costs', 'default' => 20]], 'outputs' => [['label' => 'Profit', 'formula' => '(revenue - costs) * 0.8']]];
$normalized = normalize_interactive_blocks([$block, array_merge($block, ['type' => 'dashboard']), ['type' => 'poll', 'options' => ['Yes', 'No']]]);
check(count($normalized) === 3 && $normalized[0]['outputs'][0]['formula'] === '(revenue - costs) * 0.8' && $normalized[1]['type'] === 'dashboard', 'Interactive types survive normalization');
foreach (['alert(1)', 'revenue + unknown', 'revenue ** costs', '(revenue + costs', 'revenue; fetch(1)', 'revenue costs'] as $formula) {
    $invalid = $block; $invalid['outputs'][0]['formula'] = $formula;
    $rejected = false;
    try { normalize_interactive_blocks([$invalid]); } catch (RuntimeException) { $rejected = true; }
    check($rejected, 'Unsafe or malformed formula rejected: ' . $formula);
}
$tools = array_column(mcp_tool_definitions(), null, 'name');
check(isset($tools['find_internal_links']), 'Link discovery advertised');
check(in_array('calculator', $tools['create_or_update_blog']['inputSchema']['properties']['interactiveBlocks']['items']['properties']['type']['enum'], true), 'Calculator schema advertised');
$socket = stream_socket_server('tcp://127.0.0.1:0');
$address = stream_socket_get_name($socket, false); fclose($socket);
putenv('APP_ORIGIN=http://' . $address);
$log = tempnam(sys_get_temp_dir(), 'nitross-http-');
$server = proc_open([PHP_BINARY, '-S', $address, __FILE__], [0 => ['pipe', 'r'], 1 => ['file', $log, 'a'], 2 => ['file', $log, 'a']], $pipes);
try {
    $ready = false;
    for ($i = 0; $i < 50; $i++) {
        $connection = @stream_socket_client('tcp://' . $address, $errno, $error, 0.1);
        if ($connection) { fclose($connection); $ready = true; break; }
        usleep(20000);
    }
    check($ready, 'HTTP fixture starts');
    $story = ['id' => 'test', 'slug' => 'ok', 'title' => 'Test', 'status' => 'published', 'updatedAt' => '2026-12-12T00:00:00Z'];
    check(blog_public_url_state($story)['publicUrlVerification']['status'] === 'not_checked', 'Publication is not verification');
    $verified = blog_public_url_state($story, true);
    check($verified['publicUrlVerification']['verified'] && $verified['publicUrlVerification']['httpStatus'] === 200, 'HTTP 200 verified');
    check(blog_public_url_state($story)['publicUrlVerification']['checkedAt'] === $verified['publicUrlVerification']['checkedAt'], 'Verification persists');
    check(blog_public_url_state(array_merge($story, ['updatedAt' => 'changed']))['publicUrlVerification']['status'] === 'not_checked', 'Edits invalidate verification');
    foreach (['missing' => 404, 'redirect' => 302] as $slug => $status) {
        $result = blog_public_url_state(array_merge($story, ['slug' => $slug]), true);
        check(!$result['publicUrlVerification']['verified'] && $result['publicUrlVerification']['httpStatus'] === $status, 'Non-200 responses rejected without redirects');
    }
    $draft = blog_public_url_state(array_merge($story, ['status' => 'draft']), true);
    check($draft['publicUrl'] === '' && !$draft['publicUrlVerification']['verified'], 'Draft URLs never verified');
    $cache = document_value('internal-link-verifications', []);
    $cache[$verified['publicUrl']]['checkedAt'] = '2000-01-01T00:00:00Z';
    Database::pdo()->prepare('UPDATE platform_documents SET value_json = ? WHERE key = ?')->execute([json_encode($cache), 'internal-link-verifications']);
    check(blog_public_url_state($story)['publicUrlVerification']['status'] === 'stale', 'Old checks expire');
    echo "Interactive and public link tests passed\n";
} finally {
    proc_terminate($server); proc_close($server);
    foreach ([$log, $db, $db . '-wal', $db . '-shm'] as $file) if (is_file($file)) @unlink($file);
}
