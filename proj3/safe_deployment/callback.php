<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Parse request payload (supports both FormData $_POST and raw JSON php://input)
$input = $_POST;
if (empty($input)) {
    $rawInput = file_get_contents('php://input');
    $jsonInput = json_decode($rawInput, true);
    if (is_array($jsonInput)) {
        $input = $jsonInput;
    }
}

$name = isset($input['name']) ? trim($input['name']) : '';
$email = isset($input['email']) ? trim($input['email']) : '';
$mobile = isset($input['mobile']) ? trim($input['mobile']) : (isset($input['phone']) ? trim($input['phone']) : '');
$course = isset($input['course']) ? trim($input['course']) : (isset($input['service']) ? trim($input['service']) : '');
$learner_Type = isset($input['learner_Type']) ? trim($input['learner_Type']) : '';

// Validation
if (empty($name) || empty($email) || empty($mobile)) {
    http_response_code(400);
    echo json_encode([
        'rc' => '2',
        'message' => 'Please fill in all required fields'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'rc' => '2',
        'message' => 'Invalid email address format'
    ]);
    exit;
}

// ===== REMOTE DATABASE CONFIGURATION =====
$servername = "localhost";
$username = "limatso1_limatsoftsolutionscom2";
$password = "Limat#8726420202";
$dbname = "limatso1_consultant";

$conn = @new mysqli($servername, $username, $password, $dbname);

if (!$conn->connect_error) {
    $conn->set_charset("utf8");

    // Auto-create table if not exists
    $createSql = "CREATE TABLE IF NOT EXISTS callbacks (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        mobile VARCHAR(50) NOT NULL,
        course VARCHAR(255),
        learner_type VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8;";
    @$conn->query($createSql);

    $safe_name = $conn->real_escape_string($name);
    $safe_email = $conn->real_escape_string($email);
    $safe_mobile = $conn->real_escape_string($mobile);
    $safe_course = $conn->real_escape_string($course);
    $safe_learner = $conn->real_escape_string($learner_Type);

    $sql = "INSERT INTO callbacks (name, email, mobile, course, learner_type, created_at) 
            VALUES ('$safe_name', '$safe_email', '$safe_mobile', '$safe_course', '$safe_learner', NOW())";
    @$conn->query($sql);
    $conn->close();
}

// Send email notification
$to = "info@limatsoftsolutions.com";
$subject = "New Callback Request: " . $name;
$email_body = "You have received a new callback request from limatsoftsolutions.com:\n\n" .
              "Name: " . $name . "\n" .
              "Email: " . $email . "\n" .
              "Mobile: " . $mobile . "\n" .
              "Service/Course: " . $course . "\n" .
              "Learner Type: " . $learner_Type . "\n" .
              "Submitted At: " . date("Y-m-d H:i:s") . "\n";

$headers = "From: noreply@limatsoftsolutions.com\r\n" .
           "Reply-To: " . $email . "\r\n" .
           "X-Mailer: PHP/" . phpversion();

@mail($to, $subject, $email_body, $headers);

http_response_code(200);
echo json_encode([
    'rc' => '1',
    'message' => 'Success',
    'success' => true
]);
?>
