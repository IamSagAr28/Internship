<!-- Header -->
<header
    x-data="{ scrolled: false, mobileOpen: false }"
    x-init="window.addEventListener('scroll', () => scrolled = window.scrollY > 40)"
    :class="scrolled ? 'bg-navy shadow-xl' : 'bg-navy/90 backdrop-blur-sm'"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
>
    <div class="container mx-auto flex items-center justify-between py-3 px-6 lg:px-8 max-w-7xl">
        <a href="{{ url('/') }}/" class="flex items-center gap-3">
            <img src="/logo.png" alt="JP Tax &amp; Accounting LLC" class="h-12 w-12 md:h-14 md:w-14 rounded-full object-contain" />
            <div class="flex flex-col">
                <span class="text-white font-semibold text-sm md:text-base tracking-wide">JP Tax &amp; Accounting</span>
                <span class="text-copper text-[10px] md:text-xs tracking-widest uppercase">Trust &amp; Authority</span>
            </div>
        </a>

        <div class="flex items-center gap-4 lg:gap-7">
            <nav class="hidden lg:flex items-center gap-7">
                <div x-data="{ open: false }" class="relative" @mouseenter="open = true" @mouseleave="open = false">
                    <button class="text-white/75 hover:text-copper transition-colors text-sm font-medium flex items-center gap-1 focus:outline-none">
                        Services
                        <svg class="w-4 h-4 transition-transform duration-200" :class="{'rotate-180': open}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                        </svg>
                    </button>
                    
                    <div x-show="open"
                         x-transition:enter="transition ease-out duration-200"
                         x-transition:enter-start="opacity-0 translate-y-1"
                         x-transition:enter-end="opacity-100 translate-y-0"
                         x-transition:leave="transition ease-in duration-150"
                         x-transition:leave-start="opacity-100 translate-y-0"
                         x-transition:leave-end="opacity-0 translate-y-1"
                         class="absolute left-0 mt-2 w-56 rounded-md shadow-xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden"
                         style="display: none;">
                        <div class="py-1">
                            <a href="{{ url('/') }}/#services" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-copper transition-colors">All Services</a>
                            @php
                                $individualTaxPages = \App\Models\LandingPage::where('parent_menu', 'individual-tax')
                                    ->where('status', 'published')
                                    ->orderBy('sort_order')
                                    ->get();
                                $onlinePayrollPages = \App\Models\LandingPage::where('parent_menu', 'online-payroll')
                                    ->where('status', 'published')
                                    ->orderBy('sort_order')
                                    ->get();
                            @endphp
                                <div class="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">Individual Tax</div>
                                <a href="{{ route('individual-tax-greenwood') }}" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-copper transition-colors">Greenwood</a>
                                @foreach($individualTaxPages as $page)
                                    <a href="/{{ $page->slug }}" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-copper transition-colors">{{ $page->title }}</a>
                                @endforeach
                                <div class="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">Online Payroll</div>
                                <a href="{{ route('online-payroll-greenwood') }}" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-copper transition-colors">Greenwood</a>
                                @foreach($onlinePayrollPages as $page)
                                    <a href="/{{ $page->slug }}" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-copper transition-colors">{{ $page->title }}</a>
                                @endforeach
                        </div>
                    </div>
                </div>
                <a href="{{ url('/') }}/#pricing" class="text-white/75 hover:text-copper transition-colors text-sm font-medium">Pricing</a>
                {{-- <a href="{{ route('engagement-letter') }}" class="text-white/75 hover:text-copper transition-colors text-sm font-medium">Engagement Letter</a> --}}
                @if(config('features.show_frontend_interactive_features'))
                    {{-- <a href="{{ url('/') }}/#book" class="text-white/75 hover:text-copper transition-colors text-sm font-medium">Book Consult</a> --}}
                    <a href="https://jp-tax-and-accounting-llc.securefilepro.com/portal/#/login?next=home" target="_blank" class="text-white/75 hover:text-copper transition-colors text-sm font-medium">Client Portal</a>
                    <a href="{{ url('/') }}/#contact" class="bg-copper hover:bg-copper/90 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors">Get Started</a>
                @else
                    <a href="{{ url('/') }}/#contact" class="text-white/75 hover:text-copper transition-colors text-sm font-medium">Contact</a>
                @endif
            </nav>

            <button
                class="lg:hidden text-white"
                @click="mobileOpen = !mobileOpen"
                aria-label="Toggle menu"
            >
                <svg x-show="!mobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                <svg x-show="mobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
        </div>
    </div>

    <nav
        x-show="mobileOpen"
        x-transition
        class="lg:hidden bg-navy border-t border-white/10 px-6 pb-6 pt-4 flex flex-col gap-4"
    >
        <div x-data="{ servicesOpen: false }" class="flex flex-col gap-2">
            <button @click="servicesOpen = !servicesOpen" class="flex items-center justify-between text-white/80 hover:text-copper text-sm font-medium focus:outline-none">
                <span>Services</span>
                <svg class="w-4 h-4 transition-transform duration-200" :class="{'rotate-180': servicesOpen}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            </button>
            <div x-show="servicesOpen" x-collapse class="flex flex-col gap-3 pl-4 border-l border-white/10 mt-2">
                <a href="{{ url('/') }}/#services" @click="mobileOpen=false" class="text-white/60 hover:text-copper text-sm transition-colors">All Services</a>
                <div class="text-white/40 text-xs uppercase tracking-wider mt-2">Individual Tax</div>
                <a href="{{ route('individual-tax-greenwood') }}" @click="mobileOpen=false" class="text-white/60 hover:text-copper text-sm transition-colors">Greenwood</a>
                @foreach($individualTaxPages as $page)
                    <a href="/{{ $page->slug }}" @click="mobileOpen=false" class="text-white/60 hover:text-copper text-sm transition-colors">{{ $page->title }}</a>
                @endforeach
                <div class="text-white/40 text-xs uppercase tracking-wider mt-2">Online Payroll</div>
                <a href="{{ route('online-payroll-greenwood') }}" @click="mobileOpen=false" class="text-white/60 hover:text-copper text-sm transition-colors">Greenwood</a>
                @foreach($onlinePayrollPages as $page)
                    <a href="/{{ $page->slug }}" @click="mobileOpen=false" class="text-white/60 hover:text-copper text-sm transition-colors">{{ $page->title }}</a>
                @endforeach
            </div>
        </div>
        <a href="{{ url('/') }}/#pricing" @click="mobileOpen=false" class="text-white/80 hover:text-copper text-sm font-medium">Pricing</a>
        {{-- <a href="{{ route('engagement-letter') }}" @click="mobileOpen=false" class="text-white/80 hover:text-copper text-sm font-medium">Engagement Letter</a> --}}
        @if(config('features.show_frontend_interactive_features'))
            {{-- <a href="{{ url('/') }}/#book" @click="mobileOpen=false" class="text-white/80 hover:text-copper text-sm font-medium">Book Consult</a> --}}
            <a href="https://jp-tax-and-accounting-llc.securefilepro.com/portal/#/login?next=home" target="_blank" @click="mobileOpen=false" class="text-white/80 hover:text-copper text-sm font-medium">Client Portal</a>
            <a href="{{ url('/') }}/#contact" @click="mobileOpen=false" class="bg-copper text-white px-5 py-2.5 rounded-md text-sm font-semibold text-center">Get Started</a>
        @else
            <a href="{{ url('/') }}/#contact" @click="mobileOpen=false" class="text-white/80 hover:text-copper text-sm font-medium">Contact</a>
        @endif
    </nav>
</header>
