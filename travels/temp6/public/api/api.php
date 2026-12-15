<?php
header('Access-Control-Allow-Origin: ' . (defined('CORS_ORIGIN') ? CORS_ORIGIN : '*'));
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/db.php';

$pdo = getDBConnection();
$action = isset($_GET['action']) ? $_GET['action'] : '';

// Helper to read raw JSON input
function getJsonInput() {
    $raw = file_get_contents('php://input');
    return json_decode($raw, true) ?: [];
}

try {
    switch ($action) {

        case 'get_all':
            // Packages
            $stmt = $pdo->query("SELECT * FROM packages ORDER BY id DESC");
            $packages = $stmt->fetchAll();
            foreach ($packages as &$p) {
                $p['id'] = (int)$p['id'];
                $p['rating'] = (float)$p['rating'];
                $p['reviews'] = (int)$p['reviews'];
                $p['categories'] = json_decode($p['categories'], true) ?: [];
            }

            // Blogs
            $stmt = $pdo->query("SELECT * FROM blogs ORDER BY id DESC");
            $blogs = $stmt->fetchAll();
            foreach ($blogs as &$b) {
                $b['id'] = (int)$b['id'];
                $b['tags'] = json_decode($b['tags'], true) ?: [];
            }

            // Gallery
            $stmt = $pdo->query("SELECT * FROM gallery ORDER BY id DESC");
            $gallery = $stmt->fetchAll();
            foreach ($gallery as &$g) {
                $g['id'] = (int)$g['id'];
            }

            // Destinations
            $stmt = $pdo->query("SELECT * FROM destinations ORDER BY id DESC");
            $destinations = $stmt->fetchAll();
            foreach ($destinations as &$d) {
                $d['tourCount'] = (int)$d['tourCount'];
                $d['isPopular'] = (bool)$d['isPopular'];
                $d['highlights'] = json_decode($d['highlights'], true) ?: [];
            }

            // Inquiries
            $stmt = $pdo->query("SELECT * FROM inquiries ORDER BY id DESC");
            $inquiries = $stmt->fetchAll();

            // Settings
            $stmt = $pdo->query("SELECT setting_key, setting_value FROM settings");
            $rawSettings = $stmt->fetchAll();
            $settings = [];
            foreach ($rawSettings as $row) {
                $settings[$row['setting_key']] = $row['setting_value'];
            }

            echo json_encode([
                'success' => true,
                'data' => [
                    'packages' => $packages,
                    'blogs' => $blogs,
                    'gallery' => $gallery,
                    'destinations' => $destinations,
                    'inquiries' => $inquiries,
                    'settings' => $settings
                ]
            ]);
            break;

        case 'login':
            $input = getJsonInput();
            $username = trim($input['username'] ?? '');
            $password = trim($input['password'] ?? '');

            // Check settings or admin_users
            $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'adminUsername'");
            $stmt->execute();
            $adminUserRow = $stmt->fetch();
            $validUser = $adminUserRow ? $adminUserRow['setting_value'] : 'admin';

            $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'adminPassword'");
            $stmt->execute();
            $adminPassRow = $stmt->fetch();
            $validPass = $adminPassRow ? $adminPassRow['setting_value'] : 'admin123';

            if ($username === $validUser && $password === $validPass) {
                echo json_encode(['success' => true, 'message' => 'Login successful']);
            } else {
                http_response_code(401);
                echo json_encode(['success' => false, 'message' => 'Invalid Admin Credentials']);
            }
            break;

        case 'save_package':
            $input = getJsonInput();
            $id = isset($input['id']) ? (int)$input['id'] : 0;
            $title = $input['title'] ?? '';
            $location = $input['location'] ?? '';
            $days = $input['days'] ?? '';
            $persons = $input['persons'] ?? '';
            $price = $input['price'] ?? '';
            $image = $input['image'] ?? '';
            $rating = isset($input['rating']) ? (float)$input['rating'] : 5.0;
            $reviews = isset($input['reviews']) ? (int)$input['reviews'] : 0;
            $categories = json_encode(is_array($input['categories']) ? $input['categories'] : array_map('trim', explode(',', $input['categories'] ?? '')));

            if ($id > 0) {
                $stmt = $pdo->prepare("UPDATE packages SET title=?, location=?, days=?, persons=?, price=?, image=?, rating=?, reviews=?, categories=? WHERE id=?");
                $stmt->execute([$title, $location, $days, $persons, $price, $image, $rating, $reviews, $categories, $id]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO packages (title, location, days, persons, price, image, rating, reviews, categories) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([$title, $location, $days, $persons, $price, $image, $rating, $reviews, $categories]);
                $id = (int)$pdo->lastInsertId();
            }

            echo json_encode(['success' => true, 'id' => $id]);
            break;

        case 'delete_package':
            $input = getJsonInput();
            $id = (int)($input['id'] ?? 0);
            if ($id > 0) {
                $stmt = $pdo->prepare("DELETE FROM packages WHERE id = ?");
                $stmt->execute([$id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'save_blog':
            $input = getJsonInput();
            $id = isset($input['id']) ? (int)$input['id'] : 0;
            $title = $input['title'] ?? '';
            $excerpt = $input['excerpt'] ?? '';
            $content = $input['content'] ?? '';
            $image = $input['image'] ?? '';
            $author = $input['author'] ?? 'WorldNest Team';
            $date = $input['date'] ?? date('M d, Y');
            $category = $input['category'] ?? 'Travel Guide';
            $tags = json_encode(is_array($input['tags'] ?? []) ? $input['tags'] : array_map('trim', explode(',', $input['tags'] ?? '')));

            if ($id > 0) {
                $stmt = $pdo->prepare("UPDATE blogs SET title=?, excerpt=?, content=?, image=?, author=?, date=?, category=?, tags=? WHERE id=?");
                $stmt->execute([$title, $excerpt, $content, $image, $author, $date, $category, $tags, $id]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO blogs (title, excerpt, content, image, author, date, category, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([$title, $excerpt, $content, $image, $author, $date, $category, $tags]);
                $id = (int)$pdo->lastInsertId();
            }
            echo json_encode(['success' => true, 'id' => $id]);
            break;

        case 'delete_blog':
            $input = getJsonInput();
            $id = (int)($input['id'] ?? 0);
            if ($id > 0) {
                $stmt = $pdo->prepare("DELETE FROM blogs WHERE id = ?");
                $stmt->execute([$id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'save_gallery':
            $input = getJsonInput();
            $id = isset($input['id']) ? (int)$input['id'] : 0;
            $title = $input['title'] ?? '';
            $image = $input['image'] ?? '';
            $category = $input['category'] ?? 'Destinations';
            $location = $input['location'] ?? '';

            if ($id > 0) {
                $stmt = $pdo->prepare("UPDATE gallery SET title=?, image=?, category=?, location=? WHERE id=?");
                $stmt->execute([$title, $image, $category, $location, $id]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO gallery (title, image, category, location) VALUES (?, ?, ?, ?)");
                $stmt->execute([$title, $image, $category, $location]);
                $id = (int)$pdo->lastInsertId();
            }
            echo json_encode(['success' => true, 'id' => $id]);
            break;

        case 'delete_gallery':
            $input = getJsonInput();
            $id = (int)($input['id'] ?? 0);
            if ($id > 0) {
                $stmt = $pdo->prepare("DELETE FROM gallery WHERE id = ?");
                $stmt->execute([$id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'save_destination':
            $input = getJsonInput();
            $id = $input['id'] ?? '';
            $name = $input['name'] ?? '';
            $tagline = $input['tagline'] ?? '';
            $description = $input['description'] ?? '';
            $image = $input['image'] ?? '';
            $heroImage = $input['heroImage'] ?? '';
            $tourCount = (int)($input['tourCount'] ?? 0);
            $startingPrice = $input['startingPrice'] ?? '';
            $highlights = json_encode(is_array($input['highlights'] ?? []) ? $input['highlights'] : array_map('trim', explode(',', $input['highlights'] ?? '')));
            $isPopular = !empty($input['isPopular']) ? 1 : 0;

            if (empty($id)) {
                $id = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $name));
            }

            $stmt = $pdo->prepare("INSERT INTO destinations (id, name, tagline, description, image, heroImage, tourCount, startingPrice, highlights, isPopular) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) 
                ON DUPLICATE KEY UPDATE name=?, tagline=?, description=?, image=?, heroImage=?, tourCount=?, startingPrice=?, highlights=?, isPopular=?");
            $stmt->execute([$id, $name, $tagline, $description, $image, $heroImage, $tourCount, $startingPrice, $highlights, $isPopular, $name, $tagline, $description, $image, $heroImage, $tourCount, $startingPrice, $highlights, $isPopular]);

            echo json_encode(['success' => true, 'id' => $id]);
            break;

        case 'delete_destination':
            $input = getJsonInput();
            $id = $input['id'] ?? '';
            if (!empty($id)) {
                $stmt = $pdo->prepare("DELETE FROM destinations WHERE id = ?");
                $stmt->execute([$id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'save_inquiry':
            $input = getJsonInput();
            $type = $input['type'] ?? 'Booking';
            $name = $input['name'] ?? 'Guest';
            $mobile = $input['mobile'] ?? '';
            $email = $input['email'] ?? '';
            $package = $input['package'] ?? 'General Inquiry';
            $travelDate = $input['travelDate'] ?? 'Flexible';
            $guests = $input['guests'] ?? '1';
            $message = $input['specialRequests'] ?? $input['message'] ?? '';
            $status = 'Pending';
            $createdAt = date('Y-m-d H:i:s');

            $stmt = $pdo->prepare("INSERT INTO inquiries (type, name, mobile, email, package, travelDate, guests, message, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$type, $name, $mobile, $email, $package, $travelDate, $guests, $message, $status, $createdAt]);

            echo json_encode(['success' => true, 'id' => (int)$pdo->lastInsertId()]);
            break;

        case 'update_inquiry_status':
            $input = getJsonInput();
            $id = (int)($input['id'] ?? 0);
            $status = $input['status'] ?? 'Pending';
            if ($id > 0) {
                $stmt = $pdo->prepare("UPDATE inquiries SET status = ? WHERE id = ?");
                $stmt->execute([$status, $id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'delete_inquiry':
            $input = getJsonInput();
            $id = (int)($input['id'] ?? 0);
            if ($id > 0) {
                $stmt = $pdo->prepare("DELETE FROM inquiries WHERE id = ?");
                $stmt->execute([$id]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'save_settings':
            $input = getJsonInput();
            $stmt = $pdo->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?");
            foreach ($input as $key => $val) {
                $stmt->execute([$key, (string)$val, (string)$val]);
            }
            echo json_encode(['success' => true]);
            break;

        case 'seed_database':
            $input = getJsonInput();
            // Seed initial packages if empty
            if (!empty($input['packages'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM packages");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO packages (id, title, location, days, persons, price, image, rating, reviews, categories) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    foreach ($input['packages'] as $p) {
                        $ins->execute([
                            $p['id'],
                            $p['title'],
                            $p['location'],
                            $p['days'],
                            $p['persons'],
                            $p['price'],
                            $p['image'],
                            $p['rating'] ?? 5,
                            $p['reviews'] ?? 0,
                            json_encode($p['categories'] ?? [])
                        ]);
                    }
                }
            }
            // Seed initial blogs
            if (!empty($input['blogs'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM blogs");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO blogs (id, title, excerpt, content, image, author, date, category, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    foreach ($input['blogs'] as $b) {
                        $ins->execute([
                            $b['id'],
                            $b['title'],
                            $b['excerpt'] ?? '',
                            $b['content'] ?? '',
                            $b['image'],
                            $b['author'] ?? 'WorldNest Team',
                            $b['date'] ?? '',
                            $b['category'] ?? '',
                            json_encode($b['tags'] ?? [])
                        ]);
                    }
                }
            }
            // Seed initial gallery
            if (!empty($input['gallery'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM gallery");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO gallery (id, title, image, category, location) VALUES (?, ?, ?, ?, ?)");
                    foreach ($input['gallery'] as $g) {
                        $ins->execute([
                            $g['id'],
                            $g['title'],
                            $g['image'],
                            $g['category'] ?? '',
                            $g['location'] ?? ''
                        ]);
                    }
                }
            }
            // Seed initial destinations
            if (!empty($input['destinations'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM destinations");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO destinations (id, name, tagline, description, image, heroImage, tourCount, startingPrice, highlights, isPopular) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    foreach ($input['destinations'] as $d) {
                        $ins->execute([
                            $d['id'],
                            $d['name'],
                            $d['tagline'] ?? '',
                            $d['description'] ?? '',
                            $d['image'],
                            $d['heroImage'] ?? '',
                            $d['tourCount'] ?? 0,
                            $d['startingPrice'] ?? '',
                            json_encode($d['highlights'] ?? []),
                            !empty($d['isPopular']) ? 1 : 0
                        ]);
                    }
                }
            }
            // Seed initial inquiries
            if (!empty($input['inquiries'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM inquiries");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO inquiries (id, type, name, mobile, email, package, travelDate, guests, message, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    foreach ($input['inquiries'] as $inq) {
                        $ins->execute([
                            $inq['id'],
                            $inq['type'] ?? 'Booking',
                            $inq['name'] ?? '',
                            $inq['mobile'] ?? '',
                            $inq['email'] ?? '',
                            $inq['package'] ?? '',
                            $inq['travelDate'] ?? '',
                            $inq['guests'] ?? '1',
                            $inq['message'] ?? '',
                            $inq['status'] ?? 'Pending',
                            $inq['createdAt'] ?? date('Y-m-d H:i:s')
                        ]);
                    }
                }
            }
            // Seed default settings
            if (!empty($input['settings'])) {
                $stmtCheck = $pdo->query("SELECT COUNT(*) FROM settings");
                if ((int)$stmtCheck->fetchColumn() === 0) {
                    $ins = $pdo->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)");
                    foreach ($input['settings'] as $k => $v) {
                        $ins->execute([$k, (string)$v]);
                    }
                }
            }
            echo json_encode(['success' => true, 'message' => 'Database seeded successfully']);
            break;

        default:
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid or missing action']);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
