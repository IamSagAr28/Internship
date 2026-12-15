/**
 * Luxury Redesign Interactions - Sell With Gurvinder
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Programmatically apply layout reveal classes to existing sections & cards
    const selectorsToReveal = [
        '.ftco-services .services-wrap',
        '.room-wrap',
        '.wrap-about',
        '.services-2',
        '.why-choose-card',
        '.testimony-wrap',
        '.faq-section',
        '.accordion .card',
        '.blog-entry',
        '.heading-section',
        '.contact-wrap',
        '.info-wrap',
        '.stat-box'
    ];
    
    selectorsToReveal.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal-item');
        });
    });
    
    // 2. Intersection Observer for Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // Trigger counter animation if it has numerical statistics
                const counterElement = entry.target.querySelector('.counter-value');
                if (counterElement) {
                    animateCounter(counterElement);
                }
                
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-item').forEach(el => {
        revealObserver.observe(el);
    });

    // 3. Sticky Navbar Color and Shadow Transition on Scroll
    const navbar = document.querySelector('.ftco_navbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // 4. Parallax Background Scroll Animation for Desktop Devices
    const parallaxSects = document.querySelectorAll('.hero-wrap, .ftco-intro');
    if (parallaxSects.length > 0 && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxSects.forEach(sect => {
                const limit = sect.offsetTop + sect.offsetHeight;
                if (scrolled > sect.offsetTop - window.innerHeight && scrolled < limit) {
                    const yPos = -(scrolled - sect.offsetTop) / 3;
                    sect.style.backgroundPosition = `50% ${yPos}px`;
                }
            });
        }, { passive: true });
    }

    // 5. Image Pan-Zoom on Card Hover (with elevation highlights)
    document.querySelectorAll('.services-wrap, .room-wrap, .why-choose-card').forEach(card => {
        const img = card.querySelector('img, .img');
        if (img) {
            card.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.05) translateY(-5px)';
                img.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            });
            card.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1) translateY(0)';
            });
        }
    });

    // 6. Interactive form inputs
    document.querySelectorAll('.form-control').forEach(input => {
        const group = input.closest('.form-group');
        if (group) {
            input.addEventListener('focus', () => {
                group.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                if (input.value === '') {
                    group.classList.remove('focused');
                }
            });
            // Init check on load
            if (input.value !== '') {
                group.classList.add('focused');
            }
        }
    });

    // 7. Numeric Counter Animation Logic
    function animateCounter(el) {
        const targetStr = el.getAttribute('data-target') || el.textContent.trim();
        const targetValue = parseInt(targetStr.replace(/\D/g, ''), 10);
        if (isNaN(targetValue)) return;
        
        let start = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / targetValue));
        const suffix = targetStr.replace(/\d/g, ''); // retain '+' or '%'
        
        const timer = setInterval(() => {
            start += Math.ceil(targetValue / 50); // increment steps
            if (start >= targetValue) {
                el.textContent = targetValue + suffix;
                clearInterval(timer);
            } else {
                el.textContent = start + suffix;
            }
        }, Math.max(stepTime, 30));
    }

    // 8. Smooth Scroll Trigger for local anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length <= 1) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
