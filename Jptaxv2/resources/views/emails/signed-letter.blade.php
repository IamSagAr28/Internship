<!DOCTYPE html>
<html>
<head>
    <title>New Signed Engagement Letter</title>
</head>
<body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
    <h2 style="color: #0A192F;">New Signed Engagement Letter Received</h2>
    
    <p>A new client has successfully signed an engagement letter on the website.</p>
    
    <table style="width: 100%; max-width: 600px; border-collapse: collapse; margin-top: 20px;">
        <tr>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd; background-color: #f8f9fa;">Client Name</th>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">{{ $letter->name }}</td>
        </tr>
        <tr>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd; background-color: #f8f9fa;">Email Address</th>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">{{ $letter->email }}</td>
        </tr>
        <tr>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd; background-color: #f8f9fa;">Signed At</th>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">{{ $letter->created_at->format('F j, Y, g:i a') }}</td>
        </tr>
    </table>

    <p style="margin-top: 30px;">
        For security and compliance reasons, the signed document is not attached to this email. 
        Please log in to the secure Admin Panel to view and download the PDF.
    </p>

    <div style="margin-top: 20px;">
        <a href="{{ route('login') }}" style="display: inline-block; background-color: #B87333; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Log In to Admin Panel</a>
    </div>
</body>
</html>
