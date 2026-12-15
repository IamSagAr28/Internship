@extends('layouts.app')

@section('canonical', 'https://www.jptaxaccountings.com/indiana/tax-preparation-services-in-Greenwood')
@section('title', 'Tax preparation services in Greenwood   in Greenwood | Indiana')
@section('meta_description', 'Expert tax preparation services in Greenwood and across Indiana. File with confidence using secure and accurate tax solutions.')
@section('meta_keywords', 'tax filing services in Greenwood, tax preparation services in Greenwood, tax return services in Greenwood, tax preparation in Greenwood, tax return filing services in Greenwood, best tax filing service in Greenwood, tax accountant in greenwood, e filing in greenwood, tax return preparation in greenwood, income tax filing in greenwood, income tax return filing greenwood, e filing tax returns greenwood, professional tax preparer in greenwood, electronic filing of tax returns in greenwood, e file irs in greenwood, file income tax online in greenwood, tax preparation firms in greenwood')

@section('content')
    @include('partials.header')

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="/hero-office.jpg" alt="Modern executive office — Greenwood Tax and Accounting" class="w-full h-full object-cover" width="1920" height="1080" />
            <div class="absolute inset-0 bg-navy/75"></div>
        </div>

        <div class="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-7xl pt-28 pb-16">
            <div class="inline-block bg-copper/20 border border-copper/30 rounded-full px-4 py-1.5 mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 0.05s">
                <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase">Serving Greenwood, Indiana &amp; Nationwide — Fully Remote</span>
            </div>

            <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.15s">
                Tax Preparation Services in Greenwood
                <br class="hidden sm:block" />
                for <span class="text-copper">Individuals and Businesses</span>
                <span class="block text-xl sm:text-2xl md:text-3xl font-medium text-white/80 mt-3">Across Indiana</span>
            </h1>

            <p class="text-white/80 text-base sm:text-lg md:text-xl max-w-4xl mx-auto mb-10 opacity-0 animate-fade-in-up leading-relaxed" style="animation-delay: 0.3s">
                Secure, accurate, and fully remote best tax filing services in Greenwood, tax preparation services, and tax return filing services for individuals, families, freelancers, and businesses nationwide.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 opacity-0 animate-fade-in-up" style="animation-delay: 0.45s">
                <a href="#contact" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20">Get Started Today</a>
                <a href="#book" class="border-2 border-copper text-copper hover:bg-copper/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">Request a Free Consultation</a>
            </div>

            <!-- Features Badges Grid -->
            <div class="flex flex-wrap justify-center gap-4 md:gap-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.6s">
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium">IRS Compliant</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium">Secure Document Upload Portal</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium">Experienced Tax Professionals</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium">Fast Turnaround Times</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium">Service Across Indiana</span>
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
                    Professional Tax preparation services in Greenwood
                    <br class="hidden md:block" />
                    for Individuals and Businesses
                </h2>
            </div>
            <div class="grid lg:grid-cols-2 gap-12 items-start">
                <div class="flex flex-col justify-center">
                    <p class="text-slate-600 mb-8 leading-relaxed text-lg">
                        At Greenwood Tax &amp; Accounting Services, we understand that every tax situation is unique. Whether you're filing an individual return, managing business taxes, or handling self-employment income, our team delivers professional tax preparation services in Greenwood tailored to your needs.
                    </p>
                    <p class="text-slate-600 leading-relaxed text-lg">
                        We help clients across the United States navigate the complexities of tax laws while reducing stress and maximizing refunds. Our dedicated approach ensures that every client receives personalized attention and expert advice, making tax season a breeze. With years of experience and a commitment to excellence, we stand ready to handle all your tax preparation needs with precision and care.
                    </p>
                </div>
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-12 shadow-sm relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full blur-xl"></div>
                    <h3 class="font-serif text-2xl font-bold text-navy mb-6">Our Mission is Simple:</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Accurate tax preparation</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Timely filing</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Maximum deductions and credits</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Personalized support</span>
                        </li>
                        <li class="flex items-start gap-3">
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
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Tailored Tax Solutions</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Our Tax Services</h2>
            <p class="text-center text-slate-500 mb-16 max-w-xl mx-auto">Expert guidance for individual, business, and self-employed tax preparation needs.</p>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Individual -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Individual Tax filing services in Greenwood</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Our professional best tax filing services in Greenwood help individuals and families file accurate returns while maximizing eligible deductions and tax credits.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We assist with:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Investment &amp; Retirement income</li>
                            <li>• Child tax &amp; Education credits</li>
                            <li>• Itemized deductions &amp; standard options</li>
                        </ul>
                    </div>
                </div>

                <!-- Business -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Business Tax preparation services in Greenwood</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Businesses require expert guidance and strategic planning to ensure absolute compliance and reduce tax burden.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Our Business Services include:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• LLC &amp; Partnership Returns</li>
                            <li>• S-Corporation &amp; C-Corporation Returns</li>
                            <li>• Small Business Tax Planning &amp; Estimates</li>
                        </ul>
                    </div>
                </div>

                <!-- Self Employed -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-md transition-shadow">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Self-Employed and Freelancer Tax Preparation</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Freelancers, contractors, consultants, and gig workers have unique tax responsibilities and potential write-offs.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We help professionals:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Track complex business deductions</li>
                            <li>• Reduce overall tax liability</li>
                            <li>• Avoid costly IRS penalties and mistakes</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Detail Section (Tax Return & Filing Services) -->
    <section class="py-20 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <div class="grid md:grid-cols-2 gap-12">
                <!-- Return Services -->
                <div class="p-8 lg:p-10 bg-navy text-white rounded-2xl relative overflow-hidden shadow-lg">
                    <div class="absolute bottom-0 right-0 w-48 h-48 bg-copper/10 rounded-full blur-2xl"></div>
                    <h3 class="font-serif text-2xl lg:text-3xl font-bold mb-4">Tax Return Services</h3>
                    <p class="text-white/85 mb-8 text-sm lg:text-base leading-relaxed">
                        No matter how simple or complex your tax situation may be, our expert team is here to help you get the best outcome. Our comprehensive tax return services include:
                    </p>
                    <ul class="grid grid-cols-2 gap-4 text-xs lg:text-sm font-semibold">
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Individual Tax Returns
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Business Tax Returns
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Multi-State Tax Returns
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Prior Year Tax Returns
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Amended Returns
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> IRS Response Assistance
                        </li>
                    </ul>
                </div>

                <!-- Filing Services -->
                <div class="p-8 lg:p-10 bg-slate-100 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                    <div>
                        <h3 class="font-serif text-2xl lg:text-3xl font-bold text-navy mb-4">Tax Return Filing Services</h3>
                        <p class="text-slate-600 mb-8 text-sm lg:text-base leading-relaxed">
                            Our secure online process makes completing your taxes easier than ever. Everything can be completed remotely from anywhere in the United States.
                        </p>
                        <ul class="grid grid-cols-2 gap-4 text-xs lg:text-sm font-semibold text-slate-700">
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Secure document upload
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Professional preparation
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Detailed review
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Electronic filing
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Filing confirmation
                            </li>
                            <li class="flex items-center gap-2">
                                <span class="text-copper">✓</span> Ongoing support
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Why Work With Us</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">
                Why We're the Trusted Choice for Tax Preparation in Greenwood
            </h2>

            <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                <!-- Item 1 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">1</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Accuracy You Can Trust</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Every return is reviewed carefully to ensure accuracy and compliance with current regulations.</p>
                </div>
                <!-- Item 2 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Secure &amp; Confidential</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Your personal and financial information is protected using advanced encryption technology.</p>
                </div>
                <!-- Item 3 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Experienced Professionals</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our knowledgeable team stays updated on changing tax laws to provide top-level service.</p>
                </div>
                <!-- Item 4 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Personalized Support</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We take the time to understand your financial situation and provide customized solutions.</p>
                </div>
                <!-- Item 5 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Nationwide Service</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We proudly serve clients across Indiana through our secure, convenient online process.</p>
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
                    <h4 class="font-serif font-bold text-navy mb-2">Schedule Consultation</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Contact our team to discuss your tax needs and goals.</p>
                </div>

                <!-- Step 2 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Upload Documents</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Use our secure portal to submit your tax documents safely.</p>
                </div>

                <!-- Step 3 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Tax Preparation</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our experts complete your return using our proven process.</p>
                </div>

                <!-- Step 4 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Review &amp; Approve</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">You review your completed return and ask any questions.</p>
                </div>

                <!-- Step 5 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Electronic Filing</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We submit your return securely through our professional platform.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Industries Served Section -->
    <section class="py-20 bg-slate-50 border-t border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Industries We Support</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl font-bold text-navy mb-10">Industries and Clients We Serve</h2>
            <p class="text-center text-slate-500 mb-12 max-w-xl mx-auto">We proudly provide best tax filing services in Greenwood for:</p>
            
            <div class="grid grid-cols-2 md:grid-cols-5 gap-6">
                <!-- Individuals -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="Individuals" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Individuals</p>
                    </div>
                </div>

                <!-- Families -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=400&q=80" alt="Families" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Families</p>
                    </div>
                </div>

                <!-- Freelancers -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80" alt="Freelancers" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Freelancers</p>
                    </div>
                </div>

                <!-- Independent Contractors -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" alt="Contractors" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Contractors</p>
                    </div>
                </div>

                <!-- Small Businesses -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=400&q=80" alt="Small Businesses" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Small Businesses</p>
                    </div>
                </div>

                <!-- Startups -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" alt="Startups" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Startups</p>
                    </div>
                </div>

                <!-- Partnerships -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80" alt="Partnerships" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Partnerships</p>
                    </div>
                </div>

                <!-- Corporations -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" alt="Corporations" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Corporations</p>
                    </div>
                </div>

                <!-- Real Estate Investors -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80" alt="Real Estate" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">Real Estate</p>
                    </div>
                </div>

                <!-- E-commerce Businesses -->
                <div class="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col hover:-translate-y-1">
                    <div class="h-32 w-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80" alt="E-commerce" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"></div>
                    </div>
                    <div class="p-4 text-center">
                        <p class="font-bold text-navy text-sm">E-commerce</p>
                    </div>
            </div>
        </div>
    </section>

    <!-- Best Tax Filing Service Promo callout -->
    <section class="py-16 bg-navy text-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-4xl text-center">
            <h3 class="font-serif text-2xl lg:text-3xl font-bold mb-4">Looking for the Best Tax Filing Service in Greenwood?</h3>
            <p class="text-white/80 leading-relaxed text-sm lg:text-base mb-6">
                Finding the best tax filing service means choosing a team that values accuracy, security, transparency, and customer service.
            </p>
            <p class="text-white/80 leading-relaxed text-sm lg:text-base max-w-3xl mx-auto">
                At Greenwood Tax &amp; Accounting Services, we combine experienced professionals with modern technology to provide reliable tax filing services in Greenwood, trusted tax return services, and expert tax preparation services in Greenwood for clients nationwide. Our goal is to make tax season simple, stress-free, and successful for every client we serve.
            </p>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-20 bg-slate-50">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Client Success</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl font-bold text-navy mb-14">Trusted by Clients Across Indiana</h2>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Testimonial 1 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "JP Tax &amp; Accountings completely streamlined our payroll and tax preparation process. Being fully remote made everything faster, and the secure portal was incredibly easy to use. For the first time in years, I had complete peace of mind during tax season."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">Sarah Jenkins</h4>
                        <p class="text-copper text-xs font-medium">Small Business Owner</p>
                    </div>
                </div>

                <!-- Testimonial 2 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "I used to dread tax season, but JP Tax &amp; Accountings changed that completely. Their communication was clear, their pricing was transparent, and the entire process was simple from start to finish. I highly recommend them to freelancers and self-employed professionals."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">David Chen</h4>
                        <p class="text-copper text-xs font-medium">Freelance Designer</p>
                    </div>
                </div>

                <!-- Testimonial 3 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "Fast, secure, and professional service from beginning to end. The e-signature process for our engagement letter and tax return was seamless, and our return was prepared, optimized, and filed within a week."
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
                        <span>What documents do I need for tax filing services in Greenwood?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 1 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 1" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Most clients need W-2 forms, 1099 forms, identification documents, previous tax returns, and records of deductions or expenses. Our team will provide a customized checklist based on your situation.
                    </div>
                </div>

                <!-- FAQ 2 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 2 ? null : 2" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>How much do tax preparation services in Greenwood cost?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 2 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 2" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Pricing depends on the complexity of your return and filing requirements. We provide transparent pricing with no hidden fees.
                    </div>
                </div>

                <!-- FAQ 3 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 3 ? null : 3" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Can I complete everything online?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 3 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 3" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our secure online platform allows clients to complete the entire process remotely using our professional tax return filing services.
                    </div>
                </div>

                <!-- FAQ 4 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 4 ? null : 4" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Do you provide tax return services for businesses?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 4 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 4" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. We provide complete tax return services for small businesses, partnerships, LLCs, and corporations.
                    </div>
                </div>

                <!-- FAQ 5 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 5 ? null : 5" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>How long does tax preparation take?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 5 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 5" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Most returns are completed within a few business days after receiving all required documents.
                    </div>
                </div>

                <!-- FAQ 6 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 6 ? null : 6" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Can you help with prior-year tax returns?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 6 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 6" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Absolutely. We prepare prior-year returns and amended returns for clients who need corrections or missed filings.
                    </div>
                </div>

                <!-- FAQ 7 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 7 ? null : 7" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Are my documents secure?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 7 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 7" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. We use encrypted systems and secure document storage to protect your information.
                    </div>
                </div>

                <!-- FAQ 8 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 8 ? null : 8" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Why should I choose your company?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 8 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 8" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        If you are searching for the best tax filing service, our commitment to accuracy, personalized support, security, and transparency makes us the trusted choice for clients nationwide.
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
                Our professional tax filing services in Greenwood, reliable tax return services, expert tax preparation, and secure tax return filing services in Greenwood are designed to save you time and give you peace of mind.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <span class="text-navy font-semibold text-sm">✓ Schedule Your Free Consultation Today</span>
                <span class="text-navy font-semibold text-sm">✓ Upload Your Documents Securely</span>
                <span class="text-navy font-semibold text-sm">✓ File with Confidence</span>
            </div>
            <div class="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-md mx-auto">
                <h4 class="font-serif text-lg font-bold text-navy mb-1">Greenwood Tax &amp; Accounting Services</h4>
                <p class="text-slate-500 text-xs">Serving Greenwood, Indiana and clients across Indiana with trusted tax solutions.</p>
            </div>
        </div>
    </section>

    <!-- Book & Contact elements from other templates to make it fully functional -->
    {{-- @include('partials.appointment') --}}
    @include('partials.contact')

    @include('partials.footer')
@endsection
