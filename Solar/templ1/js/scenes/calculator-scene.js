// Solar Calculator Page 3D Scene
class CalculatorScene {
    constructor() {
        this.threeSetup = new ThreeSetup('three-canvas');
        this.house = null;
        this.panels = [];
        this.energyParticles = [];
        this.init();
    }

    init() {
        // Create scene, camera, renderer
        this.threeSetup.createScene();
        this.threeSetup.createCamera(60, 0.1, 1000);
        this.threeSetup.camera.position.set(5, 4, 8);
        this.threeSetup.camera.lookAt(0, 1, 0);
        this.threeSetup.createRenderer();

        // Add lighting
        this.setupLighting();

        // Add house (initially hidden, will show after calculation)
        this.addHouse();

        // Add stars
        this.threeSetup.createStarField(300);

        // Setup calculator form
        this.setupCalculatorForm();

        // Handle resize
        window.addEventListener('resize', () => this.threeSetup.onWindowResize());

        // Start animation
        this.threeSetup.startAnimation((deltaTime, elapsedTime) => {
            this.animate(deltaTime, elapsedTime);
        });

        // Initialize animations
        ScrollAnimations.initCalculatorAnimations();

        // Hide loading screen
        setTimeout(() => {
            const loader = document.querySelector('.loading-screen');
            if (loader) loader.classList.add('hidden');
        }, 500);
    }

    setupLighting() {
        this.threeSetup.createAmbientLight(0xffffff, 0.4);
        this.threeSetup.createHemisphereLight(0x87ceeb, 0x554422, 0.5);

        const sun = this.threeSetup.createSunLight(0xffd700, 2);
        sun.position.set(8, 10, 5);
    }

    addHouse() {
        this.house = new House();
        const houseGroup = this.house.getGroup();
        houseGroup.scale.set(0, 0, 0); // Start hidden
        this.threeSetup.scene.add(houseGroup);
    }

    setupCalculatorForm() {
        const form = document.getElementById('calculator-form');
        const resultsContainer = document.getElementById('results-container');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const monthlyBill = parseFloat(document.getElementById('monthly-bill').value);

                if (monthlyBill && monthlyBill > 0) {
                    this.calculate(monthlyBill);
                    this.showHouseAndPanels(monthlyBill);
                }
            });
        }
    }

    calculate(monthlyBill) {
        const systemSize = calculateSystemSize(monthlyBill);
        const panelsNeeded = calculatePanelsNeeded(systemSize, 400);
        const savings = calculateSavings(monthlyBill, systemSize);

        // Display results
        const resultsContainer = document.getElementById('results-container');
        if (resultsContainer) {
            resultsContainer.style.display = 'block';
            resultsContainer.innerHTML = `
        <h2 class="text-gradient-yellow mb-md">Your Solar Solution</h2>
        
        <div class="grid grid-3" style="margin-bottom: 2rem;">
          <div class="card">
            <h3 style="color: var(--color-solar-yellow);">${panelsNeeded}</h3>
            <p>Solar Panels Needed</p>
          </div>
          
          <div class="card">
            <h3 style="color: var(--color-solar-green);">${systemSize.toFixed(1)} kW</h3>
            <p>System Size</p>
          </div>
          
          <div class="card">
            <h3 style="color: var(--color-solar-yellow);">$${savings.systemCost.toLocaleString()}</h3>
            <p>Estimated Cost</p>
          </div>
        </div>

        <div class="card" style="padding: 2rem;">
          <h3 class="mb-md">Savings Projection</h3>
          <div class="grid grid-2" style="gap: 1.5rem;">
            <div>
              <div style="font-size: 0.9rem; color: var(--color-gray-400);">Annual Savings</div>
              <div style="font-size: 1.5rem; font-weight: bold; color: var(--color-solar-green);">
                $${savings.annualSavings.toLocaleString()}
              </div>
            </div>
            <div>
              <div style="font-size: 0.9rem; color: var(--color-gray-400);">25-Year Savings</div>
              <div style="font-size: 1.5rem; font-weight: bold; color: var(--color-solar-green);">
                $${savings.twentyFiveYearSavings.toLocaleString()}
              </div>
            </div>
            <div>
              <div style="font-size: 0.9rem; color: var(--color-gray-400);">Payback Period</div>
              <div style="font-size: 1.5rem; font-weight: bold; color: var(--color-solar-yellow);">
                ${savings.paybackPeriod} years
              </div>
            </div>
            <div>
              <div style="font-size: 0.9rem; color: var(--color-gray-400);">CO₂ Offset (25 yrs)</div>
              <div style="font-size: 1.5rem; font-weight: bold; color: var(--color-solar-green);">
                ${(systemSize * 1.2 * 25).toFixed(0)} tons
              </div>
            </div>
          </div>

          <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
            <a href="products.html" class="btn btn-primary">Shop Solar Panels</a>
            <a href="cart.html" class="btn btn-outline">Request Installation</a>
          </div>
        </div>
      `;

            // Animate results in
            gsap.from(resultsContainer, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power2.out'
            });
        }
    }

    showHouseAndPanels(monthlyBill) {
        // Show house with scale animation
        gsap.to(this.house.getGroup().scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 1,
            ease: 'back.out(1.7)'
        });

        // Calculate panels needed
        const systemSize = calculateSystemSize(monthlyBill);
        const panelsNeeded = Math.min(calculatePanelsNeeded(systemSize, 400), 12); // Cap at 12 for visual

        // Add panels to roof after house appears
        setTimeout(() => {
            this.addPanelsToRoof(panelsNeeded);
        }, 1000);
    }

    addPanelsToRoof(count) {
        // Clear existing panels
        this.panels.forEach(panel => {
            this.threeSetup.scene.remove(panel.getGroup());
            panel.dispose();
        });
        this.panels = [];

        const roofPos = this.house.getRoofPosition();
        const panelsPerRow = Math.min(count, 4);
        const rows = Math.ceil(count / panelsPerRow);
        const spacing = 0.3;

        const panelObjects = [];

        for (let i = 0; i < count; i++) {
            const row = Math.floor(i / panelsPerRow);
            const col = i % panelsPerRow;

            const panel = new SolarPanel({
                width: 0.5,
                height: 0.8,
                depth: 0.02,
                cellColor: { r: 0.1, g: 0.2, b: 0.4 }
            });

            const group = panel.getGroup();
            const offsetX = (col - (panelsPerRow - 1) / 2) * (0.5 + spacing);
            const offsetZ = (row - (rows - 1) / 2) * (0.8 + spacing);

            group.position.set(
                offsetX,
                roofPos.y + 0.5,
                offsetZ
            );

            group.rotation.x = -Math.PI / 6; // Angled on roof
            group.scale.set(0, 0, 0); // Start invisible

            this.threeSetup.scene.add(group);
            this.panels.push(panel);
            panelObjects.push(group);
        }

        // Animate panels installation
        ScrollAnimations.animatePanelInstallation(panelObjects, 2);

        // Start energy flow after panels are installed
        setTimeout(() => {
            this.startEnergyFlow();
        }, 2500);
    }

    startEnergyFlow() {
        // Create energy particles flowing from panels
        const particleCount = 50;
        const geometry = new THREE.SphereGeometry(0.05, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffd700,
            transparent: true,
            opacity: 0.8
        });

        for (let i = 0; i < particleCount; i++) {
            const particle = new THREE.Mesh(geometry, material.clone());

            // Random position on roof
            particle.position.set(
                (Math.random() - 0.5) * 2,
                2.5,
                (Math.random() - 0.5) * 2
            );

            this.threeSetup.scene.add(particle);
            this.energyParticles.push(particle);
        }

        // Animate particles
        ScrollAnimations.animateEnergyFlow(this.energyParticles);
    }

    animate(deltaTime, elapsedTime) {
        // Gentle camera movement
        if (this.house) {
            const radius = 8;
            const angle = elapsedTime * 0.05;
            this.threeSetup.camera.position.x = Math.cos(angle) * radius;
            this.threeSetup.camera.position.z = Math.sin(angle) * radius;
            this.threeSetup.camera.lookAt(0, 1, 0);
        }

        // Reset particles that go too high
        this.energyParticles.forEach(particle => {
            if (particle.position.y > 5) {
                particle.position.y = 2.5;
                particle.material.opacity = 0.8;
            }
        });
    }

    dispose() {
        this.threeSetup.dispose();
        if (this.house) {
            this.house.dispose();
        }
        this.panels.forEach(panel => panel.dispose());
    }
}

// Initialize scene when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (ThreeSetup.checkWebGLSupport()) {
            new CalculatorScene();
        }
    });
} else {
    if (ThreeSetup.checkWebGLSupport()) {
        new CalculatorScene();
    }
}
