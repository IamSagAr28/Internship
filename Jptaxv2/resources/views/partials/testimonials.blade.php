<!-- Testimonials -->
<section id="reviews" class="py-20 md:py-28 bg-white">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Client Success</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">Don't Just Take Our Word For It</h2>

        <div class="grid md:grid-cols-3 gap-8 mx-auto">
            @php
                $testimonials = [
                    ['name' => 'Sarah Jenkins', 'role' => 'Small Business Owner', 'text' => 'JP Tax completely streamlined our payroll and tax preparation. Being entirely remote made the whole process faster, and the portal is incredibly easy to use. I finally have peace of mind.', 'stars' => 5],
                    ['name' => 'David Chen', 'role' => 'Freelance Designer', 'text' => 'I used to dread tax season, but JP Tax changed that. Their direct communication and clear straightforward pricing are exactly what I needed. Highly recommend to freelancers!', 'stars' => 5],
                    ['name' => 'Amanda & Robert Gomez', 'role' => 'Individual Tax Clients', 'text' => 'Fast, secure, and professional. The e-signature process for our engagement letter and the tax return was seamless. We got our return maximized and filed within a week.', 'stars' => 5],
                ];
            @endphp
            @foreach($testimonials as $t)
            <div class="bg-slate-50 border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div class="flex gap-1 mb-4">
                    @for($i = 0; $i < $t['stars']; $i++)
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                    @endfor
                </div>
                <p class="text-slate-700 italic mb-6 leading-relaxed">"{{ $t['text'] }}"</p>
                <div>
                    <h4 class="font-bold text-navy">{{ $t['name'] }}</h4>
                    <span class="text-sm text-slate-500">{{ $t['role'] }}</span>
                </div>
            </div>
            @endforeach
        </div>
    </div>
</section>
