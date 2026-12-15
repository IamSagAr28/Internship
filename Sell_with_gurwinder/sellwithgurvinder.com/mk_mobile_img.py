from PIL import Image
import os

# Create mobile-specific hero - very small for fast LCP on mobile 4G
src = "public/assets/lovable/hero-estate.webp"
dst = "public/assets/lovable/hero-mobile.webp"

with Image.open(src) as img:
    # 480px wide is enough for mobile screens
    ratio = 480 / float(img.width)
    new_h = int(img.height * ratio)
    mobile = img.resize((480, new_h), Image.Resampling.LANCZOS)
    mobile.save(dst, "WEBP", quality=60, optimize=True)
    size = os.path.getsize(dst)
    print(f"Mobile hero: {dst} = {size/1024:.1f} KB ({img.size} -> {mobile.size})")

# Also copy to assets/lovable for fallback
import shutil
shutil.copy(dst, "assets/lovable/hero-mobile.webp")
print("Done!")
