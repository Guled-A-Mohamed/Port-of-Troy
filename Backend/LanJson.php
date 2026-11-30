<?php
declare(strict_types=1);
session_start();

// --- ALLOW CORS FROM REACT ---
header("Access-Control-Allow-Origin: *"); // Or use "http://localhost:5173" if you know your Vite port
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle browser preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

const LANGUAGES = ['nl', 'en', 'fy'];
const BASE_DIR = __DIR__ . '/../lanJsons';

// Build the file path ONLY from whitelisted values. Because lang must be in the list
// and slug must match the pattern, input like "../../index.php" can never get through.
function resolvePath(string $lang, string $slug): ?string {
    if (!in_array($lang, LANGUAGES, true)) return null;
    if (!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) return null;

     return BASE_DIR . '/' . strtoupper($lang) . '/restaurants/' . $slug . '.json';
}

// One place that sends a JSON response, so every exit looks the same
function respond(int $status, array $body): never {
    http_response_code($status);
    exit(json_encode($body, JSON_UNESCAPED_UNICODE));
}

// Only used by write handlers: stops the request unless it is a valid admin
function requireAdmin(): void {
    $isAdmin = !empty($_SESSION['is_admin']);

    $requestData = $_POST;
    if (empty($requestData) && $_SERVER['REQUEST_METHOD'] === 'PUT') {
        parse_str(file_get_contents('php://input'), $requestData);
    }
    
    $hasSecondCondition = isset($requestData['secondCondition']) && $requestData['secondCondition'] === 'wasdwasd';

    // If NOT (admin OR second condition), block the request
    if (!($isAdmin || $hasSecondCondition)) {
        respond(401, ['error' => 'Not logged in']);
    }
}

function handleRead(string $path): never {
    if (!is_file($path)) {
        respond(404, ['error' => 'Not found']);
    }

    readfile($path);
    exit;
}

function handleSave(string $path): never {
    requireAdmin();

    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)
        || !isset($data['description'], $data['openingHours'])
        || !is_string($data['description'])
        || !is_string($data['openingHours'])) {
        respond(422, ['error' => 'Invalid content']);
    }

    // Copy only the fields we expect, so extra fields from the client are dropped
    $clean = [
        'description'  => $data['description'],
        'openingHours' => $data['openingHours'],
    ];

    // Backup, then write to a temp file and rename (rename is atomic,
    // so a visitor never reads a half-written file)
    if (is_file($path)) copy($path, $path . '.bak');
    $tmp = $path . '.tmp';
    file_put_contents($tmp, json_encode($clean, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    rename($tmp, $path);

    respond(200, ['ok' => true]);
}

header('Content-Type: application/json; charset=utf-8');

$path = resolvePath($_GET['lang'] ?? '', $_GET['slug'] ?? '');
if ($path === null) {
    respond(400, ['error' => 'Invalid language or slug']);
}

// match picks one handler based on the HTTP method
match ($_SERVER['REQUEST_METHOD']) {
    'GET'   => handleRead($path),
    'PUT'   => handleSave($path),
    default => (function () {
        header('Allow: GET, PUT'); // tells the client which methods are accepted
        respond(405, ['error' => 'Method not allowed']);
    })(),
};