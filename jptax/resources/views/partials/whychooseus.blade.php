<!-- Why Choose Us -->
<section id="why-us" class="py-20 md:py-28 bg-navy">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">The JP Advantage</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Why Choose Us</h2>
        <p class="text-center text-white/60 mb-16 max-w-lg mx-auto">Built on trust, powered by expertise, and designed for your peace of mind.</p>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-auto">
            @php
                $reasons = [
                    ['icon' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2"/>', 'title' => '100% Remote Convenience', 'desc' => 'Work with us from anywhere. No office visits needed — everything is handled securely online.'],
                    ['icon' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>', 'title' => 'Secure & Confidential', 'desc' => 'Bank-level 256-bit encryption protects your data. We treat confidentiality as non-negotiable.'],
                    ['icon' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>', 'title' => 'Fast Turnaround', 'desc' => 'Efficient processes and dedicated attention mean your filings are completed quickly and accurately.'],
                    ['icon' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>', 'title' => 'Nationwide Service', 'desc' => 'Licensed and compliant across all 50 U.S. states. One firm, complete national coverage.'],
                ];
            @endphp
            @foreach($reasons as $i => $r)
            <div class="text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors opacity-0 animate-fade-in-up" style="animation-delay: {{ 0.12 * ($i+1) }}s">
                <div class="mx-auto w-14 h-14 rounded-xl bg-copper/15 flex items-center justify-center mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">{!! $r['icon'] !!}</svg>
                </div>
                <h3 class="font-serif text-lg font-bold text-white mb-2">{{ $r['title'] }}</h3>
                <p class="text-white/60 text-sm leading-relaxed">{{ $r['desc'] }}</p>
            </div>
            @endforeach
        </div>
    </div>
</section>
