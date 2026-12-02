<?php
declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

$config = load_app_config();
$allowedOrigin = (string)($config['allowed_origin'] ?? '');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin === '' || $allowedOrigin === '' || !hash_equals($allowedOrigin, $origin)) {
    json_response(403, ['ok' => false, 'message' => 'Is website se message bhejne ki ijazat nahi.']);
}
header('Access-Control-Allow-Origin: ' . $allowedOrigin);
header('Vary: Origin');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    json_response(405, ['ok' => false, 'message' => 'Sirf message bhejne ki request yahan allowed hai.']);
}
if (str_contains(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') === false) {
    json_response(415, ['ok' => false, 'message' => 'Form ka format samajh nahi aaya.']);
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 12000) {
    json_response(413, ['ok' => false, 'message' => 'Message bohat bara hai. Chhota karke dobara bhejein.']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    json_response(400, ['ok' => false, 'message' => 'Form ke jawab dobara check karein.']);
}

// Quietly accept the hidden anti-spam field without storing it.
if (trim((string)($data['website'] ?? '')) !== '') {
    json_response(200, ['ok' => true, 'message' => 'Shukriya! Paigham mil gaya.']);
}

$role = is_string($data['role'] ?? null) ? trim($data['role']) : '';
$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
$message = is_string($data['message'] ?? null) ? trim($data['message']) : '';
$length = function_exists('mb_strlen') ? mb_strlen($message, 'UTF-8') : strlen($message);
if (!in_array($role, ['parent_guardian', 'teacher'], true)) {
    json_response(422, ['ok' => false, 'message' => 'Yeh form parent/guardian ya teacher ke liye hai.']);
}
if ($email !== '' && (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254)) {
    json_response(422, ['ok' => false, 'message' => 'Email address dobara check karein.']);
}
if ($message === '' || $length > 2000) {
    json_response(422, ['ok' => false, 'message' => 'Paigham likhein (zyada se zyada 2000 characters).']);
}

try {
    $pdo = database_connection($config);
    $statement = $pdo->prepare(
        'INSERT INTO contact_messages (sender_role, reply_email, message) VALUES (:role, :email, :message)'
    );
    $statement->execute([
        ':role' => $role,
        ':email' => $email === '' ? null : $email,
        ':message' => $message,
    ]);
    json_response(201, ['ok' => true, 'message' => 'Paigham secure inbox mein save ho gaya. Shukriya!']);
} catch (Throwable $error) {
    error_log('EDUVISTA contact message could not be saved: ' . $error->getMessage());
    json_response(500, ['ok' => false, 'message' => 'Paigham save nahi hua. Thori dair baad dobara koshish karein.']);
}
