
import zipfile
import os

output_zip = 'deploy_ready_v10.zip'

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    # 1. Zip contents of 'dist' to the root of the zip
    for root, dirs, files in os.walk('dist'):
        for file in files:
            file_path = os.path.join(root, file)
            # relpath from 'dist' causes 'dist/index.html' to become 'index.html'
            arcname = os.path.relpath(file_path, 'dist')
            zipf.write(file_path, arcname)
            print(f"Added: {arcname}")

    # 2. Zip 'php-backend' as a folder in the zip
    for root, dirs, files in os.walk('php-backend'):
        for file in files:
            file_path = os.path.join(root, file)
            # relpath from current dir keeps the folder name 'php-backend/...'
            arcname = file_path 
            zipf.write(file_path, arcname)
            print(f"Added: {arcname}")

print(f"Created optimized deployment package: {output_zip}")
