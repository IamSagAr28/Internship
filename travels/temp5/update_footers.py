import os
import re

# Define the new footer HTML structure
# We kept the content similar but wrapped it in the new classes
new_footer_html = """
    <footer>
        <div class="footer-big-text">TRAVEL</div>
        
        <div class="footer-card-wrapper reveal">
            <div class="footer-grid">
                <div class="footer-col">
                    <h3>World Nest Holidays</h3>
                    <p>Making your travel dreams a reality with curated tours and exceptional service.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
                
                <div class="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="tours.html">Tour Packages</a></li>
                        <li><a href="gallery.html">Gallery</a></li>
                        <li><a href="booking.html">Booking</a></li>
                    </ul>
                </div>
                
                <div class="footer-col">
                    <h3>Contact Info</h3>
                    <ul class="contact-web">
                        <li><i class="fas fa-map-marker-alt" style="margin-right: 10px;"></i> 123 Travel Lane, City Center, India</li>
                        <li><i class="fas fa-phone" style="margin-right: 10px;"></i> +91 98765 43210</li>
                        <li><i class="fas fa-envelope" style="margin-right: 10px;"></i> info@worldnestholidays.com</li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2024 World Nest Holidays. All Rights Reserved.</p>
                <div class="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms & Conditions</a>
                </div>
            </div>
        </div>
    </footer>
"""

files = ["index.html", "about.html", "tours.html", "gallery.html", "contact.html", "booking.html"]
base_path = "c:\\Users\\sagar\\OneDrive\\Desktop\\travels\\temp5"

def update_footers(filename):
    path = os.path.join(base_path, filename)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to find the footer block
    # Matches <footer ... > ... </footer>
    # Using specific markers if possible, or just the tag
    pattern = r'<footer.*?>.*?</footer>'
    
    # Check if footer exists
    if re.search(pattern, content, re.DOTALL):
        # Replace
        new_content = re.sub(pattern, new_footer_html, content, flags=re.DOTALL)
        
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated footer in {filename}")
    else:
        print(f"Footer not found in {filename}")

for file in files:
    update_footers(file)
