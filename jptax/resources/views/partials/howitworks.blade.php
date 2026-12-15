<!-- How It Works -->
<section id="how-it-works" class="py-20 md:py-28 bg-white overflow-hidden" 
         x-data="{ 
             activeStep: 1,
             init() {
                 setInterval(() => {
                     this.activeStep = this.activeStep < 3 ? this.activeStep + 1 : 1;
                 }, 4000);
             }
         }">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Simple Process</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">How It Works</h2>
        <p class="text-center text-slate-500 mb-20 max-w-lg mx-auto">Three simple steps to financial peace of mind. Our streamlined digital workflow saves you time and stress.</p>

        <div class="relative flex flex-col md:flex-row gap-12 md:gap-4 items-start justify-between">
            
            <!-- Animated Connectors (Hidden on Mobile) -->
            <div class="hidden md:block absolute top-10 left-[15%] w-[25%] pointer-events-none">
                <svg width="100%" height="20" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path class="flow-line" d="M0 10H100" stroke="#C2410C" stroke-width="2" stroke-dasharray="8 8" stroke-opacity="0.3"/>
                </svg>
            </div>
            <div class="hidden md:block absolute top-10 right-[15%] w-[25%] pointer-events-none">
                <svg width="100%" height="20" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path class="flow-line" d="M0 10H100" stroke="#C2410C" stroke-width="2" stroke-dasharray="8 8" stroke-opacity="0.3"/>
                </svg>
            </div>

            <!-- Step 1 -->
            <div class="flex-1 w-full text-center group cursor-pointer" @mouseenter="activeStep = 1">
                <div class="relative mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-10 transition-all duration-500"
                     :class="activeStep === 1 ? 'bg-navy ring-8 ring-copper/10 scale-110 shadow-xl' : 'bg-slate-100 group-hover:bg-navy/10'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 transition-colors duration-500" :class="activeStep === 1 ? 'text-copper' : 'text-slate-400 group-hover:text-copper'" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                    </svg>
                    <span class="absolute -top-1 -right-1 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-500"
                          :class="activeStep === 1 ? 'bg-copper' : 'bg-slate-300 group-hover:bg-copper'">01</span>
                    
                    <!-- Time Badge -->
                    <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white border border-copper/10 shadow-lg px-3 py-1.5 rounded-full text-[9px] font-bold text-copper tracking-wider transition-all duration-500 z-20"
                         :class="activeStep === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'">
                        AVG. 2-MINUTE UPLOAD
                    </div>
                </div>
                
                <h3 class="font-serif text-xl font-bold text-navy mb-3 mt-8 transition-colors" :class="activeStep === 1 ? 'text-navy' : 'text-slate-400'">Upload Documents</h3>
                <p class="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto mb-4">Securely send your data through our encrypted portal or mobile app.</p>
                
                <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded text-[10px] font-semibold text-slate-400 group-hover:text-navy transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    256-BIT SSL ENCRYPTION
                </div>
            </div>

            <!-- Step 2 -->
            <div class="flex-1 w-full text-center group cursor-pointer" @mouseenter="activeStep = 2">
                <div class="relative mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-10 transition-all duration-500"
                     :class="activeStep === 2 ? 'bg-navy ring-8 ring-copper/10 scale-110 shadow-xl' : 'bg-slate-100 group-hover:bg-navy/10'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 transition-colors duration-500" :class="activeStep === 2 ? 'text-copper' : 'text-slate-400 group-hover:text-copper'" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    <span class="absolute -top-1 -right-1 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-500"
                          :class="activeStep === 2 ? 'bg-copper' : 'bg-slate-300 group-hover:bg-copper'">02</span>

                    <!-- Time Badge -->
                    <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white border border-copper/10 shadow-lg px-3 py-1.5 rounded-full text-[9px] font-bold text-copper tracking-wider transition-all duration-500 z-20"
                         :class="activeStep === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'">
                        24-HOUR TURNAROUND
                    </div>
                </div>
                
                <h3 class="font-serif text-xl font-bold text-navy mb-3 mt-8 transition-colors" :class="activeStep === 2 ? 'text-navy' : 'text-slate-400'">Expert Review</h3>
                <p class="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto mb-4">Our licensed specialists optimize your filings with absolute precision.</p>
                
                <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded text-[10px] font-semibold text-slate-400 group-hover:text-navy transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    TAX PROFESSIONAL REVIEWED GUARANTEE
                </div>
            </div>

            <!-- Step 3 -->
            <div class="flex-1 w-full text-center group cursor-pointer" @mouseenter="activeStep = 3">
                <div class="relative mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-10 transition-all duration-500"
                     :class="activeStep === 3 ? 'bg-navy ring-8 ring-copper/10 scale-110 shadow-xl' : 'bg-slate-100 group-hover:bg-navy/10'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 transition-colors duration-500" :class="activeStep === 3 ? 'text-copper' : 'text-slate-400 group-hover:text-copper'" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span class="absolute -top-1 -right-1 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-500"
                          :class="activeStep === 3 ? 'bg-copper' : 'bg-slate-300 group-hover:bg-copper'">03</span>

                    <!-- Time Badge -->
                    <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white border border-copper/10 shadow-lg px-3 py-1.5 rounded-full text-[9px] font-bold text-copper tracking-wider transition-all duration-500 z-20"
                         :class="activeStep === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'">
                        INSTANT E-FILE
                    </div>
                </div>
                
                <h3 class="font-serif text-xl font-bold text-navy mb-3 mt-8 transition-colors" :class="activeStep === 3 ? 'text-navy' : 'text-slate-400'">Approve &amp; File</h3>
                <p class="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto mb-4">Review your return, sign digitally, and we handle the official transmission.</p>
                
                <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded text-[10px] font-semibold text-slate-400 group-hover:text-navy transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    E-FILE CONFIRMED
                </div>
            </div>

        </div>
    </div>

    <style>
        .flow-line {
            animation: flowDash 2s linear infinite;
        }
        @keyframes flowDash {
            from { stroke-dashoffset: 16; }
            to { stroke-dashoffset: 0; }
        }
    </style>
</section>

