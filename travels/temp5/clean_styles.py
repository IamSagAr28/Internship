import re
import os

files = [
    "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5\\about.html",
    "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5\\tours.html",
    "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5\\gallery.html"
]

def clean_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to capture the .page-header block in the internal style
    # and strip out the duplicate properties, leaving only background-image
    # We look for .page-header { content }
    
    def replacer(match):
        block_content = match.group(0)
        # Check if it has background-image
        img_match = re.search(r'background-image:.*?;', block_content)
        if img_match:
            return f".page-header {{\n            {img_match.group(0)}\n        }}"
        return block_content

    # Match the CSS block for .page-header
    # DOTALL for multiline match
    new_content = re.sub(r'\.page-header\s*\{[^}]+\}', replacer, content)
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Cleaned {path}")

for file in files:
    clean_file(file)
