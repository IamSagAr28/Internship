import os
import zipfile
import shutil
import sys

def print_flush(msg):
    print(msg)
    sys.stdout.flush()

def create_hostingraja_zip():
    project_dir = os.path.abspath(r"c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\sellwithgurvinder.com")
    output_zip_root = os.path.abspath(r"c:\Users\sagar\OneDrive\Desktop\Sell_with_gurwinder\sellwithgurvinder_hostingraja_deploy.zip")
    output_zip_project = os.path.join(project_dir, "sellwithgurvinder_hostingraja_deploy.zip")

    print_flush("[INFO] Starting deployment zip generation for HostingRaja...")
    print_flush(f"[INFO] Source project directory: {project_dir}")

    # Excluded directories and files
    exclude_dirs = {
        "node_modules",
        ".git",
        ".github",
        ".vscode",
        ".idea",
        "temp_pw",
        os.path.join("public", "uploads"),
        os.path.join("storage", "app", "public")
    }

    exclude_files = {
        ".env",
        ".env.production",
        ".env.example",
        "database_backup.sql",
        "seo_team_county_pages_backup.sql",
        "database.sqlite",
        "build_output.log",
        "build_output.txt",
        "migrate.log",
        "migrate.txt",
        "test_err.log",
        "test_out.log",
        "make_clean_zip.py",
        "mk_mobile_img.py",
        "test_vendor.php"
    }

    # Directories under storage/framework or bootstrap/cache to clear content but preserve directory
    clear_contents_dirs = [
        os.path.join("storage", "framework", "cache", "data"),
        os.path.join("storage", "framework", "sessions"),
        os.path.join("storage", "framework", "views"),
        os.path.join("storage", "logs"),
        os.path.join("bootstrap", "cache")
    ]

    # Required placeholder directories (ensure they exist with .gitkeep)
    placeholder_dirs = [
        "storage/app/public/blog",
        "storage/app/public/gallery",
        "storage/framework/cache/data",
        "storage/framework/sessions",
        "storage/framework/views",
        "storage/logs",
        "bootstrap/cache",
        "public/images/properties",
        "public/uploads/blog",
        "public/uploads/properties",
        "public/uploads/gallery"
    ]

    temp_zip = output_zip_root + ".tmp"
    if os.path.exists(temp_zip):
        try:
            os.remove(temp_zip)
        except Exception:
            pass

    added_files = 0
    total_uncompressed_bytes = 0

    with zipfile.ZipFile(temp_zip, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        # Walk through the project directory
        for root, dirs, files in os.walk(project_dir):
            # Exclude unwanted directories in place
            dirs[:] = [d for d in dirs if d not in exclude_dirs]

            rel_root = os.path.relpath(root, project_dir)
            if rel_root == ".":
                rel_root = ""

            # Check if current directory is inside a clear_contents_dir or uploads
            is_cleared_dir = False
            for c_dir in clear_contents_dirs:
                if rel_root == c_dir or rel_root.startswith(c_dir + os.sep):
                    is_cleared_dir = True
                    break

            if is_cleared_dir or rel_root.startswith("public" + os.sep + "uploads") or rel_root.startswith("storage" + os.sep + "app"):
                continue

            for f in files:
                # Exclude zip files, logs, and excluded files
                if f.endswith(".zip") or f.endswith(".sql") or f.endswith(".sqlite") or f in exclude_files:
                    continue

                full_path = os.path.join(root, f)
                rel_path = os.path.normpath(os.path.join(rel_root, f)).replace("\\", "/")

                zf.write(full_path, rel_path)
                added_files += 1
                total_uncompressed_bytes += os.path.getsize(full_path)

        # Do NOT include .env - live .env must never be overwritten on deployment!
        print_flush("[INFO] Preserving server .env and database (skipped from ZIP for safety)...")

        # Add placeholder .gitkeep files for empty directories
        for p_dir in placeholder_dirs:
            gitkeep_arcname = f"{p_dir.strip('/')}/.gitkeep"
            zf.writestr(gitkeep_arcname, "# Placeholder\n")
            added_files += 1

    print_flush("[INFO] Finalizing ZIP archive...")

    # Move temporary zip to final location
    if os.path.exists(output_zip_root):
        try:
            os.remove(output_zip_root)
        except Exception:
            pass
    shutil.move(temp_zip, output_zip_root)

    # Copy to project folder as well for convenience
    try:
        shutil.copyfile(output_zip_root, output_zip_project)
    except Exception as e:
        print_flush(f"[WARNING] Copying to project dir: {e}")

    zip_size_mb = os.path.getsize(output_zip_root) / (1024 * 1024)
    uncompressed_size_mb = total_uncompressed_bytes / (1024 * 1024)

    print_flush("\n" + "="*60)
    print_flush(" SUCCESS! HostingRaja Deployment ZIP Created.")
    print_flush("="*60)
    print_flush(f"Zip Archive Path : {output_zip_root}")
    print_flush(f"Total Files      : {added_files}")
    print_flush(f"Compressed Size  : {zip_size_mb:.2f} MB")
    print_flush(f"Uncompressed     : {uncompressed_size_mb:.2f} MB")
    print_flush("="*60)

if __name__ == "__main__":
    create_hostingraja_zip()
