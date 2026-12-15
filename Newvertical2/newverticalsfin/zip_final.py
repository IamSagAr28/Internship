import zipfile
import os

def zip_contents(folder_path, zip_file):
    for root, dirs, files in os.walk(folder_path):
        for file in files:
            file_path = os.path.join(root, file)
            # This makes the arcname relative to the folder_path itself
            arcname = os.path.relpath(file_path, folder_path)
            try:
                zip_file.write(file_path, arcname)
            except Exception as e:
                print(f"Error zipping {file_path}: {e}")

output_zip = 'deployment_v3_final.zip'
with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    zip_contents('dist', zipf)
    zip_contents('php-backend', zipf)

print(f"Created {output_zip}")
