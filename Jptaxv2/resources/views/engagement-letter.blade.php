@extends('layouts.app')

@section('title', 'Engagement Letter & E-Signature | JP Tax & Accounting LLC')
@section('meta_description', 'Review and electronically sign your JP Tax & Accounting engagement letter securely online. Fast, encrypted onboarding for individuals and businesses.')
@section('canonical', route('engagement-letter'))

@section('content')
    @include('partials.header')
    
    <!-- Hero Banner for Engagement Letter Page -->
    <div class="bg-navy pt-28 pb-12 text-white text-center border-b border-copper/20">
        <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
            <span class="text-copper text-xs md:text-sm font-semibold tracking-wider uppercase bg-copper/10 border border-copper/30 px-3 py-1 rounded-full">Client Onboarding</span>
            <h1 class="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-3">Engagement Letter &amp; E-Signature</h1>
            <p class="text-white/70 max-w-2xl mx-auto text-sm md:text-base">Review, sign, and securely submit your tax &amp; accounting engagement letter to complete your onboarding.</p>
        </div>
    </div>

    <!-- Engagement Letter Section -->
    @include('partials.engagement')

    @include('partials.footer')
@endsection
