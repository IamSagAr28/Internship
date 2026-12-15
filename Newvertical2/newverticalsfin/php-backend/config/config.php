<?php
/**
 * Configuration file for the PHP backend
 * Update these settings based on your hosting environment
 */

// Error reporting (set to 0 in production)
error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');

// Timezone
date_default_timezone_set('Asia/Kolkata');

// Email configuration
define('MAIL_FROM_NAME', 'New Verticals Website');
define('MAIL_FROM_EMAIL', 'noreply@newverticals.com');

// Recipients for contact form
define('CONTACT_RECIPIENTS', [
    'newverticals45@gmail.com',
    'sridhar.upvcwindows@gmail.com'
]);

// CORS settings - Update with your actual domain in production
define('ALLOWED_ORIGINS', [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://your-domain.com' // Replace with your actual domain
]);

// Rate limiting (submissions per IP per hour)
define('RATE_LIMIT', 10);
