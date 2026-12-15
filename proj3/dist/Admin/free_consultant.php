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
$phone = isset($input['phone']) ? trim($input['phone']) : (isset($input['mobile']) ? trim($input['mobile']) : '');
$service = isset($input['service']) ? trim($input['service']) : 'Digital Marketing';
$project_details = isset($input['project_details']) ? trim($input['project_details']) : (isset($input['message']) ? trim($input['message']) : '');

// Validation
if (empty($name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'rc' => '2',
        'message' => 'Please fill in all required fields (Name, Email, Phone)'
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

// ===== REMOTE / LOCAL DATABASE CONFIGURATION =====
$servername = "localhost";
$username = "limatso1_limatsoftsolutionscom2";
$password = "Limat#8726420202";
$dbname = "limatso1_consultant";

$dbSuccess = false;
$dbError = "";

// Attempt database connection
$conn = @new mysqli($servername, $username, $password, $dbname);

if (!$conn->connect_error) {
    $conn->set_charset("utf8");

    // Auto-create table if it doesn't exist
    $createTableSql = "CREATE TABLE IF NOT EXISTS free_consultations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        service VARCHAR(255) NOT NULL,
        project_details LONGTEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_created_at (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8;";
    @$conn->query($createTableSql);

    $safe_name = $conn->real_escape_string($name);
    $safe_email = $conn->real_escape_string($email);
    $safe_phone = $conn->real_escape_string($phone);
    $safe_service = $conn->real_escape_string($service);
    $safe_details = $conn->real_escape_string($project_details);

    $sql = "INSERT INTO free_consultations (name, email, phone, service, project_details, created_at) 
            VALUES ('$safe_name', '$safe_email', '$safe_phone', '$safe_service', '$safe_details', NOW())";

    if ($conn->query($sql) === TRUE) {
        $dbSuccess = true;
    } else {
        $dbError = $conn->error;
    }
    $conn->close();
} else {
    $dbError = $conn->connect_error;
}

// Send email notification to company
$to = "info@limatsoftsolutions.com";
$subject = "New Free Consultation Lead: " . $name;
$email_body = "You have received a new consultation request from limatsoftsolutions.com:\n\n" .
              "Name: " . $name . "\n" .
              "Email: " . $email . "\n" .
              "Phone: " . $phone . "\n" .
              "Service: " . $service . "\n" .
              "Project Details: " . $project_details . "\n" .
              "Submitted At: " . date("Y-m-d H:i:s") . "\n";

$headers = "From: noreply@limatsoftsolutions.com\r\n" .
           "Reply-To: " . $email . "\r\n" .
           "X-Mailer: PHP/" . phpversion();

$mailSent = @mail($to, $subject, $email_body, $headers);

// Return JSON success response
http_response_code(200);
echo json_encode([
    'rc' => '1',
    'message' => 'Consultation request submitted successfully',
    'success' => true
]);
?>
