// Home Page 3D Scene
class HomeScene {
    constructor() {
        this.threeSetup = new ThreeSetup('three-canvas');
        this.solarPanel = null;
        this.sunRays = null;
        this.init();
    }

    init() {
        // Create scene, camera, renderer
        this.threeSetup.createScene();
        this.threeSetup.createCamera(75, 0.1, 1000);
        this.threeSetup.camera.position.set(0, 0, 5);
        this.threeSetup.createRenderer();

        // Add lighting
        this.setupLighting();

        // Add solar panel
        this.addSolarPanel();

        // Add background elements
        this.addBackgroundElements();

        // Handle resize
        window.addEventListener('resize', () => this.threeSetup.onWindowResize());

        // Start animation
        this.threeSetup.startAnimation((deltaTime, elapsedTime) => {
            this.animate(deltaTime, elapsedTime);
        });

        // Initialize scroll animations
        ScrollAnimations.initHomeAnimations();

        // Hide loading screen
        setTimeout(() => {
            const loader = document.querySelector('.loading-screen');
            if (loader) {
                loader.classList.add('hidden');
            }
        }, 500);
    }

    setupLighting() {
        // Ambient light
        this.threeSetup.createAmbientLight(0xffffff, 0.3);

        // Hemisphere light
        this.threeSetup.createHemisphereLight(0x87ceeb, 0x362204, 0.4);

        // Sun (main directional light)
        const sun = this.threeSetup.createSunLight(0xffd700, 3);
        sun.position.set(5, 8, 5);

        // Accent lights
        const accentLight1 = this.threeSetup.createPointLight(0x00ff7f, 1, 20);
        accentLight1.position.set(-3, 2, 3);

        const accentLight2 = this.threeSetup.createPointLight(0xffd700, 0.8, 20);
        accentLight2.position.set(3, -2, 2);
    }

    addSolarPanel() {
        // Create main solar panel
        this.solarPanel = new SolarPanel({
            width: 1.0,
            height: 1.7,
            depth: 0.035,
            cellColor: { r: 0.1, g: 0.2, b: 0.4 }
        });

        const panelGroup = this.solarPanel.getGroup();
        panelGroup.rotation.x = -0.2;
        panelGroup.rotation.y = 0.3;
        this.threeSetup.scene.add(panelGroup);

        // Add sun rays
        this.sunRays = this.threeSetup.createSunRays();
        this.sunRays.position.set(2, 2, -2);
        this.sunRays.scale.set(0.5, 0.5, 0.5);
        this.threeSetup.scene.add(this.sunRays);
    }

    addBackgroundElements() {
        // Add stars
        this.threeSetup.createStarField(500);

        // Add floating particles
        this.createFloatingParticles();
    }

    createFloatingParticles() {
        const particleCount = 50;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 20;
            positions[i + 1] = (Math.random() - 0.5) * 20;
            positions[i + 2] = (Math.random() - 0.5) * 10;

            // Solar colors (yellow and green)
            const useYellow = Math.random() > 0.5;
            colors[i] = useYellow ? 1 : 0;
            colors[i + 1] = useYellow ? 0.84 : 1;
            colors[i + 2] = useYellow ? 0 : 0.5;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(geometry, material);
        this.threeSetup.scene.add(this.particles);
    }

    animate(deltaTime, elapsedTime) {
        // Slow camera orbit
        const radius = 5;
        const speed = 0.1;
        this.threeSetup.camera.position.x = Math.sin(elapsedTime * speed) * radius * 0.3;
        this.threeSetup.camera.position.y = Math.cos(elapsedTime * speed * 0.5) * 0.5;
        this.threeSetup.camera.lookAt(0, 0, 0);

        // Rotate solar panel slowly
        if (this.solarPanel) {
            this.solarPanel.group.rotation.y += deltaTime * 0.1;
        }

        // Rotate sun rays
        if (this.sunRays) {
            this.sunRays.rotation.z += deltaTime * 0.5;
        }

        // Animate particles
        if (this.particles) {
            this.particles.rotation.y += deltaTime * 0.05;

            const positions = this.particles.geometry.attributes.position.array;
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] += Math.sin(elapsedTime + i) * 0.001;
            }
            this.particles.geometry.attributes.position.needsUpdate = true;
        }
    }

    dispose() {
        this.threeSetup.dispose();
        if (this.solarPanel) {
            this.solarPanel.dispose();
        }
    }
}

// Initialize scene when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (ThreeSetup.checkWebGLSupport()) {
            new HomeScene();
        } else {
            console.error('WebGL not supported');
            document.querySelector('.loading-screen').innerHTML =
                '<p style="color: white;">WebGL is not supported on your device</p>';
        }
    });
} else {
    if (ThreeSetup.checkWebGLSupport()) {
        new HomeScene();
    }
}
