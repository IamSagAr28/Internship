import zipfile
import os

def zip_contents(folder_path, zip_file, skip_files=None):
    if skip_files is None:
        skip_files = []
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

output_zip = 'deployment_v5_litespeed.zip'
# Simplified but powerful .htaccess for LiteSpeed SPAs
htaccess_content = """# New Vertical LiteSpeed SPA Configuration
RewriteEngine On
RewriteBase /

# 1. Forward Authorization Header for PHP
RewriteCond %{HTTP:Authorization} ^(.*)
RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]

# 2. If the request is for an actual file/folder, serve it
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# 3. Otherwise, send everything else to index.html for React Router
# This handles /admin, /products, etc.
RewriteRule ^ index.html [L]
"""

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    # 1. Zip everything from dist (Frontend)
    zip_contents('dist', zipf, skip_files=['.htaccess'])
    # 2. Zip everything from php-backend (Backend)
    zip_contents('php-backend', zipf, skip_files=['.htaccess'])
    # 3. Write the master .htaccess
    zipf.writestr('.htaccess', htaccess_content)
    # 4. Add a test file to verify extraction
    zipf.writestr('deployment_verify.txt', 'Deployment V5 - LiteSpeed Corrected Structure')

print(f"Created {output_zip}")
