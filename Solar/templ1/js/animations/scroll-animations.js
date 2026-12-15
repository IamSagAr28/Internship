// GSAP Scroll Animations
class ScrollAnimations {
    static initHomeAnimations() {
        // Hero fade in
        gsap.from('.hero-content', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out'
        });

        // CTA buttons stagger
        gsap.from('.hero-cta .btn', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            delay: 1,
            ease: 'back.out(1.7)'
        });
    }

    static initProductsScrollAnimations() {
        // Floating spec cards
        gsap.utils.toArray('.spec-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom-=100',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: index * 0.1,
                ease: 'power2.out'
            });
        });
    }

    static initDetailScrollAnimations(solarPanel) {
        // Panel tilt on scroll
        ScrollTrigger.create({
            trigger: '.detail-section',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
                if (solarPanel && solarPanel.group) {
                    // Tilt panel
                    solarPanel.group.rotation.x = progress * 0.3;
                    solarPanel.group.rotation.y = progress * 0.5;
                }
            }
        });

        // Layer separation animation
        ScrollTrigger.create({
            trigger: '.specs-section',
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
                if (solarPanel) {
                    const distance = progress * 0.3;
                    solarPanel.separateLayers(distance);
                }
            }
        });

        // Specs fade in
        gsap.utils.toArray('.spec-item').forEach((item, index) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top bottom-=50',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                x: -30,
                duration: 0.6,
                delay: index * 0.1,
                ease: 'power2.out'
            });
        });
    }

    static initCalculatorAnimations() {
        // Form elements fade in
        gsap.from('.calculator-form', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.3,
            ease: 'power2.out'
        });

        // Results appear
        gsap.from('.results-container', {
            opacity: 0,
            scale: 0.9,
            duration: 0.6,
            ease: 'back.out(1.7)'
        });
    }

    static animatePanelInstallation(panels, duration = 2) {
        const timeline = gsap.timeline();

        panels.forEach((panel, index) => {
            timeline.from(panel.position, {
                y: 5,
                duration: duration / panels.length,
                ease: 'bounce.out'
            }, index * (duration / panels.length));

            timeline.from(panel.scale, {
                x: 0,
                y: 0,
                z: 0,
                duration: 0.3,
                ease: 'back.out(2)'
            }, index * (duration / panels.length));
        });

        return timeline;
    }

    static animateEnergyFlow(particles) {
        particles.forEach((particle, index) => {
            gsap.to(particle.position, {
                y: particle.position.y + 2,
                duration: 2,
                repeat: -1,
                delay: index * 0.1,
                ease: 'none'
            });

            gsap.to(particle.material, {
                opacity: 0,
                duration: 2,
                repeat: -1,
                delay: index * 0.1,
                ease: 'power2.in'
            });
        });
    }

    static animateCartItem(element) {
        gsap.from(element, {
            opacity: 0,
            x: -20,
            duration: 0.4,
            ease: 'power2.out'
        });
    }

    static removeCartItem(element, onComplete) {
        gsap.to(element, {
            opacity: 0,
            x: 20,
            height: 0,
            marginBottom: 0,
            duration: 0.4,
            ease: 'power2.in',
            onComplete: onComplete
        });
    }

    static pulseGlow(object, color = 0xffd700) {
        if (!object.userData.glowTween) {
            object.userData.glowTween = gsap.to(object.material, {
                emissiveIntensity: 0.5,
                duration: 1,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }
    }

    static stopPulseGlow(object) {
        if (object.userData.glowTween) {
            object.userData.glowTween.kill();
            object.userData.glowTween = null;
            gsap.to(object.material, {
                emissiveIntensity: 0,
                duration: 0.3
            });
        }
    }

    static cameraZoom(camera, targetPosition, duration = 1.5) {
        gsap.to(camera.position, {
            x: targetPosition.x,
            y: targetPosition.y,
            z: targetPosition.z,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    static init() {
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);

        // Smooth scroll
        ScrollTrigger.normalizeScroll(true);
    }
}

// Initialize on load
if (typeof gsap !== 'undefined') {
    ScrollAnimations.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScrollAnimations;
}
