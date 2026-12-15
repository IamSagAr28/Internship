// Three.js Setup Utilities
class ThreeSetup {
    constructor(canvasId = 'three-canvas') {
        this.canvas = document.getElementById(canvasId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();
        this.animationId = null;
    }

    // Initialize scene
    createScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);
        return this.scene;
    }

    // Initialize camera
    createCamera(fov = 75, near = 0.1, far = 1000) {
        this.camera = new THREE.PerspectiveCamera(
            fov,
            window.innerWidth / window.innerHeight,
            near,
            far
        );
        this.camera.position.z = 5;
        return this.camera;
    }

    // Initialize renderer
    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        return this.renderer;
    }

    // Create ambient light
    createAmbientLight(color = 0xffffff, intensity = 0.5) {
        const light = new THREE.AmbientLight(color, intensity);
        this.scene.add(light);
        return light;
    }

    // Create sun (directional light)
    createSunLight(color = 0xffd700, intensity = 2) {
        const sun = new THREE.DirectionalLight(color, intensity);
        sun.position.set(5, 8, 5);
        sun.castShadow = true;

        // Shadow settings
        sun.shadow.mapSize.width = 2048;
        sun.shadow.mapSize.height = 2048;
        sun.shadow.camera.near = 0.5;
        sun.shadow.camera.far = 50;
        sun.shadow.camera.left = -10;
        sun.shadow.camera.right = 10;
        sun.shadow.camera.top = 10;
        sun.shadow.camera.bottom = -10;

        this.scene.add(sun);
        return sun;
    }

    // Create point light
    createPointLight(color = 0xffffff, intensity = 1, distance = 10) {
        const light = new THREE.PointLight(color, intensity, distance);
        light.castShadow = true;
        this.scene.add(light);
        return light;
    }

    // Create hemisphere light (sky and ground)
    createHemisphereLight(skyColor = 0x87ceeb, groundColor = 0x362204, intensity = 0.6) {
        const light = new THREE.HemisphereLight(skyColor, groundColor, intensity);
        this.scene.add(light);
        return light;
    }

    // Add stars to background
    createStarField(count = 1000) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 100;
            positions[i + 1] = (Math.random() - 0.5) * 100;
            positions[i + 2] = (Math.random() - 0.5) * 100;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            transparent: true,
            opacity: 0.8
        });

        const stars = new THREE.Points(geometry, material);
        this.scene.add(stars);
        return stars;
    }

    // Create sun rays effect
    createSunRays() {
        const rayGeometry = new THREE.ConeGeometry(0.1, 3, 4);
        const rayMaterial = new THREE.MeshBasicMaterial({
            color: 0xffd700,
            transparent: true,
            opacity: 0.3
        });

        const rays = [];
        for (let i = 0; i < 8; i++) {
            const ray = new THREE.Mesh(rayGeometry, rayMaterial);
            ray.rotation.z = (i * Math.PI) / 4;
            rays.push(ray);
        }

        const raysGroup = new THREE.Group();
        rays.forEach(ray => raysGroup.add(ray));

        return raysGroup;
    }

    // Handle window resize
    onWindowResize() {
        if (this.camera && this.renderer) {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        }
    }

    // Start animation loop
    startAnimation(animateCallback) {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);

            const deltaTime = this.clock.getDelta();
            const elapsedTime = this.clock.getElapsedTime();

            if (animateCallback) {
                animateCallback(deltaTime, elapsedTime);
            }

            if (this.renderer && this.scene && this.camera) {
                this.renderer.render(this.scene, this.camera);
            }
        };

        animate();
    }

    // Stop animation loop
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    // Clean up
    dispose() {
        this.stopAnimation();

        if (this.renderer) {
            this.renderer.dispose();
        }

        if (this.scene) {
            this.scene.traverse((object) => {
                if (object.geometry) {
                    object.geometry.dispose();
                }
                if (object.material) {
                    if (Array.isArray(object.material)) {
                        object.material.forEach(material => material.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            });
        }
    }

    // Check WebGL support
    static checkWebGLSupport() {
        try {
            const canvas = document.createElement('canvas');
            return !!(
                window.WebGLRenderingContext &&
                (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
            );
        } catch (e) {
            return false;
        }
    }

    // Detect device performance
    static detectPerformance() {
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        );

        // Simple performance check based on device
        if (isMobile) {
            return 'low';
        }

        // Could add more sophisticated checks here
        return 'high';
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThreeSetup;
}
