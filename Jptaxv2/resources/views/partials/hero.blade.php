<!-- Hero Section -->
<section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div class="absolute inset-0">
        <img src="/hero-office.jpg" alt="Modern executive office — JP Tax and Accounting" class="w-full h-full object-cover" width="1920" height="1080" />
        <div class="absolute inset-0 bg-navy/60"></div>
    </div>

    <div class="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-7xl pt-24">
        <div class="inline-block bg-copper/20 border border-copper/30 rounded-full px-4 py-1.5 mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 0.05s">
            <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase">Serving Across Indiana — Fully Remote</span>
        </div>

        <h1 class="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.15s">
            Trusted Tax &amp; Accounting
            <br class="hidden sm:block" />
            Services <span class="text-copper">Across Indiana</span>
        </h1>

        <p class="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up" style="animation-delay: 0.3s">
            Secure, fully remote tax and payroll solutions.
            We manage the complexity so you don't have to.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 opacity-0 animate-fade-in-up" style="animation-delay: 0.45s">
            @if(config('features.show_frontend_interactive_features'))
                <a href="#contact" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20">Get Started</a>
                {{-- <a href="#book" class="border-2 border-copper text-copper hover:bg-copper/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">Book Consultation</a> --}}
            @else
                <a href="#services" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20">Our Services</a>
                <a href="#contact" class="border-2 border-copper text-copper hover:bg-copper/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">Contact Us</a>
            @endif
        </div>

        <div class="flex flex-wrap justify-center gap-4 md:gap-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.6s">
            <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                <span class="text-white text-xs md:text-sm font-medium">IRS Compliant</span>
            </div>
            <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                <span class="text-white text-xs md:text-sm font-medium">256-bit Encrypted</span>
            </div>
            <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                <span class="text-white text-xs md:text-sm font-medium">100% Confidential</span>
            </div>
        </div>
    </div>
</section>
