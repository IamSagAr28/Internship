<?php
/**
 * Contact Form API Endpoint
 * Handles form submissions and sends emails to both recipients
 */

// Enable CORS for React frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// Get input
$input = [];
$contentType = $_SERVER["CONTENT_TYPE"] ?? '';

if (strpos($contentType, 'application/json') !== false) {
    $input = json_decode(file_get_contents('php://input'), true);
} else {
    $input = $_POST;
}

// Validate required fields
$requiredFields = ['name', 'phone', 'email', 'subject', 'message'];
$errors = [];

foreach ($requiredFields as $field) {
    if (empty($input[$field])) {
        $errors[] = ucfirst($field) . ' is required';
    }
}

// Validate email format
if (!empty($input['email']) && !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}

// Validate phone (basic validation - at least 10 digits)
if (!empty($input['phone']) && !preg_match('/^[\d\s\+\-\(\)]{10,}$/', $input['phone'])) {
    $errors[] = 'Invalid phone number';
}

// Handle File Upload
$attachmentPath = null;
if (isset($_FILES['attachment']) && $_FILES['attachment']['error'] === UPLOAD_ERR_OK) {
    $allowedTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'application/pdf', 
        'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
    ];
    $maxSize = 5 * 1024 * 1024; // 5MB

    $file = $_FILES['attachment'];

    if (!in_array($file['type'], $allowedTypes)) {
        $errors[] = 'Invalid file type. Allowed: JPG, PNG, PDF, DOC, DOCX, TXT';
    } elseif ($file['size'] > $maxSize) {
        $errors[] = 'File too large. Max size is 5MB.';
    } else {
        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
            file_put_contents($uploadDir . '/index.html', ''); // Silence is golden
        }

        $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = 'contact_' . time() . '_' . uniqid() . '.' . $extension;
        $targetPath = $uploadDir . $filename;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            $attachmentPath = 'uploads/' . $filename; // Relative path for DB
        } else {
            $errors[] = 'Failed to upload file.';
        }
    }
}

// Sanitize inputs
$name = htmlspecialchars(trim($input['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$phone = htmlspecialchars(trim($input['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
$email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$subject = htmlspecialchars(trim($input['subject'] ?? ''), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($input['message'] ?? ''), ENT_QUOTES, 'UTF-8');

// Return errors if validation failed
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit();
}

// Email recipients
$recipients = [
    'newverticals45@gmail.com',
    'sridhar.upvcwindows@gmail.com'
];

// Build email content
$emailSubject = "New Quote Request: " . $subject;
$attachmentHtml = $attachmentPath ? "<div class='field'><div class='label'>Attachment:</div><div class='value'>Yes (Saved to server)</div></div>" : "";

$emailBody = "
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #8A7055, #B5A08C); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; border-radius: 0 0 8px 8px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #8A7055; }
        .value { margin-top: 5px; }
        .footer { margin-top: 20px; font-size: 12px; color: #666; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2 style='margin: 0;'>New Quote Request</h2>
            <p style='margin: 5px 0 0;'>From New Verticals Website</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Name:</div>
                <div class='value'>{$name}</div>
            </div>
            <div class='field'>
                <div class='label'>Phone:</div>
                <div class='value'>{$phone}</div>
            </div>
            <div class='field'>
                <div class='label'>Email:</div>
                <div class='value'>{$email}</div>
            </div>
            <div class='field'>
                <div class='label'>Subject:</div>
                <div class='value'>{$subject}</div>
            </div>
            <div class='field'>
                <div class='label'>Requirements:</div>
                <div class='value'>" . nl2br($message) . "</div>
            </div>
            {$attachmentHtml}
            <div class='footer'>
                <p>This message was sent from the New Verticals website contact form.</p>
                <p>Submitted on: " . date('F j, Y \a\t g:i A') . "</p>
            </div>
        </div>
    </div>
</body>
</html>
";

// Email headers
$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/html; charset=UTF-8',
    'From: New Verticals Website <noreply@newverticals.com>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion()
];

// Send email to all recipients
$allSent = true;
foreach ($recipients as $recipient) {
    if (!mail($recipient, $emailSubject, $emailBody, implode("\r\n", $headers))) {
        $allSent = false;
    }
}

// Save to Database
try {
    require_once '../config/database.php';
    $pdo = getDBConnection();
    
    // Check if attachment_path column exists (graceful fallback if migration not run)
    $stmt = $pdo->prepare("SHOW COLUMNS FROM contacts LIKE 'attachment_path'");
    $stmt->execute();
    $colExists = $stmt->fetch();

    if ($colExists) {
        $stmt = $pdo->prepare("INSERT INTO contacts (name, email, phone, subject, message, attachment_path) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $subject, $message, $attachmentPath]);
    } else {
        $stmt = $pdo->prepare("INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $subject, $message]);
    }
    
} catch (Exception $e) {
    // Silently fail DB insert so email still works or log it
    // In production, you might want to log this
    error_log("Failed to save contact to DB: " . $e->getMessage());
}

// Also save to database/file for backup (optional - create logs folder)
$logDir = __DIR__ . '/../logs';
if (!is_dir($logDir)) {
    mkdir($logDir, 0755, true);
}

$logEntry = [
    'timestamp' => date('Y-m-d H:i:s'),
    'name' => $name,
    'phone' => $phone,
    'email' => $email,
    'subject' => $subject,
    'message' => $message,
    'attachment' => $attachmentPath,
    'email_sent' => $allSent
];

file_put_contents(
    $logDir . '/submissions.json',
    json_encode($logEntry) . "\n",
    FILE_APPEND | LOCK_EX
);

// Return response
if ($allSent) {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent successfully. We will contact you soon.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'There was an issue sending your message. Please try again or contact us directly.'
    ]);
}
?>
