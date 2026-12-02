<?php
declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
$config = load_app_config();
require_inbox_password($config);
$pdo = database_connection($config);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $statement = $pdo->query(
        'SELECT id, sender_role, reply_email, message, is_read, created_at
         FROM contact_messages ORDER BY created_at DESC, id DESC LIMIT 100'
    );
    json_response(200, ['ok' => true, 'messages' => $statement->fetchAll()]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($data)) {
        json_response(400, ['ok' => false, 'message' => 'Inbox request samajh nahi aayi.']);
    }
    $id = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if (($data['action'] ?? '') !== 'mark_read' || $id === false) {
        json_response(422, ['ok' => false, 'message' => 'Inbox action samajh nahi aaya.']);
    }
    $statement = $pdo->prepare('UPDATE contact_messages SET is_read = 1 WHERE id = :id');
    $statement->execute([':id' => $id]);
    json_response(200, ['ok' => true]);
}

header('Allow: GET, POST');
json_response(405, ['ok' => false, 'message' => 'Yeh inbox request allowed nahi.']);
