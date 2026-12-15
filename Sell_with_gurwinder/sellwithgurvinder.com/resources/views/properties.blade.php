<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Properties for Sale in Indiana | Sell With Gurvinder</title>
  <meta name="description" content="Browse all available properties for sale in Indiana. Residential homes, land, and commercial real estate across 9 Central Indiana counties.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/image_2.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Browse Listings</span>
    <h1 class="page-hero-title">All Properties</h1>
    <p class="page-hero-sub">Browse our selection of active properties, including residential homes, acreage, and commercial projects across Central Indiana counties.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Properties</span>
    </div>
  </div>
</section>

<!-- ============ PROPERTIES GRID ============ -->
<section style="padding: 90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Available Listings</span>
      <h2 class="section-title">Indiana Properties</h2>
    </div>
    <div class="property-grid">
      @foreach($property as $i => $p)
      @php
        $pictures = json_decode($p->picture, true);
        $firstImage = isset($pictures[0]) ? asset('uploads/properties/' . ltrim($pictures[0], '/')) : asset('assets/lovable/prop' . (($i % 3) + 1) . '.jpg');
        $numPrice = is_numeric($p->price) ? (float)$p->price : (float)preg_replace('/[^0-9.]/', '', (string)$p->price);
      @endphp
      <article class="prop-card reveal">
        <div class="prop-card-img">
          <img src="{{ $firstImage }}" alt="{{ $p->title }}">
          <span class="prop-badge">{{ $p->status ?? 'For Sale' }}</span>
        </div>
        <div class="prop-card-body">
          <h3>{{ $p->title }}</h3>
          <p class="prop-location">📍 {{ $p->location }}</p>
          <div style="display:flex; flex-wrap:wrap; gap:14px; margin-bottom:12px; font-size:0.82rem; color:var(--ink-soft);">
            @if(!empty($p->bedrooms))<span><i class="fa-solid fa-bed" style="color:var(--clay);"></i> {{ $p->bedrooms }} bd</span>@endif
            @if(!empty($p->bathrooms))<span><i class="fa-solid fa-bath" style="color:var(--clay);"></i> {{ $p->bathrooms }} ba</span>@endif
            <span><i class="fa-solid fa-ruler-combined" style="color:var(--clay);"></i> {{ $p->size }}</span>
          </div>
          <div class="prop-card-footer">
            <span class="prop-price">{{ $numPrice > 0 ? '$ ' . number_format($numPrice) : 'Contact for Price' }}</span>
            <span class="prop-type">{{ $p->category }}</span>
          </div>
          <a href="{{ url('buy') }}/{{ $p->id }}" class="btn btn-dark" style="margin-top:14px; display:inline-block; font-size:0.8rem; padding:10px 20px;">View Details →</a>
        </div>
      </article>
      @endforeach
    </div>
  </div>
</section>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Don't see what you're looking for?<br>Let's find it together.</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call 317-832-6775</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Send a Message</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')
</body>
</html>
