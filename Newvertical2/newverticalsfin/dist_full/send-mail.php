<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed"]);
    exit();
}

// Get JSON input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid data"]);
    exit();
}

// Destructure data
$name = filter_var($data['name'] ?? '', FILTER_SANITIZE_SPECIAL_CHARS);
$phone = filter_var($data['phone'] ?? '', FILTER_SANITIZE_SPECIAL_CHARS);
$email = filter_var($data['email'] ?? '', FILTER_SANITIZE_EMAIL);
$subject = filter_var($data['subject'] ?? '', FILTER_SANITIZE_SPECIAL_CHARS);
$message = filter_var($data['message'] ?? '', FILTER_SANITIZE_SPECIAL_CHARS);

// Validate
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Please fill in all required fields"]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid email format"]);
    exit();
}

// Email settings
$to = "info@nvupvcwindows.com";
$email_subject = "New Contact from Website: " . $subject;

$email_content = "Name: $name\n";
$email_content .= "Phone: $phone\n";
$email_content .= "Email: $email\n\n";
$email_content .= "Message:\n$message\n";

// Headers
// IMPORTANT: 'From' must often be a valid email on the hosted domain to avoid being blocked as spam
$from_email = "no-reply@nvupvcwindows.com"; 
$headers = "From: $name <$from_email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
if (mail($to, $email_subject, $email_content, $headers)) {
    echo json_encode(["success" => true, "message" => "Message sent successfully!"]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Server error: Unable to send email."]);
}
?>
