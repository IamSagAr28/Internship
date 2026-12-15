import zipfile
import os
import datetime

def zip_contents(folder_path, zip_file, skip_files=None):
    if skip_files is None:
        skip_files = []
    print(f"Zipping contents of: {folder_path}")
    for root, dirs, files in os.walk(folder_path):
        for file in files:
            if file in skip_files and root == folder_path:
                continue
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, folder_path)
            try:
                zip_file.write(file_path, arcname)
            except Exception as e:
                print(f"Error zipping {file_path}: {e}")

output_zip = 'deployment_final_v9.zip'

# Comprehensive .htaccess for React SPA + PHP API on Litespeed/Apache
htaccess_content = """# New Verticals Deployment Configuration
Options -Indexes

RewriteEngine On
RewriteBase /

# 1. Forward Authorization Header for PHP (Important for Admin Login)
RewriteCond %{HTTP:Authorization} ^(.*)
RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]

# 2. Support for PHP API (If path starts with api/)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} ^/api/
RewriteRule ^api/(.*)$ api/$1 [L]

# 3. If the request is for an actual file/folder, serve it
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# 4. Otherwise, send everything else to index.html for React Router
RewriteRule ^ index.html [L]
"""

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    # 1. Zip everything from dist (Frontend)
    if os.path.exists('dist'):
        zip_contents('dist', zipf, skip_files=['.htaccess'])
    else:
        print("Warning: 'dist' folder not found!")

    # 2. Zip everything from php-backend (Backend)
    # We want to exclude api/admin/contacts.php if it was just for testing, but typically we include everything.
    if os.path.exists('php-backend'):
        zip_contents('php-backend', zipf, skip_files=['.htaccess'])
    else:
        print("Warning: 'php-backend' folder not found!")

    # 3. Write the master .htaccess
    zipf.writestr('.htaccess', htaccess_content)
    
    # 4. Add deployment signature
    zipf.writestr('deployment_info.txt', f'Deployment V9 - Updated Emails - {datetime.datetime.now()}')

print(f"\n✅ Created {output_zip}")
print(f"This zip contains both Frontend (dist) and Backend (php-backend) flattened for root deployment.")
