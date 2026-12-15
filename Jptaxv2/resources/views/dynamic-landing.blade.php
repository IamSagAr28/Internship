@extends('layouts.app')

@section('canonical', url('/' . $page->slug))
@section('title', $page->meta_title ?? $page->title)
@section('meta_description', $page->meta_description)

@if($page->schema_script)
    @section('schema')
    {!! $page->schema_script !!}
    @endsection
@endif

@section('content')
    @include('partials.header')

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            @if(isset($page->hero_data['image']) && $page->hero_data['image'])
                <img src="{{ Storage::url($page->hero_data['image']) }}" alt="{{ $page->hero_data['heading'] ?? 'Hero Image' }}" class="w-full h-full object-cover" width="1920" height="1080" />
            @else
                <img src="/hero-office.jpg" alt="Hero Image" class="w-full h-full object-cover" width="1920" height="1080" />
            @endif
            <div class="absolute inset-0 bg-navy/75"></div>
        </div>

        <div class="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-7xl pt-28 pb-16">
            @if(isset($page->hero_data['eyebrow']) && $page->hero_data['eyebrow'])
                <div class="inline-block bg-copper/20 border border-copper/30 rounded-full px-4 py-1.5 mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 0.05s">
                    <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase">{{ $page->hero_data['eyebrow'] }}</span>
                </div>
            @endif

            <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 0.15s">
                {{ $page->hero_data['heading'] ?? $page->title }}
            </h1>

            @if(isset($page->hero_data['subtext']) && $page->hero_data['subtext'])
                <p class="text-white/80 text-base sm:text-lg md:text-xl max-w-4xl mx-auto mb-10 opacity-0 animate-fade-in-up leading-relaxed" style="animation-delay: 0.3s">
                    {{ $page->hero_data['subtext'] }}
                </p>
            @endif

            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-14 opacity-0 animate-fade-in-up" style="animation-delay: 0.45s">
                @if(isset($page->hero_data['cta1_text']) && $page->hero_data['cta1_text'])
                    <a href="{{ $page->hero_data['cta1_link'] ?? '#contact' }}" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20">{{ $page->hero_data['cta1_text'] }}</a>
                @endif
                @if(isset($page->hero_data['cta2_text']) && $page->hero_data['cta2_text'])
                    <a href="{{ $page->hero_data['cta2_link'] ?? '#book' }}" class="border-2 border-copper text-copper hover:bg-copper/10 font-semibold px-8 py-3.5 rounded-md transition-colors text-base">{{ $page->hero_data['cta2_text'] }}</a>
                @endif
            </div>
        </div>
    </section>

    <!-- Professional / Services Detail Section -->
    @if(isset($page->services_data) && is_array($page->services_data) && count($page->services_data) > 0)
        <section class="py-20 md:py-28 bg-white">
            <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
                @foreach($page->services_data as $index => $service)
                    <div class="mb-12 text-center">
                        @if(isset($service['eyebrow']))
                            <p class="text-copper text-sm font-semibold tracking-wider uppercase mb-3">{{ $service['eyebrow'] }}</p>
                        @endif
                        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-4">
                            {{ $service['title'] ?? '' }}
                        </h2>
                        @if(isset($service['description']))
                            <p class="text-slate-600 leading-relaxed text-lg max-w-3xl mx-auto">
                                {{ $service['description'] }}
                            </p>
                        @endif
                    </div>
                @endforeach
            </div>
        </section>
    @endif

    <!-- Features Section -->
    @if(isset($page->features_data) && is_array($page->features_data) && count($page->features_data) > 0)
        <section class="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
            <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
                <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Features</p>
                <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-14">
                    Why Work With Us
                </h2>

                <div class="grid md:grid-cols-2 lg:grid-cols-{{ min(5, count($page->features_data)) }} gap-8">
                    @foreach($page->features_data as $index => $feature)
                        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                            <div class="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 text-copper font-bold">{{ $index + 1 }}</div>
                            <h4 class="font-serif font-bold text-navy mb-2 text-base">{{ $feature['title'] ?? '' }}</h4>
                            <p class="text-slate-500 text-xs leading-relaxed">{{ $feature['description'] ?? '' }}</p>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    <!-- FAQ Section -->
    @if(isset($page->faqs_data) && is_array($page->faqs_data) && count($page->faqs_data) > 0)
        <section class="py-20 md:py-28 bg-white border-t border-slate-100">
            <div class="container mx-auto px-6 lg:px-8 max-w-4xl">
                <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Got Questions?</p>
                <h2 class="text-center font-serif text-3xl md:text-4xl font-bold text-navy mb-14">Frequently Asked Questions</h2>

                <div class="space-y-4" x-data="{ active: null }">
                    @foreach($page->faqs_data as $index => $faq)
                        <div class="border border-slate-200 rounded-xl overflow-hidden">
                            <button 
                                @click="active = active === {{ $index }} ? null : {{ $index }}" 
                                class="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100/50 transition-colors text-left font-serif font-bold text-navy text-base"
                            >
                                <span>{{ $faq['question'] ?? '' }}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper transition-transform duration-300" :class="active === {{ $index }} ? 'transform rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                            </button>
                            <div x-show="active === {{ $index }}" x-collapse x-cloak class="p-5 border-t border-slate-200 bg-white text-slate-600 text-sm leading-relaxed">
                                {{ $faq['answer'] ?? '' }}
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    <!-- Bottom Promo Banner -->
    <section class="py-20 bg-slate-50 border-y border-slate-100">
        <div class="container mx-auto px-6 lg:px-8 max-w-4xl text-center">
            <p class="text-copper text-sm font-semibold tracking-wider uppercase mb-3">Get Started Today</p>
            <h2 class="font-serif text-3xl md:text-4xl font-bold text-navy mb-6">Ready to Simplify Tax Season?</h2>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <span class="text-navy font-semibold text-sm">✓ Schedule Your Free Consultation Today</span>
                <span class="text-navy font-semibold text-sm">✓ Upload Your Documents Securely</span>
                <span class="text-navy font-semibold text-sm">✓ File with Confidence</span>
            </div>
            <div class="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs max-w-md mx-auto">
                <h4 class="font-serif text-lg font-bold text-navy mb-1">JPTax Accountings</h4>
                <p class="text-slate-500 text-xs">Serving clients across Indiana with trusted tax solutions.</p>
            </div>
        </div>
    </section>

    <!-- Book & Contact elements from other templates to make it fully functional -->
    {{-- @include('partials.appointment') --}}
    @include('partials.contact')

    @include('partials.footer')
@endsection
