// Products Page 3D Scene
class ProductsScene {
    constructor() {
        this.threeSetup = new ThreeSetup('three-canvas');
        this.products = [];
        this.selectedProduct = null;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.scrollProgress = 0;
        this.init();
    }

    init() {
        // Create scene, camera, renderer
        this.threeSetup.createScene();
        this.threeSetup.createCamera(75, 0.1, 1000);
        this.threeSetup.camera.position.set(0, 0, 8);
        this.threeSetup.createRenderer();

        // Add lighting
        this.setupLighting();

        // Add solar panels
        this.addProducts();

        // Add event listeners
        this.setupEventListeners();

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
        this.threeSetup.createAmbientLight(0xffffff, 0.4);
        this.threeSetup.createHemisphereLight(0x87ceeb, 0x362204, 0.3);

        const sun = this.threeSetup.createSunLight(0xffd700, 2);
        sun.position.set(3, 5, 3);

        // Product spotlights
        this.productLights = [];
    }

    addProducts() {
        const productsData = getAllProducts();
        const spacing = 4;
        const startX = -(productsData.length - 1) * spacing / 2;

        productsData.forEach((productData, index) => {
            const panel = new SolarPanel({
                width: productData.dimensions.width,
                height: productData.dimensions.height,
                depth: productData.dimensions.depth,
                cellColor: productData.color
            });

            const group = panel.getGroup();
            group.position.x = startX + index * spacing;
            group.position.y = 0;
            group.rotation.x = -0.3;
            group.userData.productId = productData.id;
            group.userData.panel = panel;

            this.threeSetup.scene.add(group);
            this.products.push(group);

            // Add spotlight for each product
            const spotlight = this.threeSetup.createPointLight(0xffd700, 0.5, 10);
            spotlight.position.copy(group.position);
            spotlight.position.z = 3;
            this.productLights.push(spotlight);

            // Add glow mesh
            const glow = panel.addGlow(0xffd700, 0.5);
            glow.userData.isGlow = true;
        });
    }

    setupEventListeners() {
        // Mouse move for hover detection
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));

        // Click for product selection
        window.addEventListener('click', (e) => this.onMouseClick(e));

        // Horizontal scroll
        let isScrolling = false;
        let scrollTimeout;

        window.addEventListener('wheel', (e) => {
            if (!isScrolling) {
                isScrolling = true;
            }

            clearTimeout(scrollTimeout);

            // Horizontal scroll with mouse wheel
            this.scrollProgress += e.deltaY * 0.001;
            this.scrollProgress = Math.max(0, Math.min(1, this.scrollProgress));

            scrollTimeout = setTimeout(() => {
                isScrolling = false;
            }, 150);
        }, { passive: true });

        // Window resize
        window.addEventListener('resize', () => this.threeSetup.onWindowResize());
    }

    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Raycast to detect hover
        this.raycaster.setFromCamera(this.mouse, this.threeSetup.camera);
        const intersects = this.raycaster.intersectObjects(this.products, true);

        // Reset all glows
        this.products.forEach((product, index) => {
            const glowMesh = product.children.find(child => child.userData.isGlow);
            if (glowMesh) {
                gsap.to(glowMesh.material, {
                    opacity: 0,
                    duration: 0.3
                });
            }

            gsap.to(this.productLights[index], {
                intensity: 0.5,
                duration: 0.3
            });
        });

        // Highlight hovered product
        if (intersects.length > 0) {
            const hoveredGroup = this.products.find(p => {
                return intersects[0].object === p || intersects[0].object.parent === p;
            });

            if (hoveredGroup) {
                const glowMesh = hoveredGroup.children.find(child => child.userData.isGlow);
                if (glowMesh) {
                    gsap.to(glowMesh.material, {
                        opacity: 0.3,
                        duration: 0.3
                    });
                }

                const index = this.products.indexOf(hoveredGroup);
                if (index !== -1 && this.productLights[index]) {
                    gsap.to(this.productLights[index], {
                        intensity: 2,
                        duration: 0.3
                    });
                }

                document.body.style.cursor = 'pointer';
                this.updateSpecCard(hoveredGroup.userData.productId);
            }
        } else {
            document.body.style.cursor = 'default';
            this.hideSpecCard();
        }
    }

    onMouseClick(event) {
        this.raycaster.setFromCamera(this.mouse, this.threeSetup.camera);
        const intersects = this.raycaster.intersectObjects(this.products, true);

        if (intersects.length > 0) {
            const clickedGroup = this.products.find(p => {
                return intersects[0].object === p || intersects[0].object.parent === p;
            });

            if (clickedGroup) {
                const productId = clickedGroup.userData.productId;

                // Zoom to product
                ScrollAnimations.cameraZoom(
                    this.threeSetup.camera,
                    {
                        x: clickedGroup.position.x,
                        y: clickedGroup.position.y,
                        z: 5
                    },
                    1.5
                );

                // Navigate to product detail after zoom
                setTimeout(() => {
                    window.location.href = `product-detail.html?id=${productId}`;
                }, 1600);
            }
        }
    }

    updateSpecCard(productId) {
        const product = getProductById(productId);
        if (!product) return;

        let specCard = document.querySelector('.spec-card');
        if (!specCard) {
            specCard = document.createElement('div');
            specCard.className = 'spec-card card';
            specCard.style.cssText = `
        position: fixed;
        top: 50%;
        right: 2rem;
        transform: translateY(-50%);
        padding: 1.5rem;
        max-width: 300px;
        z-index: 100;
      `;
            document.body.appendChild(specCard);
        }

        specCard.innerHTML = `
      <h3 style="margin-bottom: 1rem;">${product.name}</h3>
      <div style="display: flex; flex-direction: column; gap: 0.5rem; color: var(--color-gray-300);">
        <div><strong>Wattage:</strong> ${product.wattage}W</div>
        <div><strong>Efficiency:</strong> ${product.efficiency}%</div>
        <div><strong>Warranty:</strong> ${product.warranty} years</div>
        <div><strong>Price:</strong> $${product.price.toFixed(2)}</div>
      </div>
      <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" 
              onclick="window.location.href='product-detail.html?id=${product.id}'">
        View Details
      </button>
    `;

        gsap.fromTo(specCard,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.3 }
        );
    }

    hideSpecCard() {
        const specCard = document.querySelector('.spec-card');
        if (specCard) {
            gsap.to(specCard, {
                opacity: 0,
                x: 20,
                duration: 0.3,
                onComplete: () => specCard.remove()
            });
        }
    }

    animate(deltaTime, elapsedTime) {
        // Update camera position based on scroll
        const maxScroll = (this.products.length - 1) * 4;
        this.threeSetup.camera.position.x = this.scrollProgress * maxScroll - maxScroll / 2;

        // Gentle float animation for products
        this.products.forEach((product, index) => {
            product.position.y = Math.sin(elapsedTime + index) * 0.1;
            product.rotation.y = Math.sin(elapsedTime * 0.5 + index) * 0.05;
        });
    }

    dispose() {
        this.threeSetup.dispose();
        this.products.forEach(product => {
            if (product.userData.panel) {
                product.userData.panel.dispose();
            }
        });
    }
}

// Initialize scene when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (ThreeSetup.checkWebGLSupport()) {
            new ProductsScene();
        }
    });
} else {
    if (ThreeSetup.checkWebGLSupport()) {
        new ProductsScene();
    }
}
