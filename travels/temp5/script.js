document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Hero Slider Logic (Auto & Manual) ---
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');

    if (slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;
        const slideInterval = 6000; // Slower transition for parallax feel

        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));

            if (index >= totalSlides) currentSlide = 0;
            else if (index < 0) currentSlide = totalSlides - 1;
            else currentSlide = index;

            slides[currentSlide].classList.add('active');
        };

        const nextSlide = () => { showSlide(currentSlide + 1); };
        const prevSlide = () => { showSlide(currentSlide - 1); };

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
            prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });
        }

        let slideTimer = setInterval(nextSlide, slideInterval);
        function resetTimer() {
            clearInterval(slideTimer);
            slideTimer = setInterval(nextSlide, slideInterval);
        }
    }

    // --- Scroll Animations (Intersection Observer) ---
    // Select all major elements to apply the animation
    const animateSelectors = [
        '.section-header',
        '.intro-text',
        '.accordion-item',  // If any
        '.footer-col',
        '.tour-card',
        '.feature-box',
        '.contact-info-box',
        '.glass-card',
        '.image-blend-wrapper',
        '.booking-container',
        '.gallery-item',
        'form',
        '.map-container'
    ];

    // Combine selectors and select elements
    const revealElements = document.querySelectorAll(animateSelectors.join(', ') + ', .reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once for smoother performance
            }
        });
    }, {
        root: null,
        threshold: 0.1, // Trigger slightly earlier
        rootMargin: "0px 0px -50px 0px" // Offset to trigger animation as it comes up
    });

    revealElements.forEach(el => {
        // Ensure the class is there for the CSS to pick up (opacity: 0)
        // Check if it already has a specific direction class, if not add general 'reveal'
        if (!el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
            el.classList.add('reveal');
        }
        revealObserver.observe(el);
    });


    // --- Parallax Effect on Scroll ---
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Parallax for Hero Text
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = 1 - scrolled / 700;
        }

        // Parallax for Background Image in Hero
        const activeSlide = document.querySelector('.slide.active');
        if (activeSlide) {
            activeSlide.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }
    });

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    });
});
