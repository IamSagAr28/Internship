@extends('layouts.app')

@section('content')
    @include('partials.header')
    
    <div class="pt-24 lg:pt-32 pb-16 bg-white min-h-screen">
        @include('partials.disclaimer')
    </div>

    @include('partials.footer')
@endsection
