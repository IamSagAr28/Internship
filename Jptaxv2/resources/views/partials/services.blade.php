<!-- Services Section -->
<section id="services" class="py-20 md:py-28 bg-white">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">What We Offer</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Our Core Services</h2>
        <p class="text-center text-slate-500 mb-14 max-w-xl mx-auto">Two pillars of financial expertise, delivered with precision and care.</p>

        <div class="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <!-- Tax Filing -->
            <div 
                x-data="{ animating: false }"
                x-intersect:enter="animating = true; setTimeout(() => animating = false, 3000)"
                @mouseenter="animating = true"
                @mouseleave="animating = false"
                :class="{ 'shadow-xl border-copper/20': animating }"
                class="group bg-white rounded-xl p-10 shadow-sm transition-all duration-700 border border-slate-100 opacity-0 animate-fade-in-up flex flex-col items-center text-center" 
                style="animation-delay: 0.15s"
            >
                <div class="w-24 h-24 rounded-xl bg-copper/5 flex items-center justify-center mb-6 overflow-hidden relative group-hover:bg-copper/10 transition-colors">
                    <!-- Signing SVG -->
                    <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 25C20 22.2386 22.2386 20 25 20H75C77.7614 20 80 22.2386 80 25V75C80 77.7614 77.7614 80 75 80H25C22.2386 80 20 77.7614 20 75V25Z" fill="#C2410C" fill-opacity="0.1" stroke="#C2410C" stroke-width="2"/>
                        <path d="M35 35H65M35 45H65M35 55H50" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
                        <path class="signature-line" :class="{ 'animating': animating }" d="M35 65C40 62 45 68 50 65C55 62 60 68 65 65" stroke="#C2410C" stroke-width="2" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100"/>
                        <g class="pen-action" :class="{ 'animating': animating }">
                            <path d="M70 30L60 40M70 30L75 25C76 24 78 24 79 25C80 26 80 28 79 29L74 34M70 30L74 34M74 34L45 63L40 70L47 65L74 34Z" fill="#1E293B" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
                        </g>
                    </svg>
                    
                    <style>
                        .signature-line.animating {
                            animation: drawLineScroll 1s ease-out forwards;
                            opacity: 1 !important;
                        }
                        .pen-action.animating {
                            animation: signActionScroll 1s ease-in-out infinite;
                        }
                        @keyframes drawLineScroll {
                            from { stroke-dashoffset: 100; opacity: 1; }
                            to { stroke-dashoffset: 0; opacity: 1; }
                        }
                        @keyframes signActionScroll {
                            0%, 100% { transform: translate(0, 0) rotate(0deg); }
                            25% { transform: translate(-5px, 2px) rotate(-5deg); }
                            50% { transform: translate(5px, -2px) rotate(5deg); }
                            75% { transform: translate(-2px, 5px) rotate(-2deg); }
                        }
                    </style>
                </div>
                <h3 class="font-serif text-2xl font-bold text-navy mb-2">Tax Filing Services</h3>
                <p class="text-copper font-medium text-sm mb-4">Across Indiana — individuals &amp; businesses</p>
                <p class="text-slate-500 text-sm md:text-base leading-relaxed">Expert preparation, strategic deductions, and full IRS compliance. We maximize your returns while keeping you fully compliant.</p>
            </div>

            <!-- Payroll -->
            <div 
                x-data="{ animating: false }"
                x-intersect:enter="animating = true; setTimeout(() => animating = false, 4000)"
                @mouseenter="animating = true"
                @mouseleave="animating = false"
                :class="{ 'shadow-xl border-copper/20': animating }"
                class="group bg-white rounded-xl p-10 shadow-sm transition-all duration-700 border border-slate-100 opacity-0 animate-fade-in-up flex flex-col items-center text-center" 
                style="animation-delay: 0.3s"
            >
                <div class="w-24 h-24 rounded-xl bg-copper/5 flex items-center justify-center mb-6 overflow-hidden relative group-hover:bg-copper/10 transition-colors">
                    <!-- Payroll SVG -->
                    <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 45C20 42.2386 22.2386 40 25 40H75C77.7614 40 80 42.2386 80 45V75C80 77.7614 77.7614 80 75 80H25C22.2386 80 20 77.7614 20 75V45Z" fill="#C2410C" fill-opacity="0.1" stroke="#C2410C" stroke-width="2"/>
                        <path d="M80 50H70C67.2386 50 65 52.2386 65 55V65C65 67.7614 67.2386 70 70 70H80" stroke="#C2410C" stroke-width="2"/>
                        <circle class="coin coin-1" :class="{ 'animating': animating }" cx="35" cy="20" r="6" fill="#C2410C" fill-opacity="0.4" stroke="#C2410C" stroke-width="1"/>
                        <circle class="coin coin-2" :class="{ 'animating': animating }" cx="50" cy="15" r="6" fill="#C2410C" fill-opacity="0.6" stroke="#C2410C" stroke-width="1"/>
                        <circle class="coin coin-3" :class="{ 'animating': animating }" cx="65" cy="20" r="6" fill="#C2410C" fill-opacity="0.8" stroke="#C2410C" stroke-width="1"/>
                    </svg>
                    
                    <style>
                        .coin { opacity: 0; transform: translateY(-20px); transition: all 0.3s ease; }
                        .coin.animating { opacity: 1; animation: dropCoinScroll 1.5s infinite; }
                        .coin-1.animating { animation-delay: 0s; }
                        .coin-2.animating { animation-delay: 0.3s; }
                        .coin-3.animating { animation-delay: 0.6s; }
                        @keyframes dropCoinScroll {
                            0% { transform: translateY(-20px); opacity: 0; }
                            30% { transform: translateY(0); opacity: 1; }
                            70% { transform: translateY(30px); opacity: 0; }
                            100% { transform: translateY(30px); opacity: 0; }
                        }
                    </style>
                </div>
                <h3 class="font-serif text-2xl font-bold text-navy mb-2">Payroll Services</h3>
                <p class="text-copper font-medium text-sm mb-4">Built for small businesses</p>
                <p class="text-slate-500 text-sm md:text-base leading-relaxed">Automated payroll processing, tax withholdings, W-2 &amp; 1099 generation. Scale seamlessly with accurate, on-time payroll.</p>
            </div>
        </div>
    </div>
</section>


