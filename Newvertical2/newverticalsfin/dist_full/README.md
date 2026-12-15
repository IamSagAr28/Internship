# PHP Backend for New Verticals

This folder contains the PHP backend API for the New Verticals website.

## Structure

```
php-backend/
├── api/
│   └── contact.php      # Contact form endpoint
├── config/
│   └── config.php       # Configuration settings
├── logs/
│   └── submissions.json # Form submission logs (auto-created)
├── .htaccess            # Apache configuration
└── README.md            # This file
```

## Deployment

### 1. Upload Files

Upload the entire `php-backend` folder to your PHP shared hosting.

### 2. Update CORS Settings

In `config/config.php`, update `ALLOWED_ORIGINS` with your actual domain:

```php
define('ALLOWED_ORIGINS', [
    'https://your-actual-domain.com'
]);
```

### 3. Update Frontend API URL

In the React frontend, update the API endpoint URL in the Contact form to point to your PHP backend:

```typescript
const API_URL = 'https://your-domain.com/php-backend/api/contact.php';
```

### 4. Configure Email

The backend uses PHP's built-in `mail()` function. Ensure your hosting has:
- PHP mail() function enabled
- Proper mail server configuration (sendmail/SMTP)

For better email deliverability, consider using:
- PHPMailer with SMTP
- SendGrid/Mailgun API

### 5. Set Permissions

```bash
chmod 755 php-backend/
chmod 755 php-backend/api/
chmod 644 php-backend/api/contact.php
chmod 755 php-backend/logs/  # Will be created automatically
```

## API Endpoints

### POST /api/contact.php

Submit a contact form.

**Request Body (JSON):**
```json
{
    "name": "John Doe",
    "phone": "+91 98765 43210",
    "email": "john@example.com",
    "subject": "Quote for Windows",
    "message": "I need a quote for 5 sliding windows..."
}
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Thank you! Your message has been sent successfully."
}
```

**Error Response (400):**
```json
{
    "success": false,
    "errors": ["Name is required", "Invalid email format"]
}
```

## Email Recipients

Contact form submissions are sent to:
- newverticals45@gmail.com
- sridhar.upvcwindows@gmail.com

## Security Features

- Input validation and sanitization
- CORS protection
- XSS prevention
- Directory listing disabled
- Config/logs folders protected
- Rate limiting ready (implement as needed)

## Troubleshooting

### Emails not sending
1. Check if `mail()` function is enabled
2. Check PHP error logs
3. Verify SMTP settings with your hosting provider
4. Consider using PHPMailer for better reliability

### CORS errors
1. Update `ALLOWED_ORIGINS` in config
2. Ensure the origin includes protocol (https://)

### Form submissions not logging
1. Ensure `logs` folder is writable
2. Check folder permissions (755)
