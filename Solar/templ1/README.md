# ☀️ SolarTech 3D - Interactive Solar E-commerce Website

A fully immersive 3D e-commerce experience for browsing and purchasing solar panels, built with **Three.js** and **GSAP**.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Three.js](https://img.shields.io/badge/Three.js-r128-green)
![GSAP](https://img.shields.io/badge/GSAP-3.12.2-orange)

## ✨ Features

### 🎨 Immersive 3D Experience
- **Real 3D Solar Panels** rendered in the browser using WebGL
- **Interactive Controls** - rotate, zoom, and explore products
- **Realistic Lighting** - sun rays, shadows, and reflections
- **Smooth Animations** - GSAP-powered transitions and effects

### 🛍️ Complete E-commerce Flow
- **Product Catalog** - Browse 6+ solar panel models in 3D space
- **Product Details** - Drag to rotate, scroll to see internal layers
- **Solar Calculator** - Calculate savings with 3D visualization
- **Shopping Cart** - Full cart management with localStorage

### 🎯 Key Pages
1. **Home** - Orbiting 3D solar panel with hero section
2. **Products** - Horizontal scroll through 3D panels with hover effects
3. **Product Detail** - Interactive 3D model with layer separation
4. **Calculator** - 3D house with animated panel installation
5. **Cart** - Floating particles background with order management

## 🚀 Quick Start

### Option 1: Python Server
```bash
cd templ1
python -m http.server 8000
```

### Option 2: Node.js Server
```bash
cd templ1
npx http-server -p 8000
```

### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

Then navigate to `http://localhost:8000` in your browser.

## 📁 Project Structure

```
templ1/
├── index.html                 # Home page
├── products.html             # Product browsing
├── product-detail.html       # Product details
├── calculator.html           # Solar calculator
├── cart.html                 # Shopping cart
├── css/
│   └── main.css             # Complete design system
└── js/
    ├── data/
    │   └── products.js      # Product database
    ├── utils/
    │   └── three-setup.js   # Three.js utilities
    ├── models/
    │   ├── solar-panel.js   # Solar panel 3D model
    │   └── house.js         # House 3D model
    ├── scenes/
    │   ├── home-scene.js    # Home 3D scene
    │   ├── products-scene.js # Products 3D scene
    │   ├── detail-scene.js   # Detail 3D scene
    │   ├── calculator-scene.js # Calculator 3D scene
    │   └── cart-scene.js     # Cart 3D scene
    ├── animations/
    │   └── scroll-animations.js # GSAP animations
    └── cart/
        └── cart-manager.js   # Cart state management
```

## 🎮 Interactive Features

### Home Page
- ✅ Slow camera orbit animation
- ✅ Rotating solar panel in 3D
- ✅ Animated sun rays
- ✅ Floating colored particles

### Products Page
- ✅ Horizontal scroll with mouse wheel
- ✅ Hover to see product specs
- ✅ Click to zoom and navigate
- ✅ Glow effects on hover
- ✅ Dynamic spec cards

### Product Detail Page
- ✅ Drag to rotate panel
- ✅ Zoom in/out with wheel
- ✅ Scroll to separate layers
- ✅ Animated specifications
- ✅ Add to cart with feedback

### Calculator Page
- ✅ Enter monthly electricity bill
- ✅ 3D house model appears
- ✅ Solar panels animate onto roof
- ✅ Energy flow particle system
- ✅ Detailed savings calculations

### Cart Page
- ✅ Full cart management
- ✅ Quantity controls
- ✅ Real-time price updates
- ✅ localStorage persistence
- ✅ Floating particle background

## 🎨 Design System

### Colors
- **Primary Background**: `#0a0a0a`
- **Solar Yellow**: `#FFD700`
- **Solar Green**: `#00FF7F`
- **Accent Blue**: `#00D4FF`

### Typography
- **Body**: Inter
- **Display**: Outfit
- **Responsive 
**: Fluid sizing with `clamp()`

### Effects
- **Glassmorphism** - Frosted glass cards
- **Gradient Text** - Multi-color headlines
- **Glow Shadows** - Solar-colored glows
- **Smooth Transitions** - 0.3s ease standard

## 🛠️ Technologies

- **Three.js r128** - 3D rendering
- **GSAP 3.12.2** - Animations
- **ScrollTrigger** - Scroll effects
- **OrbitControls** - 3D interaction
- **HTML5 Canvas** - WebGL
- **CSS3** - Modern styling
- **JavaScript ES6+** - Clean code
- **localStorage** - Cart persistence

## 📱 Browser Support

- ✅ Chrome 90+ (Recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**Requirements**: WebGL support

## ⚙️ Customization

### Add New Products
Edit `js/data/products.js`:
```javascript
{
  id: 7,
  name: "UltraMax 700W",
  wattage: 700,
  efficiency: 25.0,
  warranty: 30,
  price: 549.99,
  // ...
}
```

### Change Colors
Update `css/main.css`:
```css
:root {
  --color-solar-yellow: #your-color;
  --color-solar-green: #your-color;
}
```

### Adjust Calculator
Modify `calculateSavings()` in `js/data/products.js`

## 📊 Performance

- ✅ Optimized 3D geometry
- ✅ Efficient rendering loop
- ✅ Proper resource disposal
- ✅ Smooth 60fps animations

## 🎯 User Flow

1. **Land** on home with orbiting 3D panel
2. **Browse** products with horizontal scroll
3. **Explore** details with drag rotation
4. **Calculate** savings with 3D visualization
5. **Add** to cart and checkout

## 📝 Notes

- All 3D models are **procedurally generated** (no external files)
- Cart data persists using **localStorage**
- Fully **responsive** design
- **CORS-friendly** when served via HTTP server

## 🙏 Credits

Built with ❤️ using:
- [Three.js](https://threejs.org/) - 3D library
- [GSAP](https://greensock.com/gsap/) - Animation platform
- [Google Fonts](https://fonts.google.com/) - Typography

## 📄 License

This project is open source and available for educational purposes.

---

**Enjoy exploring solar energy in 3D!** 🌞✨
