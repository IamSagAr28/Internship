import os
import re

# HTML files to update
files = ["index.html", "about.html", "tours.html", "gallery.html", "contact.html", "booking.html"]
base_path = "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5"

def remove_dividers(filename):
    path = os.path.join(base_path, filename)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to find the shape divider div and its content
    # Matches <div class="shape-divider..."> ... </div>
    pattern = r'<div class="shape-divider.*?</div>'
    
    # Remove all occurrences
    new_content, count = re.subn(pattern, '', content, flags=re.DOTALL)
    
    if count > 0:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Removed {count} dividers from {filename}")
    else:
        print(f"No dividers found in {filename}")

for file in files:
    remove_dividers(file)
