@extends('layouts.app')

@section('canonical', 'https://www.jptaxaccountings.com/indiana/individual-tax-services-in-greenwood')
@section('title', 'Individual Tax Return Services in Greenwood, Indiana')
@section('meta_description', 'Individual Tax Return Preparation in Greenwood offering fast, secure, and accurate tax filing services for individuals across Indiana.')
@section('meta_keywords', 'US individual tax return in Greenwood, individual filing in Greenwood, Individual Tax Preparers Near Me in Greenwood, Individual Tax Preparation Near Me in Greenwood')

@section('content')
    @include('partials.header')

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="/individual-tax-hero.png" alt="Individual Tax Return Services in Greenwood, Indiana" class="w-full h-full object-cover transform scale-105" width="1920" height="1080" />
            <div class="absolute inset-0 bg-gradient-to-r from-navy/95 to-navy/75"></div>
        </div>

        <div class="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-7xl pt-28 pb-16">
            <div class="inline-block bg-copper/20 border border-copper/30 rounded-full px-4 py-1.5 mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 0.05s">
                <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase">Trusted Individual Tax Filing & Preparation for Clients</span>
            </div>

            <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.15s">
                Individual Tax Return Services in Greenwood, Indiana
                <br class="hidden sm:block" />
                <span class="text-emerald-400">Across Indiana</span>
            </h1>

            <p class="text-white/80 text-base sm:text-lg md:text-xl max-w-4xl mx-auto mb-10 opacity-0 animate-fade-in-up leading-relaxed" style="animation-delay: 0.3s">
                Professional individual tax preparation in Greenwood, Indiana with fast, secure, and accurate tax filing. Our trusted tax preparers in Greenwood help individuals maximize refunds while ensuring complete IRS compliance across Indiana.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 opacity-0 animate-fade-in-up" style="animation-delay: 0.45s">
                <a href="#contact" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-emerald-500/20">Get Started Today</a>
                <a href="#book" class="border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">Request Your Free Consultation</a>
            </div>

            <!-- Features Badges Grid -->
            <div class="flex flex-wrap justify-center gap-4 md:gap-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.6s">
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">IRS Compliant</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Secure Document Upload Portal</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Experienced Tax Professionals</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Fast Turnaround Times</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Fully Remote Nationwide Service</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Serving Clients Across Indiana</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Professional Section -->
    <section class="py-20 md:py-28 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <div class="mb-12">
                <p class="text-copper text-sm font-semibold tracking-wider uppercase mb-3">Greenwood, Indiana</p>
                <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
                    Modern Individual Tax Services Designed
                    <br class="hidden md:block" />
                    for Maximum Refunds
                </h2>
            </div>
            <div class="grid lg:grid-cols-2 gap-12 items-start">
                <div class="flex flex-col justify-center">
                    <img src="/tax_professional.png" alt="Tax Professional at work" class="w-full h-auto rounded-xl shadow-lg mb-8 object-cover max-h-64 object-center" />
                    <p class="text-slate-600 mb-6 leading-relaxed text-lg">
                        Tax filing shouldn't be complicated. At individual tax return Services, we provide secure and accurate individual tax preparation near me services designed to make your US individual tax return in greenwood and individual filing simple and stress-free.
                    </p>
                    <p class="text-slate-600 leading-relaxed text-lg">
                        If you're searching for trusted individual tax preparers near me in Greenwood, Indiana, our experienced team delivers personalized support, maximum deductions, and complete IRS compliance for taxpayers across Indiana.
                    </p>
                </div>
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-12 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full blur-xl group-hover:bg-copper/10 transition-colors duration-500"></div>
                    <h3 class="font-serif text-2xl font-bold text-navy mb-6">Our commitment is simple:</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Accurate tax preparation</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Maximum deductions and credits</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Fast turnaround times</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Personalized support</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Secure online filing</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Complete IRS compliance</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Our Tax Services Section -->
    <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Tailored Solutions</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Individual Tax Services Designed Around You</h2>
            <p class="text-center text-slate-500 mb-16 max-w-xl mx-auto">Expert guidance for your personal tax preparation needs.</p>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Individual Preparers -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Individual Tax Preparers Near Me</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Our experienced individual tax preparers near me in Greenwood help taxpayers file accurately while maximizing eligible deductions and credits.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We assist with:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• 1099, Investment & Retirement Income</li>
                            <li>• Child & Education Tax Credits</li>
                            <li>• Itemized Deductions & Healthcare Forms</li>
                            <li>• State Returns</li>
                        </ul>
                    </div>
                </div>

                <!-- US Individual Returns -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">US Individual Tax Return Services</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Every US individual tax return in greenwood deserves attention to detail. Whether your return is simple or complex, our team is ready to help.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Our services include:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Federal & State Tax Returns</li>
                            <li>• Multi-State Returns</li>
                            <li>• Prior-Year & Amended Returns</li>
                            <li>• IRS Notice Assistance</li>
                        </ul>
                    </div>
                </div>

                <!-- Self Employed -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Preparation for Self-Employed</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Freelancers, consultants, contractors, and gig workers often face unique filing challenges with individual tax preparation near me in Greenwood.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We help professionals:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Track deductions</li>
                            <li>• Reduce tax liability</li>
                            <li>• Stay compliant</li>
                            <li>• Avoid penalties</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Detail Section (Filing Services) -->
    <section class="py-20 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <div class="p-8 lg:p-10 bg-slate-100 rounded-2xl shadow-sm border border-slate-200">
                <h3 class="font-serif text-2xl lg:text-3xl font-bold text-navy mb-4 text-center">Individual Filing in Greenwood Services</h3>
                <p class="text-slate-600 mb-8 text-sm lg:text-base leading-relaxed text-center max-w-3xl mx-auto">
                    Our secure online process makes individual filing in greenwood easier than ever. Everything can be completed remotely from anywhere in the United States.
                </p>
                <div class="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-semibold text-slate-700">
                    <span class="flex items-center gap-2"><span class="text-copper">1.</span> Secure document upload</span>
                    <span class="flex items-center gap-2"><span class="text-copper">2.</span> Professional preparation</span>
                    <span class="flex items-center gap-2"><span class="text-copper">3.</span> Detailed review</span>
                    <span class="flex items-center gap-2"><span class="text-copper">4.</span> Electronic filing</span>
                    <span class="flex items-center gap-2"><span class="text-copper">5.</span> Filing confirmation</span>
                    <span class="flex items-center gap-2"><span class="text-copper">6.</span> Ongoing support</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Why Work With Us</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">
                Why Clients Across Indiana Trust Us
            </h2>

            <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                <!-- Item 1 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">1</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Accuracy You Can Count On</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Every US individual tax return is carefully reviewed for accuracy and compliance.</p>
                </div>
                <!-- Item 2 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Secure and Confidential</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Your information is protected through secure technology and encrypted document storage.</p>
                </div>
                <!-- Item 3 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Experienced Professionals</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our team stays current with changing tax laws and filing requirements.</p>
                </div>
                <!-- Item 4 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Personalized Support</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">No two taxpayers are the same. We provide solutions tailored to your financial situation.</p>
                </div>
                <!-- Item 5 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Nationwide Service</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We proudly provide individual filing in greenwood and individual tax preparation near me in Greenwood services for clients across Indiana.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 5 Step Process Section -->
    <section class="py-20 md:py-28 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Simple &amp; Efficient</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">Our Simple 5-Step Process</h2>

            <div class="relative grid md:grid-cols-5 gap-8 md:gap-4">
                <!-- Line background for medium up -->
                <div class="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 -z-10"></div>

                <!-- Step 1 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">1</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Schedule Your Consultation</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Discuss your US individual tax return and filing needs.</p>
                </div>

                <!-- Step 2 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Upload Your Documents</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Submit your tax documents through our secure portal.</p>
                </div>

                <!-- Step 3 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Professional Preparation</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our experts prepare your return with accuracy and attention to detail.</p>
                </div>

                <!-- Step 4 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Review and Approval</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Review your completed return before filing.</p>
                </div>

                <!-- Step 5 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Electronic Filing</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We securely submit your return through our professional individual filing in greenwood platform.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-20 bg-slate-50 border-t border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Client Success</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl font-bold text-navy mb-14">Client Testimonials</h2>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Testimonial 1 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "My individual filing in Greenwood process was easier than ever. Everything was handled online, communication was excellent, and my US individual tax return in greenwood was completed faster than expected."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">Sarah Jenkins</h4>
                        <p class="text-copper text-xs font-medium">Individual Tax Client</p>
                    </div>
                </div>

                <!-- Testimonial 2 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "I searched for experienced individual tax preparers near me in Greenwood and found individual tax return in greenwood Services. Their individual tax preparation near me process was professional, secure, and incredibly easy."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">David Chen</h4>
                        <p class="text-copper text-xs font-medium">Freelance Designer</p>
                    </div>
                </div>

                <!-- Testimonial 3 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "Fast, secure, and professional service from beginning to end. My US individual tax return in greenwood and individual filing in Greenwood was completed quickly, and the entire experience was seamless."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">Amanda &amp; Robert Gomez</h4>
                        <p class="text-copper text-xs font-medium">Individual Tax Clients</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 md:py-28 bg-white border-t border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-4xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Got Questions?</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl font-bold text-navy mb-14">Frequently Asked Questions</h2>

            <div class="space-y-4" x-data="{ active: null }">
                <!-- FAQ 1 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 1 ? null : 1" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>What documents do I need for my US individual tax return?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 1 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 1" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Most clients need W-2 forms, 1099 forms, prior-year returns, identification documents, and deduction records.
                    </div>
                </div>

                <!-- FAQ 2 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 2 ? null : 2" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>How much does individual tax preparation near me in greenwood cost?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 2 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 2" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Pricing depends on the complexity of your return. We provide transparent pricing with no hidden fees.
                    </div>
                </div>

                <!-- FAQ 3 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 3 ? null : 3" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Can I complete my individual filing in greenwood online?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 3 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 3" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our secure online platform allows clients to complete their entire filing process remotely.
                    </div>
                </div>

                <!-- FAQ 4 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 4 ? null : 4" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>How long does a US individual tax return in greenwood take?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 4 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 4" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Most returns are completed within a few business days after receiving all required documentation.
                    </div>
                </div>

                <!-- FAQ 5 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 5 ? null : 5" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Are my documents secure?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 5 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 5" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Absolutely. We use secure document storage and encrypted systems to protect your information.
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Bottom Promo Banner -->
    <section class="py-20 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-4xl text-center">
            <p class="text-copper text-sm font-semibold tracking-wider uppercase mb-3">Get Started Today</p>
            <h2 class="font-serif text-3xl md:text-4xl font-bold text-navy mb-6">Ready to Simplify Tax Season?</h2>
            <p class="text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed text-sm md:text-base">
                Our professional individual tax preparation near me in Greenwood, secure individual filing, trusted individual tax preparers near me, and expert US individual tax return services are designed to save you time and give you peace of mind.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <span class="text-navy font-semibold text-sm">✓ Schedule Your Free Consultation Today</span>
                <span class="text-navy font-semibold text-sm">✓ Upload Your Documents Securely</span>
                <span class="text-navy font-semibold text-sm">✓ File With Confidence</span>
            </div>
            <div class="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-md mx-auto">
                <h4 class="font-serif text-lg font-bold text-navy mb-1">Greenwood Tax &amp; Accounting Services</h4>
                <p class="text-slate-500 text-xs">Serving Greenwood, Indiana and clients across Indiana with trusted individual tax solutions.</p>
            </div>
        </div>
    </section>

    <!-- Book & Contact elements from other templates to make it fully functional -->
    {{-- @include('partials.appointment') --}}
    @include('partials.contact')

    @include('partials.footer')
@endsection
