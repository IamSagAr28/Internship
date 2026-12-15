import os, zipfile, shutil

zip_name = "sellwithgurvinder_hostingraja_deploy.zip"
if os.path.exists(zip_name):
    try: os.remove(zip_name)
    except: pass

exclude = {'node_modules', '.git', '.idea', '.vscode', 'temp_pw'}
skip_files = {'make_clean_zip.py', 'sellwithgurvinder_hostingraja_deploy.zip', 'sellwithgurvinder_cpanel.zip', 'sellwithgurvinder_deployment.zip', 'sellwithgurvinder_temp.zip'}

count = 0
with zipfile.ZipFile(zip_name, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('.'):
        dirs[:] = [d for d in dirs if d not in exclude and not d.startswith('.git')]
        for f in files:
            if f in skip_files or f.endswith('.zip') or f.endswith('.log'):
                continue
            fp = os.path.join(root, f)
            rel = os.path.relpath(fp, '.')
            z.write(fp, rel)
            count += 1

shutil.copyfile(zip_name, "sellwithgurvinder_cpanel.zip")
print(f"SUCCESS: Created {zip_name} with {count} files packed.")
