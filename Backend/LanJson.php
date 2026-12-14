<?php
declare(strict_types=1);
session_start();

const LANGUAGES = ['nl', 'en', 'fy'];
const BASE_DIR = __DIR__ . '/LanJsons';

function respond(int $status, array $body): never {
    http_response_code($status);
    exit(json_encode($body, JSON_UNESCAPED_UNICODE));
}

const TYPES = ['restaurant' => 'Restaurant', 'park' => 'Park'];

function resolvePath(string $type, string $lang, string $slug): ?string {
    if (!isset(TYPES[$type])) return null;
    if (!in_array($lang, LANGUAGES, true)) return null;
    if (!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) return null;

    return BASE_DIR . '/' . strtoupper($lang) . '/' . TYPES[$type] . '/' . $slug . '.json';
}

function adminCheck() {
    $isAdmin = !empty($_SESSION['is_admin']);

    $Cond2 = json_decode(file_get_contents('php://input'), true);
    $SecurityPass = isset($Cond2['myString']) && $Cond2['myString'] === 'wasdwasd';

    if (!($isAdmin || $SecurityPass)) {
        respond(401, ['error' => 'Not logged in']);
    }

}

function handleRead(string $path): never {
    if (!is_file($path)) {

        $folder = dirname($path); // the folder the file should be in
        
        respond(404, [
            'error'         => 'Not found',
            'looked_for'    => basename($path),
            'folder_exists' => is_dir($folder),
            // scandir lists what PHP really sees; array_values makes it a clean JSON list
            'files_in_folder' => is_dir($folder) ? array_values(array_diff(scandir($folder), ['.', '..'])) : [],
        ]);
    }

    readfile($path);
    exit;
}

function handleSave(string $path): never
{
    adminCheck();

    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)
        || !isset($data['text_1'], $data['text_2'])
        || !is_string($data['text_1'])
        || !is_string($data['text_2'])) {
        respond(422, ['error' => 'Invalid content']);
    }

    $clean = [
        'text_1'  => $data['text_1'],
        'text_2' => $data['text_2'],
    ];

    if (is_file($path)) copy($path, $path . '.bak');
    $tmp = $path . '.tmp';
    file_put_contents($tmp, json_encode($clean, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    rename($tmp, $path);

    respond(200, ['ok' => true]);
}

header('Content-Type: application/json; charset=utf-8');

$path = resolvePath($_GET['type'] ?? '' ,$_GET['lang'] ?? '', $_GET['slug'] ?? '');
if ($path === null) {
    respond(400, ['error' => 'Invalid type, language or slug']);
}

match ($_SERVER['REQUEST_METHOD']) {
    'GET'   => handleRead($path),
    'PUT'   => handleSave($path),
    default => (function () {
        header('Allow: GET, PUT');
        respond(405, ['error' => 'Method not allowed']);
    })(),
};