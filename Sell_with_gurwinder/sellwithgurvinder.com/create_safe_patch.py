import zipfile
import os
import glob

patch_zip = 'sellwithgurvinder_safe_patch.zip'
if os.path.exists(patch_zip):
    try:
        os.remove(patch_zip)
    except Exception:
        pass

# Explicit files
explicit_files = [
    'resources/views/index.blade.php',
    'resources/views/header.blade.php',
    'resources/views/footer.blade.php',
    'resources/views/appointment-modal.blade.php',
    'resources/views/floating-contact.blade.php',
    'resources/views/blog.blade.php',
    'resources/views/about.blade.php',
    'resources/views/contact.blade.php',
    'resources/views/county_landing.blade.php',
    'public/assets/css/styles.css',
    'public/assets/css/mobile-perf.css',
    'public/assets/js/script.js',
    'assets/css/styles.css',
    'assets/css/mobile-perf.css',
    'assets/js/script.js',
]

# Find all whitestag images
whitestag_images = []
for pattern in ['public/assets/images/whitestag*', 'assets/images/whitestag*']:
    whitestag_images.extend(glob.glob(pattern))

all_files = sorted(list(set(explicit_files + whitestag_images)))

count = 0
with zipfile.ZipFile(patch_zip, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in all_files:
        if os.path.exists(f):
            # Normalise path slashes
            f_norm = f.replace('\\', '/')
            z.write(f, f_norm)
            print(f'Added: {f_norm}')
            count += 1
        else:
            print(f'MISSING: {f}')

print(f'\nSUCCESS: Created {patch_zip} with {count} files packed.')
