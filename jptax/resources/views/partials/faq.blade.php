<!-- FAQ Section -->
<section id="faq" class="py-20 md:py-28 bg-white">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Have Questions?</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-12">Frequently Asked Questions</h2>

        <div class="space-y-3 mx-auto" x-data="{ open: null }">
            @php
                $faqs = [
                    ['q' => 'How do remote tax and accounting services work?', 'a' => 'We use a secure, encrypted portal for all document exchanges. Once you sign your engagement letter, you\'ll receive a secure link to upload your W-2s, 1099s, and spreadsheets. Our team reviews everything, prepares the filing, and sends you a digital copy for e-signature before submission.'],
                    ['q' => 'Are my sensitive financial documents secure?', 'a' => 'Yes. We utilize 256-bit bank-level encryption for all document transfers and storage. Your information is strictly confidential and we never share it with third parties.'],
                    ['q' => 'Do you serve clients in all 50 states?', 'a' => 'Absolutely. Our firm is licensed and equipped to handle state-specific tax and payroll requirements across the entire United States.'],
                    ['q' => 'What is your typical turnaround time?', 'a' => 'For individual tax returns, we typically complete the filing within 3-5 business days after receiving all necessary documents. Business returns may take 7-10 business days.'],
                    ['q' => 'How is payroll priced?', 'a' => 'Payroll pricing depends on the frequency of your pay cycles and the number of employees. We offer transparent, flat-rate monthly pricing which includes all direct deposits and tax withholdings.'],
                ];
            @endphp
            @foreach($faqs as $i => $faq)
            <div class="border border-slate-200 rounded-xl overflow-hidden" x-data="{ open: false }">
                <button
                    @click="open = !open"
                    class="w-full flex items-center justify-between px-6 py-5 text-left font-serif text-lg font-semibold text-navy hover:text-copper transition-colors"
                    :aria-expanded="open"
                >
                    <span>{{ $faq['q'] }}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-200 shrink-0" :class="{'rotate-180': open}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div x-show="open" x-transition class="px-6 pb-5 text-slate-500 leading-relaxed text-base">
                    {{ $faq['a'] }}
                </div>
            </div>
            @endforeach
        </div>
    </div>
</section>
