/**
 * Interactive 3D Globe for Distance Education Portal
 * Standalone version that works without module imports
 */

(function () {
    'use strict';

    // Wait for Three.js to load
    function initGlobe() {
        const container = document.getElementById('globe-container');
        if (!container || typeof THREE === 'undefined') {
            console.error('Globe container not found or THREE.js not loaded');
            return;
        }

        let scene, camera, renderer, globe, particles, controls;
        let animationId;

        function init() {
            // Scene setup
            scene = new THREE.Scene();
            scene.fog = new THREE.Fog(0x0a0a1a, 10, 50);

            // Camera setup
            const aspect = container.clientWidth / container.clientHeight;
            camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
            camera.position.z = 15;

            // Renderer setup
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true
            });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            createGlobe();
            createParticles();
            createLights();
            setupControls();
            setupEventListeners();
            animate();
        }

        function createGlobe() {
            // Main globe sphere - reduced segments for performance
            const geometry = new THREE.SphereGeometry(5, 32, 32); // Reduced from 64

            // Material with gradient effect
            const material = new THREE.MeshPhongMaterial({
                color: 0x8b5cf6,
                emissive: 0x3b82f6,
                emissiveIntensity: 0.3,
                shininess: 30,
                transparent: true,
                opacity: 0.9
            });

            globe = new THREE.Mesh(geometry, material);
            scene.add(globe);

            // Add wireframe overlay - also reduced segments
            const wireframeGeometry = new THREE.SphereGeometry(5.05, 20, 20); // Reduced from 32
            const wireframeMaterial = new THREE.MeshBasicMaterial({
                color: 0x8b5cf6,
                wireframe: true,
                transparent: true,
                opacity: 0.15
            });
            const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
            scene.add(wireframe);

            // Add India marker
            addLocationMarker(20.5937, 78.9629);
        }

        function addLocationMarker(lat, lon) {
            const phi = (90 - lat) * (Math.PI / 180);
            const theta = (lon + 180) * (Math.PI / 180);
            const radius = 5.1;

            const x = -(radius * Math.sin(phi) * Math.cos(theta));
            const y = radius * Math.cos(phi);
            const z = radius * Math.sin(phi) * Math.sin(theta);

            // Pulsing marker
            const markerGeometry = new THREE.SphereGeometry(0.2, 16, 16);
            const markerMaterial = new THREE.MeshBasicMaterial({
                color: 0xff6b6b,
                transparent: true,
                opacity: 0.9
            });
            const marker = new THREE.Mesh(markerGeometry, markerMaterial);
            marker.position.set(x, y, z);
            globe.add(marker);

            // Animated ring
            const ringGeometry = new THREE.RingGeometry(0.25, 0.3, 32);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: 0xff6b6b,
                transparent: true,
                opacity: 0.6,
                side: THREE.DoubleSide
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.position.set(x, y, z);
            ring.lookAt(0, 0, 0);
            globe.add(ring);

            // Store for animation
            globe.userData.marker = marker;
            globe.userData.ring = ring;
            globe.userData.ringMaterial = ringMaterial;
        }

        function createParticles() {
            const particlesGeometry = new THREE.BufferGeometry();
            const particlesCount = 300; // Reduced from 800
            const positions = new Float32Array(particlesCount * 3);
            const colors = new Float32Array(particlesCount * 3);

            const color1 = new THREE.Color(0x8b5cf6);
            const color2 = new THREE.Color(0x3b82f6);
            const color3 = new THREE.Color(0xec4899);

            for (let i = 0; i < particlesCount; i++) {
                const i3 = i * 3;
                const radius = 6 + Math.random() * 4;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);

                positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
                positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
                positions[i3 + 2] = radius * Math.cos(phi);

                const colorChoice = Math.random();
                const color = colorChoice < 0.33 ? color1 : colorChoice < 0.66 ? color2 : color3;
                colors[i3] = color.r;
                colors[i3 + 1] = color.g;
                colors[i3 + 2] = color.b;
            }

            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.15, // Slightly larger since fewer particles
                vertexColors: true,
                transparent: true,
                opacity: 0.7,
                blending: THREE.AdditiveBlending
            });

            particles = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particles);
        }

        function createLights() {
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
            scene.add(ambientLight);

            const pointLight1 = new THREE.PointLight(0x8b5cf6, 2, 50);
            pointLight1.position.set(10, 10, 10);
            scene.add(pointLight1);

            const pointLight2 = new THREE.PointLight(0x3b82f6, 2, 50);
            pointLight2.position.set(-10, -10, -10);
            scene.add(pointLight2);
        }

        function setupControls() {
            if (typeof THREE.OrbitControls !== 'undefined') {
                controls = new THREE.OrbitControls(camera, renderer.domElement);
                controls.enableDamping = true;
                controls.dampingFactor = 0.05;
                controls.enableZoom = false;
                controls.enablePan = false;
                controls.autoRotate = true;
                controls.autoRotateSpeed = 0.5;

                // Pause auto-rotation on interaction
                renderer.domElement.addEventListener('mousedown', function () {
                    controls.autoRotate = false;
                });

                renderer.domElement.addEventListener('mouseup', function () {
                    setTimeout(function () {
                        controls.autoRotate = true;
                    }, 3000);
                });
            }
        }

        function setupEventListeners() {
            window.addEventListener('resize', onWindowResize, false);
        }

        function onWindowResize() {
            const width = container.clientWidth;
            const height = container.clientHeight;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        }

        function animate() {
            animationId = requestAnimationFrame(animate);

            // Rotate globe slowly
            if (globe && !controls) {
                globe.rotation.y += 0.001; // Reduced from 0.002
            }

            // Rotate particles slower
            if (particles) {
                particles.rotation.y += 0.0003; // Reduced from 0.0005
            }

            // Animate marker ring (throttled)
            if (globe && globe.userData.ring) {
                const time = Date.now() * 0.002; // Slower animation
                const scale = 1 + Math.sin(time) * 0.2; // Reduced amplitude
                globe.userData.ring.scale.set(scale, scale, 1);
                globe.userData.ringMaterial.opacity = 0.5 + Math.sin(time) * 0.2;
            }

            // Update controls
            if (controls) {
                controls.update();
            }

            renderer.render(scene, camera);
        }

        // Initialize
        init();
    }

    // Load Three.js and OrbitControls, then initialize
    function loadScripts() {
        const threeScript = document.createElement('script');
        threeScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        threeScript.onload = function () {
            const controlsScript = document.createElement('script');
            controlsScript.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js';
            controlsScript.onload = function () {
                // Wait a bit for everything to be ready
                setTimeout(initGlobe, 100);
            };
            controlsScript.onerror = function () {
                // Initialize without controls if they fail to load
                setTimeout(initGlobe, 100);
            };
            document.head.appendChild(controlsScript);
        };
        threeScript.onerror = function () {
            console.error('Failed to load Three.js');
        };
        document.head.appendChild(threeScript);
    }

    // Start loading when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadScripts);
    } else {
        loadScripts();
    }
})();
