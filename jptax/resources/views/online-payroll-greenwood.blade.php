@extends('layouts.app')

@section('canonical', 'https://www.jptaxaccountings.com/indiana/online-payroll-services-in-greenwood')
@section('title', 'Online Payroll Services in Greenwood, Indiana')
@section('meta_description', 'Online payroll services in Greenwood, Indiana that make payroll simpler, faster, and more efficient for modern businesses.')

@section('content')
    @include('partials.header')

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="/online-payroll-hero.png" alt="Online Payroll Services in Greenwood, Indiana" class="w-full h-full object-cover transform scale-105" width="1920" height="1080" />
            <div class="absolute inset-0 bg-gradient-to-r from-navy/95 to-navy/75"></div>
        </div>

        <div class="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-7xl pt-28 pb-16">
            <div class="inline-block bg-copper/20 border border-copper/30 rounded-full px-4 py-1.5 mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 0.05s">
                <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase">Built for Modern Businesses</span>
            </div>

            <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.15s">
                Online Payroll Services in Greenwood, Indiana
                <br class="hidden sm:block" />
                <span class="block text-xl sm:text-2xl md:text-3xl font-medium text-white/80 mt-3">Across All 50 States</span>
            </h1>

            <p class="text-white/80 text-base sm:text-lg md:text-xl max-w-4xl mx-auto mb-10 opacity-0 animate-fade-in-up leading-relaxed" style="animation-delay: 0.3s">
                From employee payments to payroll taxes, we make payroll effortless. Our payroll processing services and online payroll in Greenwood services are designed to help businesses in Greenwood, Indiana streamline payroll, automate processes, and stay compliant with confidence.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 opacity-0 animate-fade-in-up" style="animation-delay: 0.45s">
                <a href="#contact" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20">Get Started Today</a>
                <a href="#book" class="border-2 border-copper text-copper hover:bg-copper/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">Request Your Free Consultation</a>
            </div>

            <!-- Features Badges Grid -->
            <div class="flex flex-wrap justify-center gap-4 md:gap-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.6s">
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Payroll Tax Compliance</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Secure Online Payroll Platform</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Accurate Payroll Processing</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Fast Turnaround Times</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Experienced Payroll Professionals</span>
                </div>
                <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-lg border border-white/10 hover:bg-white/20 hover:shadow-copper/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                    <span class="text-white text-xs md:text-sm font-medium tracking-wide">Serving Businesses Across All 50 States</span>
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
                    Business Payroll Services in Greenwood
                    <br class="hidden md:block" />
                    and Across the Nation
                </h2>
            </div>
            <div class="grid lg:grid-cols-2 gap-12 items-start">
                <div class="flex flex-col justify-center">
                    <img src="/tax_professional.png" alt="Payroll Professional at work" class="w-full h-auto rounded-xl shadow-lg mb-8 object-cover max-h-64 object-center" />
                    <p class="text-slate-600 mb-8 leading-relaxed text-lg">
                        From employee payments to payroll tax services, we make payroll simple, secure, and stress-free for businesses across all 50 states. From payroll tax in Greenwood services to business payroll services, we make payroll effortless nationwide.
                    </p>
                    <p class="text-slate-600 leading-relaxed text-lg">
                        Managing payroll shouldn't take time away from running your business. At Online payroll services, our payroll processing service in Greenwood and online payroll services in Greenwood are designed to simplify payroll management for businesses of every size.
                    </p>
                </div>
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-12 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full blur-xl group-hover:bg-copper/10 transition-colors duration-500"></div>
                    <h3 class="font-serif text-2xl font-bold text-navy mb-6">Our commitment is simple:</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Accurate payroll processing</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Timely employee payments</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Payroll tax compliance</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Personalized support</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Secure online payroll services</span>
                        </li>
                        <li class="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                            <span class="w-6 h-6 rounded-full bg-copper/10 flex items-center justify-center text-copper text-sm shrink-0">✓</span>
                            <span class="font-medium text-slate-700">Reliable reporting and documentation</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Detail Section -->
    <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Tailored Solutions</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Payroll Services Built Around Your Business</h2>
            <p class="text-center text-slate-500 mb-16 max-w-xl mx-auto">Expert guidance for your business payroll needs.</p>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Payroll Processing -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Payroll Processing Service in Greenwood</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Our payroll processing service helps businesses streamline payroll while reducing errors and administrative workload.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We assist with:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Employee payroll calculations</li>
                            <li>• Direct deposit processing</li>
                            <li>• Payroll reporting</li>
                            <li>• Employee pay statements</li>
                            <li>• Record management & new setup</li>
                        </ul>
                    </div>
                </div>

                <!-- Online Payroll -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Online Payroll Services</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Our secure online payroll services in Greenwood allow business owners to manage payroll from anywhere.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Our services include:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Cloud-based payroll access</li>
                            <li>• Secure employee data management</li>
                            <li>• Automated payroll calculations</li>
                            <li>• Payroll reports and summaries</li>
                            <li>• Remote payroll management</li>
                        </ul>
                    </div>
                </div>

                <!-- Small Business Payroll -->
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="w-12 h-12 rounded-lg bg-copper/10 flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-navy mb-3">Small Business Payroll Services</h3>
                    <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                        Small businesses need payroll solutions that are accurate, efficient, and easy to manage.
                    </p>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">We help companies:</p>
                        <ul class="space-y-1.5 text-xs text-slate-600">
                            <li>• Improve efficiency & reduce errors</li>
                            <li>• Maintain compliance</li>
                            <li>• Simplify reporting</li>
                            <li>• Automate payroll tasks</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Tax and Business Services -->
    <section class="py-20 md:py-28 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <!-- Payroll Tax Services -->
                <div class="bg-navy rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden shadow-lg">
                    <div class="absolute bottom-0 right-0 w-48 h-48 bg-copper/10 rounded-full blur-2xl"></div>
                    <h3 class="font-serif text-2xl lg:text-3xl font-bold mb-4">Payroll Tax Services</h3>
                    <p class="text-white/80 mb-8 text-sm lg:text-base leading-relaxed">
                        Payroll taxes are one of the most important responsibilities for any employer. Our payroll tax services in Greenwood help businesses avoid costly penalties and filing errors.
                    </p>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-semibold">
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Federal & State tax filings
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Tax payment submissions
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Payroll tax reporting
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Compliance monitoring
                        </li>
                    </ul>
                </div>
                
                <!-- Business Payroll Services -->
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-12 shadow-sm relative overflow-hidden">
                    <h3 class="font-serif text-2xl lg:text-3xl font-bold text-navy mb-4">Business Payroll Services</h3>
                    <p class="text-slate-600 mb-8 text-sm lg:text-base leading-relaxed">
                        Our business payroll services in Greenwood are designed to support companies of all sizes and provide peace of mind for employers nationwide.
                    </p>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-semibold text-slate-700">
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Employee management
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Direct deposit services
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Payroll compliance support
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-copper">✓</span> Payroll administration
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Why Work With Us</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">
                Why Businesses Across All 50 States Choose Us
            </h2>

            <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                <!-- Item 1 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">1</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Accuracy You Can Count On</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Every payroll processing service is reviewed carefully to ensure complete accuracy.</p>
                </div>
                <!-- Item 2 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Secure Online Payroll</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We use secure technology and encrypted systems to protect sensitive information.</p>
                </div>
                <!-- Item 3 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Experienced Professionals</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our payroll experts stay current with changing payroll laws and regulations.</p>
                </div>
                <!-- Item 4 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Personalized Support</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We provide customized payroll solutions for small business owners and growing companies.</p>
                </div>
                <!-- Item 5 -->
                <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2 text-base">Nationwide Service</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We proudly provide payroll processing services for businesses across all 50 states.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 5 Step Process Section -->
    <section class="py-20 md:py-28 bg-white">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Simple &amp; Efficient</p>
            <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">Our Simple 5-Step Payroll Process</h2>

            <div class="relative grid md:grid-cols-5 gap-8 md:gap-4">
                <!-- Line background for medium up -->
                <div class="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 -z-10"></div>

                <!-- Step 1 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">1</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Schedule Consultation</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Discuss your payroll needs and business goals.</p>
                </div>

                <!-- Step 2 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">2</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Employee Setup</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">We collect and organize your payroll information.</p>
                </div>

                <!-- Step 3 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">3</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Payroll Processing</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Our payroll processing service handles calculations, deductions, and reporting.</p>
                </div>

                <!-- Step 4 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">4</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Review and Approval</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Review payroll before employee payments are issued.</p>
                </div>

                <!-- Step 5 -->
                <div class="text-center group">
                    <div class="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center font-serif text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md group-hover:bg-copper transition-colors">5</div>
                    <h4 class="font-serif font-bold text-navy mb-2">Payroll Delivery</h4>
                    <p class="text-slate-500 text-xs leading-relaxed">Employees are paid accurately and on time through our platform.</p>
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
                        "Online payroll services in Greenwood transformed our payroll process. Their payroll processing service saved our team hours every month."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">Sarah Jenkins</h4>
                        <p class="text-copper text-xs font-medium">Small Business Owner</p>
                    </div>
                </div>

                <!-- Testimonial 2 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "Our company needed reliable online payroll services in Greenwood and payroll tax services. The entire process was secure, accurate, and incredibly easy."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">David Chen</h4>
                        <p class="text-copper text-xs font-medium">Business Owner</p>
                    </div>
                </div>

                <!-- Testimonial 3 -->
                <div class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
                    <p class="text-slate-600 italic text-sm mb-6 leading-relaxed">
                        "Finding the best payroll service for small business in Greenwood was important to us. online payroll services exceeded our expectations."
                    </p>
                    <div>
                        <h4 class="font-bold text-navy text-sm">Amanda &amp; Robert Gomez</h4>
                        <p class="text-copper text-xs font-medium">Business Clients</p>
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
                        <span>What is included in your payroll processing service?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 1 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 1" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Our payroll processing in Greenwood service includes payroll calculations, employee payments, reporting, tax withholdings, and compliance support.
                    </div>
                </div>

                <!-- FAQ 2 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 2 ? null : 2" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Do you provide online payroll services?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 2 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 2" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our online payroll services in Greenwood allow businesses to manage payroll securely from anywhere.
                    </div>
                </div>

                <!-- FAQ 3 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 3 ? null : 3" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Are your services suitable for small businesses?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 3 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 3" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Absolutely. We specialize in payroll services small business owners need to save time and stay compliant.
                    </div>
                </div>

                <!-- FAQ 4 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 4 ? null : 4" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Do you provide payroll tax in Greenwood services?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 4 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 4" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our payroll tax services in Greenwood include tax filings, reporting, and compliance management.
                    </div>
                </div>

                <!-- FAQ 5 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 5 ? null : 5" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Can you support businesses in multiple states?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 5 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 5" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our business payroll services in Greenwood support companies operating across all 50 states.
                    </div>
                </div>

                <!-- FAQ 6 -->
                <div class="border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                        @click="active = active === 6 ? null : 6" 
                        class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                    >
                        <span>Is my payroll information secure?</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === 6 ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    <div x-show="active === 6" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                        Yes. Our online payroll services use secure systems and encrypted technology to protect your information.
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Bottom Promo Banner -->
    <section class="py-20 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-4xl text-center">
            <p class="text-copper text-sm font-semibold tracking-wider uppercase mb-3">Get Started Today</p>
            <h2 class="font-serif text-3xl md:text-4xl font-bold text-navy mb-6">Ready to Simplify Payroll?</h2>
            <p class="text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed text-sm md:text-base">
                Our payroll processing service, online payroll services, payroll tax services, and payroll solutions for small business are designed to save you time and support your business growth.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <span class="text-navy font-semibold text-sm">✓ Schedule Your Free Consultation Today</span>
                <span class="text-navy font-semibold text-sm">✓ Streamline Your Payroll Operations</span>
                <span class="text-navy font-semibold text-sm">✓ Pay Employees with Confidence</span>
            </div>
            <div class="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-md mx-auto">
                <h4 class="font-serif text-lg font-bold text-navy mb-1">Greenwood Tax &amp; Accounting Services</h4>
                <p class="text-slate-500 text-xs">Serving Greenwood, Indiana and businesses across all 50 states with trusted payroll solutions.</p>
            </div>
        </div>
    </section>

    <!-- Book & Contact elements from other templates to make it fully functional -->
    @include('partials.appointment')
    @include('partials.contact')

    @include('partials.footer')
@endsection
