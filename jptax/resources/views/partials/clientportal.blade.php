<!-- Client Portal -->
<section id="portal" class="py-20 md:py-28 bg-navy text-white relative overflow-hidden">
    <div class="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-copper/10 blur-3xl"></div>
    <div class="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-copper/10 blur-3xl"></div>

    <div class="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-12 mx-auto">
            @if(config('features.show_frontend_interactive_features'))
                <div class="flex-1 w-full text-center lg:text-left">
                    <div class="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mb-6 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                        <span class="opacity-90">256-bit Encrypted Portal</span>
                    </div>
                    <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">Secure Client Portal &amp; Document Vault</h2>
                    <p class="text-white/80 text-lg mb-8 max-w-xl mx-auto lg:mx-0">Remote accounting requires absolute security. Our client portal ensures your sensitive documents, W-2s, and tax returns belong to you and are perfectly protected.</p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="{{ route('login') }}" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-center">Client Login</a>
                        <a href="#" class="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
                            Secure Upload
                        </a>
                    </div>
                </div>

                <div class="flex-1 w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl relative text-slate-800">
                    <div class="absolute -top-6 -left-6 bg-copper text-white p-4 rounded-xl shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                    </div>
                    <div class="text-center mb-6">
                        <h3 class="font-bold text-xl mb-1 text-navy">Access Your Vault</h3>
                        <p class="text-slate-500 text-sm">Login to view returns &amp; upload files</p>
                    </div>
                    <form class="space-y-4" action="{{ route('login') }}" method="POST">
                        @csrf
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input type="email" name="email" placeholder="client@example.com" class="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-copper focus:border-copper outline-none" required />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <input type="password" name="password" placeholder="••••••••" class="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-copper focus:border-copper outline-none" required />
                        </div>
                        <div class="flex items-center justify-between mt-2">
                            <label class="flex items-center text-sm text-slate-600">
                                <input type="checkbox" name="remember" class="mr-2 rounded text-copper" /> Remember me
                            </label>
                            <a href="#" class="text-sm text-copper hover:underline">Forgot password?</a>
                        </div>
                        <button type="submit" class="w-full bg-navy text-white rounded-md py-3 font-medium hover:bg-navy/90 transition-colors mt-2 shadow-md">Sign In</button>
                    </form>
                </div>
            @else
                <div class="flex-1 w-full text-center lg:text-left">
                    <div class="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mb-6 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                        <span class="opacity-90">Secure Document Infrastructure</span>
                    </div>
                    <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">Professional Portal Experience</h2>
                    <p class="text-white/80 text-lg mb-8 max-w-xl mx-auto lg:mx-0">We are currently migrating our client experience to a new, even more secure environment to ensure your financial data remains protected at the highest industry standards.</p>
                    <div class="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm">
                         <h3 class="font-serif text-2xl font-bold text-copper mb-3">Service Update</h3>
                         <p class="text-white/70 italic text-lg">“Secure client portal and document submission features will be available soon.”</p>
                    </div>
                </div>

                <div class="flex-1 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xs rounded-2xl p-10 flex flex-col items-center justify-center text-center opacity-50 grayscale select-none pointer-events-none">
                    <div class="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    </div>
                    <div class="space-y-4 w-full">
                        <div class="h-4 bg-white/10 rounded w-3/4 mx-auto"></div>
                        <div class="h-10 bg-white/5 rounded w-full"></div>
                        <div class="h-10 bg-white/5 rounded w-full"></div>
                        <div class="h-12 bg-white/10 rounded w-full mt-4"></div>
                    </div>
                </div>
            @endif
        </div>
    </div>
</section>
