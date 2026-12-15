// Cart Page 3D Scene
class CartScene {
    constructor() {
        this.threeSetup = new ThreeSetup('three-canvas');
        this.particles = null;
        this.init();
    }

    init() {
        // Create scene, camera, renderer
        this.threeSetup.createScene();
        this.threeSetup.createCamera(75, 0.1, 1000);
        this.threeSetup.camera.position.set(0, 0, 8);
        this.threeSetup.createRenderer();

        // Add minimal lighting
        this.setupLighting();

        // Add floating particles
        this.createFloatingParticles();

        // Setup cart UI
        this.setupCartUI();

        // Listen for cart updates
        window.addEventListener('cartUpdated', () => this.updateCartUI());

        // Handle resize
        window.addEventListener('resize', () => this.threeSetup.onWindowResize());

        // Start animation
        this.threeSetup.startAnimation((deltaTime, elapsedTime) => {
            this.animate(deltaTime, elapsedTime);
        });

        // Hide loading screen
        setTimeout(() => {
            const loader = document.querySelector('.loading-screen');
            if (loader) loader.classList.add('hidden');
        }, 500);
    }

    setupLighting() {
        this.threeSetup.createAmbientLight(0xffffff, 0.2);

        const light1 = this.threeSetup.createPointLight(0xffd700, 0.5, 20);
        light1.position.set(-5, 3, 2);

        const light2 = this.threeSetup.createPointLight(0x00ff7f, 0.5, 20);
        light2.position.set(5, -3, 2);
    }

    createFloatingParticles() {
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 30;
            positions[i + 1] = (Math.random() - 0.5) * 30;
            positions[i + 2] = (Math.random() - 0.5) * 20 - 5;

            const useYellow = Math.random() > 0.5;
            colors[i] = useYellow ? 1 : 0;
            colors[i + 1] = useYellow ? 0.84 : 1;
            colors[i + 2] = useYellow ? 0 : 0.5;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(geometry, material);
        this.threeSetup.scene.add(this.particles);
    }

    setupCartUI() {
        this.updateCartUI();
    }

    updateCartUI() {
        const cartItems = cart.getItems();
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const emptyCart = document.getElementById('empty-cart');
        const cartContent = document.getElementById('cart-content');

        if (cartItems.length === 0) {
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartContent) cartContent.style.display = 'none';
            return;
        }

        if (emptyCart) emptyCart.style.display = 'none';
        if (cartContent) cartContent.style.display = 'block';

        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item card" data-item-id="${item.id}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem;">
            <div style="flex: 1;">
              <h3 style="margin-bottom: 0.5rem;">${item.name}</h3>
              <p style="color: var(--color-gray-400); margin-bottom: 0.5rem;">
                ${item.wattage}W Solar Panel
              </p>
              <div style="color: var(--color-solar-yellow); font-size: 1.25rem; font-weight: 600;">
                $${item.price.toFixed(2)}
              </div>
            </div>
            
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="display: flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.05); border-radius: 0.5rem; padding: 0.5rem;">
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, ${item.quantity - 1})">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
                <span style="min-width: 2rem; text-align: center; font-weight: 600;">${item.quantity}</span>
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, ${item.quantity + 1})">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
              
              <button class="remove-btn" onclick="removeFromCart(${item.id})" 
                      style="color: var(--color-accent-orange); padding: 0.5rem;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `).join('');

            // Animate items in
            document.querySelectorAll('.cart-item').forEach((item, index) => {
                gsap.from(item, {
                    opacity: 0,
                    x: -20,
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: 'power2.out'
                });
            });
        }

        if (cartTotal) {
            const total = cart.getTotal();
            cartTotal.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <span style="font-size: 1.1rem;">Subtotal:</span>
          <span style="font-size: 1.5rem; font-weight: 700; color: var(--color-solar-yellow);">
            $${total.toFixed(2)}
          </span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1);">
          <span style="color: var(--color-gray-400);">Estimated Tax:</span>
          <span style="color: var(--color-gray-400);">
            $${(total * 0.08).toFixed(2)}
          </span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
          <span style="font-size: 1.25rem; font-weight: 600;">Total:</span>
          <span style="font-size: 2rem; font-weight: 800; color: var(--color-solar-green);">
            $${(total * 1.08).toFixed(2)}
          </span>
        </div>
        <button class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;" 
                onclick="checkout()">
          Proceed to Checkout
        </button>
        <button class="btn btn-outline" style="width: 100%; margin-top: 1rem;" 
                onclick="window.location.href='products.html'">
          Continue Shopping
        </button>
      `;
        }
    }

    animate(deltaTime, elapsedTime) {
        // Rotate particles slowly
        if (this.particles) {
            this.particles.rotation.y += deltaTime * 0.02;
            this.particles.rotation.x += deltaTime * 0.01;

            // Animate individual particles
            const positions = this.particles.geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] += Math.sin(elapsedTime + i) * 0.001;
            }
            this.particles.geometry.attributes.position.needsUpdate = true;
        }
    }

    dispose() {
        this.threeSetup.dispose();
    }
}

// Global functions for cart operations
function changeQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    cart.updateQuantity(productId, newQuantity);
}

function removeFromCart(productId) {
    const item = document.querySelector(`[data-item-id="${productId}"]`);
    if (item) {
        ScrollAnimations.removeCartItem(item, () => {
            cart.removeItem(productId);
        });
    }
}

function checkout() {
    alert('Checkout functionality would be implemented here.\nTotal: $' + (cart.getTotal() * 1.08).toFixed(2));
}

// Initialize scene when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (ThreeSetup.checkWebGLSupport()) {
            new CartScene();
        }
    });
} else {
    if (ThreeSetup.checkWebGLSupport()) {
        new CartScene();
    }
}
