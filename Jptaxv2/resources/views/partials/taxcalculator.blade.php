<!-- Tax Calculator — Alpine.js interactive -->
<section class="py-20 bg-white border-t border-slate-100">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div class="mx-auto flex flex-col md:flex-row gap-10 items-center">
            @if(config('features.show_frontend_interactive_features'))
                <div class="flex-1"
                     x-data="{
                        income: 75000,
                        status: 'single',
                        get estimatedTax() {
                            let tax = 0;
                            let eff = this.income;
                            const std = this.status === 'single' ? 14600 : 29200;
                            eff -= std;
                            if (eff <= 0) return 0;
                            if (this.status === 'single') {
                                if (eff <= 11600) tax = eff * 0.1;
                                else if (eff <= 47150) tax = 1160 + (eff - 11600) * 0.12;
                                else if (eff <= 100525) tax = 5426 + (eff - 47150) * 0.22;
                                else tax = 17168 + (eff - 100525) * 0.24;
                            } else {
                                if (eff <= 23200) tax = eff * 0.1;
                                else if (eff <= 94300) tax = 2320 + (eff - 23200) * 0.12;
                                else tax = 10852 + (eff - 94300) * 0.22;
                            }
                            return Math.max(0, tax);
                        }
                     }"
                >
                    <div class="flex-1">
                        <div class="inline-flex items-center justify-center p-3 bg-copper/20 rounded-xl mb-4 text-copper">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        </div>
                        <h2 class="font-serif text-3xl font-bold text-navy mb-4">Quick Tax Estimator</h2>
                        <p class="text-slate-500 leading-relaxed mb-6">Curious about your effective tax liability? Use our quick estimator tool below. Strategic deductions and credits can significantly lower this number — that's what JP Tax is here for!</p>
                    </div>

                    <div class="flex-1 bg-white p-8 rounded-2xl shadow border border-slate-100 w-full">
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-slate-700 mb-2">Estimated Annual Income</label>
                            <div class="flex items-center text-2xl font-bold text-slate-800 mb-2">
                                $<input type="number" x-model.number="income" class="ml-1 focus:outline-none w-full bg-slate-50 px-2 py-1 rounded" />
                            </div>
                            <input type="range" min="10000" max="300000" step="1000" x-model.number="income" class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-copper" />
                        </div>

                        <div class="mb-8">
                            <label class="block text-sm font-medium text-slate-700 mb-2">Filing Status</label>
                            <div class="flex gap-4">
                                <label class="flex items-center text-slate-700 cursor-pointer">
                                    <input type="radio" name="status" value="single" x-model="status" class="mr-2 text-copper" /> Single
                                </label>
                                <label class="flex items-center text-slate-700 cursor-pointer">
                                    <input type="radio" name="status" value="married" x-model="status" class="mr-2 text-copper" /> Married Jointly
                                </label>
                            </div>
                        </div>

                        <div class="bg-navy rounded-xl p-6 text-center">
                            <p class="text-white/70 text-sm mb-1 uppercase tracking-wider font-semibold">Estimated Federal Tax</p>
                            <p class="text-4xl font-bold text-copper" x-text="'$' + estimatedTax.toLocaleString('en-US', {maximumFractionDigits: 0})"></p>
                        </div>
                    </div>
                </div>
            @else
                <div class="flex-1 text-center md:text-left">
                    <div class="inline-flex items-center justify-center p-3 bg-slate-100 rounded-xl mb-4 text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </div>
                    <h2 class="font-serif text-3xl font-bold text-navy mb-4">Tax Estimation Tools</h2>
                    <p class="text-slate-500 leading-relaxed mb-6">Our interactive planning tools are currently being updated to reflect the latest tax law changes. These features will be available soon as part of our secure client portal.</p>
                    <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
                        <p class="text-slate-600 font-medium italic">“Tax estimation and planning tools will be available soon.”</p>
                    </div>
                </div>
                <div class="flex-1 hidden md:block opacity-20 grayscale pointer-events-none select-none">
                    <div class="bg-white p-8 rounded-2xl shadow border border-slate-100 w-full">
                        <div class="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                        <div class="h-8 bg-slate-100 rounded mb-6"></div>
                        <div class="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
                        <div class="h-8 bg-slate-100 rounded mb-8"></div>
                        <div class="h-24 bg-navy/10 rounded-xl"></div>
                    </div>
                </div>
            @endif
        </div>
    </div>
</section>
