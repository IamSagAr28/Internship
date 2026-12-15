
import zipfile
import os

def zip_folder(folder_path, zip_file):
    for root, dirs, files in os.walk(folder_path):
        for file in files:
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, os.path.dirname(folder_path))
            try:
                zip_file.write(file_path, arcname)
            except Exception as e:
                print(f"Error zipping {file_path}: {e}")

output_zip = 'deploy_manual_v7.zip'
with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    zip_folder('dist', zipf)
    zip_folder('php-backend', zipf)

print(f"Created {output_zip}")
