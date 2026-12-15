<!-- Contact Section -->
<section id="contact" class="py-20 md:py-28 bg-slate-100">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Get In Touch</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Schedule a Consultation</h2>
        <p class="text-center text-slate-500 mb-14 max-w-lg mx-auto">Ready to get started? Reach out and we'll connect you with an expert.</p>

        <div class="mx-auto grid md:grid-cols-5 gap-10">
            <!-- Info -->
            <div class="md:col-span-2 flex flex-col gap-8 justify-center">
                <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-lg bg-copper/10 flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                    <div>
                        <h4 class="font-semibold text-navy text-sm mb-1">Location</h4>
                        <p class="text-slate-500 text-sm">Serving all 50 U.S. states remotely</p>
                    </div>
                </div>
                <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-lg bg-copper/10 flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </div>
                    <div>
                        <h4 class="font-semibold text-navy text-sm mb-1">Email</h4>
                        <p class="text-slate-500 text-sm">info@jptaxaccountings.com</p>
                    </div>
                </div>
                <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-lg bg-copper/10 flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    </div>
                    <div>
                        <h4 class="font-semibold text-navy text-sm mb-1">Phone</h4>
                        <p class="text-slate-500 text-sm">(317) 779-7406</p>
                    </div>
                </div>
            </div>

            <!-- Form -->
            <div class="md:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-8">
                @if(config('features.allow_guest_submissions'))
                    @if(session('success'))
                        <div class="text-center py-12">
                            <div class="w-16 h-16 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                            </div>
                            <h3 class="font-serif text-2xl font-bold text-navy mb-2">Thank You!</h3>
                            <p class="text-slate-500 text-sm">{{ session('success') }}</p>
                            <button onclick="window.location.reload()" class="mt-6 text-copper text-sm font-semibold hover:underline">Send another message</button>
                        </div>
                    @else
                        <form action="{{ route('contact.store') }}" method="POST" class="space-y-5">
                            @csrf
                            <div class="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label class="block text-sm font-medium text-navy mb-1.5">Full Name</label>
                                    <input required type="text" name="name" maxlength="100" placeholder="John Doe" class="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-copper/50" />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-navy mb-1.5">Email Address</label>
                                    <input required type="email" name="email" maxlength="255" placeholder="john@example.com" class="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-copper/50" />
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-navy mb-1.5">Phone Number</label>
                                <input type="tel" name="phone" maxlength="20" placeholder="(555) 123-4567" class="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-copper/50" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-navy mb-1.5">Message</label>
                                <textarea required name="message" maxlength="1000" rows="4" placeholder="Tell us how we can help…" class="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-copper/50 resize-none"></textarea>
                            </div>
                            <button type="submit" class="w-full bg-copper hover:bg-copper/90 text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm shadow-lg shadow-copper/20">
                                Schedule a Consultation
                            </button>
                        </form>
                    @endif
                @else
                    <div class="text-center py-12">
                        <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" class="text-slate-400 h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                        </div>
                        <h3 class="font-serif text-2xl font-bold text-navy mb-2">Service Update</h3>
                        <p class="text-slate-500 text-sm mb-6 max-w-sm mx-auto">Secure client portal and document submission features will be available soon. For immediate inquiries, please reach out to us using the contact information provided.</p>
                        <div class="space-y-3">
                            <p class="text-sm font-semibold text-navy">Direct Email</p>
                            <a href="mailto:info@jptaxaccountings.com" class="text-copper hover:underline text-sm font-medium">info@jptaxaccountings.com</a>
                        </div>
                    </div>
                @endif
            </div>
        </div>
    </div>
</section>
