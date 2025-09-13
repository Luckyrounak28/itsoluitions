<?php
// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'lucknow_it_solution');
define('DB_USER', 'your_db_username');
define('DB_PASS', 'your_db_password');

// Email configuration
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'your_email@gmail.com');
define('SMTP_PASSWORD', 'your_app_password');
define('ADMIN_EMAIL', 'admin@lucknowitSolution.com');
define('FROM_EMAIL', 'noreply@lucknowitSolution.com');
define('FROM_NAME', 'Lucknow IT Solution');

// Site configuration
define('SITE_URL', 'http://localhost'); // Change to your domain
define('SITE_NAME', 'Lucknow IT Solution');

// Security settings
define('CSRF_TOKEN_EXPIRY', 3600); // 1 hour
define('MAX_UPLOAD_SIZE', 5242880); // 5MB

// Error reporting (set to 0 in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Timezone
date_default_timezone_set('Asia/Kolkata');

// Session settings
ini_set('session.cookie_httponly', 1);
ini_set('session.use_strict_mode', 1);
ini_set('session.cookie_secure', 0); // Set to 1 in production with HTTPS

if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// Database connection
try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
} catch (PDOException $e) {
    error_log("Database connection failed: " . $e->getMessage());
    die("Database connection failed. Please try again later.");
}

// Utility functions
function sanitizeInput($data) {
    return htmlspecialchars(strip_tags(trim($data)), ENT_QUOTES, 'UTF-8');
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function generateCSRFToken() {
    if (!isset($_SESSION['csrf_token']) || 
        !isset($_SESSION['csrf_token_time']) || 
        time() - $_SESSION['csrf_token_time'] > CSRF_TOKEN_EXPIRY) {
        
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        $_SESSION['csrf_token_time'] = time();
    }
    return $_SESSION['csrf_token'];
}

function validateCSRFToken($token) {
    return isset($_SESSION['csrf_token']) && 
           isset($_SESSION['csrf_token_time']) && 
           hash_equals($_SESSION['csrf_token'], $token) && 
           time() - $_SESSION['csrf_token_time'] <= CSRF_TOKEN_EXPIRY;
}

function sendEmail($to, $subject, $message, $fromEmail = FROM_EMAIL, $fromName = FROM_NAME) {
    // Using PHPMailer would be better in production
    $headers = [
        'From: ' . $fromName . ' <' . $fromEmail . '>',
        'Reply-To: ' . $fromEmail,
        'X-Mailer: PHP/' . phpversion(),
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8'
    ];
    
    return mail($to, $subject, $message, implode("\r\n", $headers));
}

function logActivity($action, $details = '') {
    global $pdo;
    
    try {
        $stmt = $pdo->prepare("INSERT INTO activity_logs (action, details, ip_address, user_agent, created_at) VALUES (?, ?, ?, ?, NOW())");
        $stmt->execute([
            $action,
            $details,
            $_SERVER['REMOTE_ADDR'] ?? 'unknown',
            $_SERVER['HTTP_USER_AGENT'] ?? 'unknown'
        ]);
    } catch (Exception $e) {
        error_log("Failed to log activity: " . $e->getMessage());
    }
}

function rateLimitCheck($identifier, $maxAttempts = 5, $timeWindow = 3600) {
    global $pdo;
    
    try {
        // Clean old attempts
        $stmt = $pdo->prepare("DELETE FROM rate_limits WHERE identifier = ? AND created_at < DATE_SUB(NOW(), INTERVAL ? SECOND)");
        $stmt->execute([$identifier, $timeWindow]);
        
        // Count current attempts
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM rate_limits WHERE identifier = ?");
        $stmt->execute([$identifier]);
        $attempts = $stmt->fetchColumn();
        
        if ($attempts >= $maxAttempts) {
            return false;
        }
        
        // Record this attempt
        $stmt = $pdo->prepare("INSERT INTO rate_limits (identifier, created_at) VALUES (?, NOW())");
        $stmt->execute([$identifier]);
        
        return true;
    } catch (Exception $e) {
        error_log("Rate limit check failed: " . $e->getMessage());
        return true; // Allow if check fails
    }
}
?>