<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Buy Property in Indiana | Sell With Gurvinder</title>
  <meta name="description" content="Find homes and properties for sale in Indiana. Browse featured listings across Central Indiana with expert guidance from Gurvinder Singh.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/swg1.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Featured Listings</span>
    <h1 class="page-hero-title">Buy Property in Indiana</h1>
    <p class="page-hero-sub">Explore houses, farm acreage, and investment properties for sale in Indiana. Gurvinder Singh makes finding and purchasing your ideal property smooth and simple.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Buy</span>
    </div>
  </div>
</section>

<!-- ============ PROPERTIES CAROUSEL ============ -->
<section style="padding: 90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Featured Properties</span>
      <h2 class="section-title">Available in Indiana</h2>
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
          <img src="{{ $firstImage }}" alt="{{ $p->title }}" loading="lazy" width="640" height="480">
          <span class="prop-badge">{{ $p->status ?? 'For Sale' }}</span>
        </div>
        <div class="prop-card-body">
          <h3>{{ $p->title }}</h3>
          <p class="prop-location">📍 {{ $p->location }}</p>
          <div style="display:flex; flex-wrap:wrap; gap:14px; margin-bottom:12px; font-size:0.82rem; color:var(--ink-soft);">
            @if(!empty($p->bedrooms))<span><i class="fa-solid fa-bed" style="color:var(--clay);"></i> {{ $p->bedrooms }} bd</span>@endif
            @if(!empty($p->bathrooms))<span><i class="fa-solid fa-bath" style="color:var(--clay);"></i> {{ $p->bathrooms }} ba</span>@endif
            <span><i class="fa-solid fa-ruler-combined" style="color:var(--clay);"></i> {{ $p->size }}</span>
            <span><i class="fa-solid fa-tag" style="color:var(--clay);"></i> {{ $p->category }}</span>
          </div>
          <div class="prop-card-footer">
            <span class="prop-price">{{ $numPrice > 0 ? '$ ' . number_format($numPrice) : 'Contact for Price' }}</span>
          </div>
          <a href="{{ url('buy') }}/{{ $p->id }}" class="btn btn-dark" style="margin-top:14px; display:inline-block; font-size:0.8rem; padding:10px 20px;">View Details →</a>
        </div>
      </article>
      @endforeach
    </div>
    <div class="prop-view-all reveal" style="margin-top:48px;">
      <a href="{{ url('/properties') }}" class="btn btn-dark">View All Properties →</a>
    </div>
  </div>
</section>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Ready to find your dream home<br>in Indiana?</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call 317-832-6775</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Get Started</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')
</body>
</html>
