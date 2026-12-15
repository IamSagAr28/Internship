@extends('layouts.app')
@section('canonical', 'https://www.jptaxaccountings.com/')

@section('content')
    @include('partials.header')
    @include('partials.hero')
    @include('partials.trustbar')
    @include('partials.services')
    @include('partials.pricing')
    @include('partials.howitworks')
    @include('partials.whychooseus')
    @include('partials.about')
    @include('partials.testimonials')
    @include('partials.faq')
    {{-- @include('partials.engagement') --}}
    @include('partials.clientportal')
    {{-- @include('partials.appointment') --}}
    @include('partials.contact')
    @include('partials.footer')
@endsection
