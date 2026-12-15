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

output_zip = 'deployment_v4_correct.zip'
# Robust .htaccess for LiteSpeed/Apache React Apps
htaccess_content = """<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Secure Authorization Header
  RewriteCond %{HTTP:Authorization} ^(.*)
  RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]

  # React App Routing
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/api/
  RewriteRule . /index.html [L]
</IfModule>
"""

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    zip_contents('dist', zipf, skip_files=['.htaccess'])
    zip_contents('php-backend', zipf, skip_files=['.htaccess'])
    zipf.writestr('.htaccess', htaccess_content)

print(f"Created {output_zip}")
