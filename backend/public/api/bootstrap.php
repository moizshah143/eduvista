<?php
declare(strict_types=1);

function json_response(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, max-age=0');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function load_app_config(): array
{
    $path = dirname(__DIR__, 2) . '/private/config.php';
    if (!is_file($path)) {
        json_response(503, ['ok' => false, 'message' => 'Backend setup abhi mukammal nahi hua.']);
    }

    $config = require $path;
    if (!is_array($config)) {
        json_response(503, ['ok' => false, 'message' => 'Backend setup abhi mukammal nahi hua.']);
    }
    return $config;
}

function database_connection(array $config): PDO
{
    $db = $config['database'] ?? [];
    foreach (['host', 'name', 'username', 'password'] as $key) {
        if (!isset($db[$key]) || $db[$key] === '' || $db[$key] === 'CHANGE_ME') {
            json_response(503, ['ok' => false, 'message' => 'Database setup abhi mukammal nahi hua.']);
        }
    }

    $port = (int)($db['port'] ?? 3306);
    $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $db['host'], $port, $db['name']);
    try {
        $pdo = new PDO($dsn, $db['username'], $db['password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+00:00'");
        return $pdo;
    } catch (Throwable $error) {
        error_log('EDUVISTA database connection failed: ' . $error->getMessage());
        json_response(503, ['ok' => false, 'message' => 'Inbox filhal dastiyab nahi. Baad mein dobara koshish karein.']);
    }
}

function require_inbox_password(array $config): void
{
    $expected = (string)($config['inbox_password'] ?? '');
    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $header = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? $headers['Authorization']
        ?? '';
    $provided = str_starts_with($header, 'Bearer ') ? substr($header, 7) : '';
    if ($expected === '' || $expected === 'CHANGE_THIS_TO_A_LONG_RANDOM_PASSWORD' || !hash_equals($expected, $provided)) {
        json_response(401, ['ok' => false, 'message' => 'Password durust nahi.']);
    }
}
