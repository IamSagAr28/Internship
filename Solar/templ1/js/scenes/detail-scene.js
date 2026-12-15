// Product Detail Page 3D Scene
class DetailScene {
    constructor() {
        this.threeSetup = new ThreeSetup('three-canvas');
        this.solarPanel = null;
        this.controls = null;
        this.productId = this.getProductIdFromURL();
        this.product = null;
        this.init();
    }

    getProductIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        return parseInt(urlParams.get('id')) || 1;
    }

    init() {
        this.product = getProductById(this.productId);
        if (!this.product) {
            window.location.href = 'products.html';
            return;
        }

        // Create scene, camera, renderer
        this.threeSetup.createScene();
        this.threeSetup.createCamera(50, 0.1, 1000);
        this.threeSetup.camera.position.set(0, 0, 4);
        this.threeSetup.createRenderer();

        // Add lighting
        this.setupLighting();

        // Add solar panel
        this.addSolarPanel();

        // Add orbit controls
        this.setupControls();

        // Populate product info
        this.populateProductInfo();

        // Handle resize
        window.addEventListener('resize', () => this.threeSetup.onWindowResize());

        // Start animation
        this.threeSetup.startAnimation((deltaTime, elapsedTime) => {
            this.animate(deltaTime, elapsedTime);
        });

        // Initialize scroll animations
        ScrollAnimations.initDetailScrollAnimations(this.solarPanel);

        // Setup cart button
        this.setupCartButton();

        // Hide loading screen
        setTimeout(() => {
            const loader = document.querySelector('.loading-screen');
            if (loader) loader.classList.add('hidden');
        }, 500);
    }

    setupLighting() {
        this.threeSetup.createAmbientLight(0xffffff, 0.5);
        this.threeSetup.createHemisphereLight(0x87ceeb, 0x362204, 0.4);

        const sun = this.threeSetup.createSunLight(0xffd700, 2.5);
        sun.position.set(3, 4, 3);

        // Additional accent lights
        const accent1 = this.threeSetup.createPointLight(0x00ff7f, 1, 15);
        accent1.position.set(-2, 1, 2);

        const accent2 = this.threeSetup.createPointLight(0xffd700, 0.8, 15);
        accent2.position.set(2, -1, 2);
    }

    addSolarPanel() {
        this.solarPanel = new SolarPanel({
            width: this.product.dimensions.width,
            height: this.product.dimensions.height,
            depth: this.product.dimensions.depth,
            cellColor: this.product.color
        });

        const group = this.solarPanel.getGroup();
        group.rotation.x = -0.3;
        group.rotation.y = 0.2;
        this.threeSetup.scene.add(group);
    }

    setupControls() {
        this.controls = new THREE.OrbitControls(
            this.threeSetup.camera,
            this.threeSetup.renderer.domElement
        );

        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.enableZoom = true;
        this.controls.enablePan = false;
        this.controls.minDistance = 2;
        this.controls.maxDistance = 8;
        this.controls.maxPolarAngle = Math.PI / 1.5;
    }

    populateProductInfo() {
        // Update title
        const titleEl = document.getElementById('product-title');
        if (titleEl) titleEl.textContent = this.product.name;

        // Update description
        const descEl = document.getElementById('product-description');
        if (descEl) descEl.textContent = this.product.description;

        // Update specs
        const specsContainer = document.getElementById('specs-container');
        if (specsContainer) {
            specsContainer.innerHTML = `
        <div class="spec-item">
          <div class="spec-label">Wattage</div>
          <div class="spec-value">${this.product.wattage}W</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Efficiency</div>
          <div class="spec-value">${this.product.efficiency}%</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Warranty</div>
          <div class="spec-value">${this.product.warranty} years</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Dimensions</div>
          <div class="spec-value">${this.product.dimensions.width}m × ${this.product.dimensions.height}m</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Price</div>
          <div class="spec-value text-gradient-yellow">$${this.product.price.toFixed(2)}</div>
        </div>
      `;
        }

        // Update features
        const featuresContainer = document.getElementById('features-container');
        if (featuresContainer && this.product.features) {
            featuresContainer.innerHTML = this.product.features
                .map(feature => `<li>${feature}</li>`)
                .join('');
        }
    }

    setupCartButton() {
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            // Check if already in cart
            if (cart.isInCart(this.productId)) {
                addToCartBtn.innerHTML = '✓ In Cart';
                addToCartBtn.classList.remove('btn-primary');
                addToCartBtn.classList.add('btn-secondary');
            }

            addToCartBtn.addEventListener('click', () => {
                cart.addItem(this.product, 1);
                addToCartBtn.innerHTML = '✓ Added to Cart';
                addToCartBtn.classList.remove('btn-primary');
                addToCartBtn.classList.add('btn-secondary');

                // Show success animation
                gsap.fromTo(addToCartBtn,
                    { scale: 1 },
                    { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 }
                );

                setTimeout(() => {
                    addToCartBtn.innerHTML = '✓ In Cart';
                }, 2000);
            });
        }
    }

    animate(deltaTime, elapsedTime) {
        // Update controls
        if (this.controls) {
            this.controls.update();
        }

        // Subtle auto-rotation when not interacting
        if (this.solarPanel && !this.controls.enabled) {
            this.solarPanel.group.rotation.y += deltaTime * 0.1;
        }
    }

    dispose() {
        this.threeSetup.dispose();
        if (this.solarPanel) {
            this.solarPanel.dispose();
        }
        if (this.controls) {
            this.controls.dispose();
        }
    }
}

// Initialize scene when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (ThreeSetup.checkWebGLSupport()) {
            new DetailScene();
        }
    });
} else {
    if (ThreeSetup.checkWebGLSupport()) {
        new DetailScene();
    }
}
