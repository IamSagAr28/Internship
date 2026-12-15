<!-- Footer -->
<footer class="bg-navy py-16 text-white/80">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <!-- Brand -->
            <div class="flex flex-col gap-4">
                <a href="{{ url('/') }}/" class="flex items-center gap-3">
                    <img src="/logo.png" alt="JP Tax &amp; Accounting" class="h-12 w-12 rounded-full object-contain" />
                    <div>
                        <p class="text-white font-semibold text-sm">JP Tax &amp; Accounting LLC</p>
                        <p class="text-copper text-xs tracking-wider">Trust &amp; Authority — Est. 2026</p>
                    </div>
                </a>
                <p class="text-white/60 text-xs leading-relaxed max-w-xs mt-2">
                    Expert, fully remote tax preparation and payroll services for individuals and businesses in Indiana.
                </p>
                <div class="text-xs text-white/50 space-y-1.5 mt-2">
                    <p>Phone: <a href="tel:3177797406" class="hover:text-copper transition-colors">(317) 779-7406</a></p>
                    <p>Email: <a href="mailto:info@jptaxaccountings.com" class="hover:text-copper transition-colors">info@jptaxaccountings.com</a></p>
                </div>
            </div>

            <!-- Quick Links -->
            <div class="flex flex-col gap-4">
                <h4 class="text-copper text-xs font-bold tracking-widest uppercase">Quick Links</h4>
                <div class="flex flex-col gap-2.5 text-sm">
                    <a href="{{ url('/') }}/#services" class="hover:text-copper transition-colors">Services</a>
                    <a href="{{ url('/') }}/#how-it-works" class="hover:text-copper transition-colors">How It Works</a>
                    {{-- <a href="{{ route('engagement-letter') }}" class="hover:text-copper transition-colors">Engagement Letter</a> --}}
                    <a href="{{ url('/') }}/#about" class="hover:text-copper transition-colors">About</a>
                    <a href="{{ url('/') }}/#contact" class="hover:text-copper transition-colors">Contact</a>
                </div>
            </div>

            <!-- Locations -->
            <div class="flex flex-col gap-4">
                <h4 class="text-copper text-xs font-bold tracking-widest uppercase">Locations</h4>
                <div class="flex flex-col gap-2.5 text-sm">
                    @php
                        $locationPages = \App\Models\LandingPage::where('parent_menu', 'locations')
                            ->where('status', 'published')
                            ->orderBy('sort_order')
                            ->get();
                    @endphp
                    <a href="{{ route('greenwood') }}" class="text-white hover:text-copper transition-colors flex items-center gap-2 font-medium">
                        <span class="w-1.5 h-1.5 rounded-full bg-copper"></span>
                        Greenwood
                    </a>
                    @foreach($locationPages as $page)
                        <a href="/{{ $page->slug }}" class="text-white hover:text-copper transition-colors flex items-center gap-2 font-medium">
                            <span class="w-1.5 h-1.5 rounded-full bg-copper"></span>
                            {{ $page->title }}
                        </a>
                    @endforeach
                </div>
            </div>
        </div>
        <div class="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-white/30 text-xs">© 2026 JP Tax &amp; Accounting LLC. All rights reserved.</p>
            <div class="flex gap-6 text-xs text-white/40">
                <a href="{{ route('disclaimer') }}" class="hover:text-copper transition-colors">Disclaimer</a>
                <a href="{{ route('privacy') }}" class="hover:text-copper transition-colors">Privacy Policy</a>
                <a href="{{ route('terms') }}" class="hover:text-copper transition-colors">Terms of Service</a>
            </div>
        </div>
        <div class="mt-6 pt-4 border-t border-white/5 text-center">
            <p class="text-white/30 text-xs">Designed and Developed by LI-MAT SOFT SOLUTIONS PVT LTD</p>
        </div>
    </div>
</footer>
