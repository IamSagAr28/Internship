import os

# The new SVG content for a modern, smooth layered wave
new_svg_content = """
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#FFFFFF" opacity=".1"></path>
                <path d="M0,0V15.81C13,36.92,54.64,64.31,118.78,63.15c66.52-1.21,118.78-43,180.73-51.58,69.54-9.67,131.64,22,176.32,44.75,54.43,27.7,112,65,195.93,52S810,75,858,65c58.74-12.24,104.45-29.34,142-33.63,40-4.57,96,3.67,144,18.67l56,18.67V0Z" fill="#FFFFFF" opacity=".3"></path>
                <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" class="shape-fill"></path>
            </svg>
"""

# HTML files to update
files = ["index.html", "about.html", "tours.html", "gallery.html", "contact.html", "booking.html"]
base_path = "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5"

def update_file(filename):
    path = os.path.join(base_path, filename)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace the divider
    import re
    # Regex to find the bottom shape divider content
    # We look for <div class="shape-divider bottom"> ... </div>
    # Using dotall to match across lines
    pattern = r'(<div class="shape-divider bottom">\s*)(<svg.*?</svg>)(\s*</div>)'
    
    # Check if the file has the pattern
    if re.search(pattern, content, re.DOTALL):
        # Substitute with new SVG
        new_content = re.sub(pattern, r'\1' + new_svg_content.strip() + r'\3', content, flags=re.DOTALL)
        
        # Also ensure background color is white for overlap-section if it exists
        # This prevents the "cutting" visual glitch
        new_content = new_content.replace('background-color: #f8f9fa;', 'background-color: #ffffff;')
        
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filename}")
    else:
        print(f"Pattern not found in {filename}")

for file in files:
    update_file(file)
