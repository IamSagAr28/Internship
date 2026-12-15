<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ $property->title ?? $property->property_name }} | Sell With Gurvinder</title>
  <meta name="description" content="{{ Str::limit($property->discription ?: $property->description, 155) }}">
  @include('link')
  <style>
    .hd-wrap {
      background: var(--limestone);
      padding: 108px 0 80px;
    }
    .hd-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .hd-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 18px;
      font-size: 0.85rem;
      color: var(--ink-soft);
    }
    .hd-breadcrumbs {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .hd-breadcrumbs a {
      color: var(--teal);
      font-weight: 500;
    }
    .hd-breadcrumbs a:hover {
      color: var(--clay-deep);
    }
    .hd-top-actions {
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .hd-action-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: #fff;
      border: 1px solid rgba(28, 18, 9, 0.14);
      color: var(--pine);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .hd-action-pill:hover {
      border-color: var(--clay);
      background: var(--wheat);
    }

    /* ZILLOW-STYLE PHOTO MOSAIC */
    .hd-gallery {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 10px;
      border-radius: 18px;
      overflow: hidden;
      margin-bottom: 32px;
      position: relative;
      background: var(--pine);
      box-shadow: 0 18px 45px -18px rgba(28, 18, 9, 0.25);
    }
    .hd-gallery.single-photo {
      grid-template-columns: 1fr;
    }
    .hd-gallery-hero {
      position: relative;
      height: 440px;
      cursor: pointer;
      overflow: hidden;
    }
    .hd-gallery-hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.35s ease;
    }
    .hd-gallery-hero:hover img {
      transform: scale(1.02);
    }
    .hd-gallery-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 10px;
      height: 440px;
    }
    .hd-gallery-grid.two-photos {
      grid-template-columns: 1fr;
    }
    .hd-gallery-tile {
      position: relative;
      overflow: hidden;
      cursor: pointer;
      background: #2C1E0D;
    }
    .hd-gallery-tile img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.35s ease;
    }
    .hd-gallery-tile:hover img {
      transform: scale(1.04);
    }
    .hd-see-all-btn {
      position: absolute;
      bottom: 16px;
      right: 16px;
      background: rgba(28, 18, 9, 0.86);
      color: #FAF8F3;
      border: 1px solid rgba(201, 168, 76, 0.6);
      padding: 9px 16px;
      border-radius: 10px;
      font-size: 0.84rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      backdrop-filter: blur(6px);
      transition: background 0.2s;
    }
    .hd-see-all-btn:hover {
      background: var(--clay);
      color: var(--pine);
    }

    /* MAIN 2-COLUMN LAYOUT */
    .hd-main-grid {
      display: grid;
      grid-template-columns: 1.55fr 0.95fr;
      gap: 36px;
      align-items: start;
    }

    /* PRICE & STATS HEADER */
    .hd-header-card {
      background: #fff;
      border-radius: 18px;
      padding: 28px 30px;
      border: 1px solid rgba(201, 168, 76, 0.22);
      margin-bottom: 24px;
      box-shadow: 0 6px 24px rgba(28, 18, 9, 0.04);
    }
    .hd-badges-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }
    .hd-status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      background: var(--pine);
      color: var(--clay);
    }
    .hd-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #34d399;
    }
    .hd-meta-badge {
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 600;
      background: var(--parchment);
      color: var(--pine);
      border: 1px solid rgba(28, 18, 9, 0.08);
    }
    .hd-price-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 8px;
    }
    .hd-price {
      font-family: var(--font-display);
      font-size: clamp(2rem, 3.5vw, 2.7rem);
      font-weight: 700;
      color: var(--pine);
      line-height: 1.1;
    }
    .hd-est-payment {
      font-size: 0.9rem;
      color: var(--teal);
      font-weight: 600;
      background: var(--wheat);
      padding: 6px 14px;
      border-radius: 8px;
    }
    .hd-title {
      font-family: var(--font-display);
      font-size: 1.45rem;
      font-weight: 600;
      color: var(--pine);
      margin-bottom: 4px;
    }
    .hd-address {
      font-size: 1rem;
      color: var(--ink-soft);
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .hd-stats-bar {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 12px;
      padding-top: 20px;
      border-top: 1px solid rgba(28, 18, 9, 0.08);
    }
    .hd-stat-box {
      background: var(--limestone);
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid rgba(201, 168, 76, 0.16);
    }
    .hd-stat-val {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--pine);
      display: block;
    }
    .hd-stat-lbl {
      font-size: 0.74rem;
      color: var(--ink-soft);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 600;
    }

    /* CONTENT SECTIONS */
    .hd-section-card {
      background: #fff;
      border-radius: 18px;
      padding: 28px 30px;
      border: 1px solid rgba(201, 168, 76, 0.2);
      margin-bottom: 24px;
      box-shadow: 0 6px 24px rgba(28, 18, 9, 0.03);
    }
    .hd-section-title {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--pine);
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .hd-section-title i {
      color: var(--clay);
      font-size: 1.15rem;
    }
    .hd-highlights-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 18px;
    }
    .hd-highlight-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 14px;
      background: var(--wheat);
      color: var(--pine);
      border-radius: 10px;
      font-size: 0.85rem;
      font-weight: 600;
      border: 1px solid rgba(201, 168, 76, 0.35);
    }
    .hd-description {
      color: var(--ink-soft);
      line-height: 1.8;
      font-size: 0.98rem;
      white-space: pre-line;
    }

    /* FACTS & FEATURES */
    .hd-facts-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .hd-fact-group {
      background: var(--limestone);
      border-radius: 14px;
      padding: 18px 20px;
      border: 1px solid rgba(28, 18, 9, 0.06);
    }
    .hd-fact-group h4 {
      font-size: 0.92rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--teal);
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .hd-fact-list li {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 7px 0;
      border-bottom: 1px dashed rgba(28, 18, 9, 0.1);
      font-size: 0.88rem;
    }
    .hd-fact-list li:last-child {
      border-bottom: none;
    }
    .hd-fact-list li span:first-child {
      color: var(--ink-soft);
    }
    .hd-fact-list li strong {
      color: var(--pine);
      text-align: right;
    }
    .hd-feature-bullets li {
      display: flex;
      align-items: flex-start;
      gap: 9px;
      padding: 6px 0;
      font-size: 0.9rem;
      color: var(--ink);
    }
    .hd-feature-bullets li i {
      color: var(--clay-deep);
      margin-top: 4px;
      font-size: 0.8rem;
    }

    /* INLINE MORTGAGE ESTIMATOR */
    .hd-calc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      align-items: center;
    }
    .hd-calc-input-group {
      margin-bottom: 12px;
    }
    .hd-calc-input-group label {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--pine);
      margin-bottom: 5px;
    }
    .hd-calc-input-group input,
    .hd-calc-input-group select {
      width: 100%;
      padding: 9px 12px;
      border-radius: 8px;
      border: 1px solid rgba(28, 18, 9, 0.18);
      background: var(--limestone);
      font-size: 0.9rem;
      color: var(--pine);
    }
    .hd-calc-result-box {
      background: var(--pine);
      color: #FAF8F3;
      border-radius: 16px;
      padding: 24px;
      text-align: center;
    }
    .hd-calc-monthly {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 700;
      color: var(--clay);
      margin: 6px 0 16px;
    }
    .hd-calc-breakdown {
      text-align: left;
      font-size: 0.84rem;
      border-top: 1px solid rgba(250, 248, 243, 0.14);
      padding-top: 14px;
    }
    .hd-calc-breakdown div {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;
      color: rgba(250, 248, 243, 0.85);
    }

    /* STICKY RIGHT TOUR & CONTACT CARD */
    .hd-sidebar {
      position: sticky;
      top: 98px;
    }
    .hd-tour-card {
      background: #fff;
      border-radius: 18px;
      padding: 26px;
      border: 1.5px solid rgba(201, 168, 76, 0.35);
      box-shadow: 0 18px 40px -15px rgba(28, 18, 9, 0.12);
    }
    .hd-tour-card h3 {
      font-family: var(--font-display);
      font-size: 1.35rem;
      color: var(--pine);
      margin-bottom: 6px;
    }
    .hd-tour-sub {
      font-size: 0.85rem;
      color: var(--ink-soft);
      margin-bottom: 18px;
    }
    .hd-tour-type-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 14px;
    }
    .hd-tour-type-btn {
      padding: 10px 8px;
      border-radius: 10px;
      border: 1.5px solid rgba(28, 18, 9, 0.15);
      background: var(--limestone);
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--pine);
      text-align: center;
      cursor: pointer;
      transition: all 0.2s;
    }
    .hd-tour-type-btn.active {
      background: var(--pine);
      color: var(--clay);
      border-color: var(--pine);
    }
    .hd-form-field {
      margin-bottom: 12px;
    }
    .hd-form-field label {
      display: block;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--pine);
      margin-bottom: 4px;
    }
    .hd-form-field input,
    .hd-form-field textarea {
      width: 100%;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid rgba(28, 18, 9, 0.18);
      background: var(--limestone);
      font-size: 0.88rem;
      color: var(--pine);
    }
    .hd-form-field input:focus,
    .hd-form-field textarea:focus {
      outline: none;
      border-color: var(--clay);
      background: #fff;
    }
    .hd-agent-strip {
      margin-top: 18px;
      padding-top: 16px;
      border-top: 1px solid rgba(28, 18, 9, 0.08);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .hd-agent-strip img {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--clay);
    }

    /* LIGHTBOX */
    .hd-lightbox {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(12, 8, 4, 0.94);
      z-index: 10000;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      padding: 20px;
    }
    .hd-lightbox.open {
      display: flex;
    }
    .hd-lightbox img {
      max-width: 90vw;
      max-height: 80vh;
      border-radius: 12px;
      object-fit: contain;
    }
    .hd-lb-close {
      position: absolute;
      top: 20px;
      right: 26px;
      color: #fff;
      font-size: 2rem;
      cursor: pointer;
    }
    .hd-lb-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .hd-lb-nav:hover { background: var(--clay); color: var(--pine); }
    .hd-lb-prev { left: 20px; }
    .hd-lb-next { right: 20px; }
    .hd-lb-counter {
      color: rgba(255, 255, 255, 0.8);
      margin-top: 12px;
      font-size: 0.9rem;
    }

    @media (max-width: 960px) {
      .hd-main-grid {
        grid-template-columns: 1fr;
      }
      .hd-sidebar {
        position: static;
      }
      .hd-gallery {
        grid-template-columns: 1fr;
      }
      .hd-gallery-hero {
        height: 300px;
      }
      .hd-gallery-grid {
        height: 180px;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: 1fr;
      }
    }
    @media (max-width: 640px) {
      .hd-wrap { padding: 90px 0 60px; }
      .hd-facts-grid, .hd-calc-grid { grid-template-columns: 1fr; }
      .hd-gallery-grid { grid-template-columns: repeat(2, 1fr); height: 220px; }
      .hd-header-card, .hd-section-card { padding: 20px; }
    }
  </style>
</head>
<body>
@include('header')

@php
  $rawPics = json_decode($property->picture, true);
  $pictures = [];
  if (is_array($rawPics)) {
    foreach ($rawPics as $pic) {
      if (!empty($pic)) {
        $pictures[] = asset('uploads/properties/' . ltrim($pic, '/'));
      }
    }
  }
  if (empty($pictures)) {
    $pictures[] = asset('assets/lovable/prop1.jpg');
  }

  $numericPrice = is_numeric($property->price) ? (float)$property->price : (float)preg_replace('/[^0-9.]/', '', (string)$property->price);
  $numericSqft = (float)preg_replace('/[^0-9.]/', '', (string)($property->size ?? ''));
  $pricePerSqft = ($numericPrice > 0 && $numericSqft > 0) ? round($numericPrice / $numericSqft) : null;
  $annualTax = is_numeric($property->property_tax) ? (float)$property->property_tax : (float)preg_replace('/[^0-9.]/', '', (string)($property->property_tax ?? '0'));
  $monthlyHoa = is_numeric($property->hoa_fee) ? (float)$property->hoa_fee : (float)preg_replace('/[^0-9.]/', '', (string)($property->hoa_fee ?? '0'));

  $fullAddress = $property->location ?: trim(implode(', ', array_filter([
    $property->street_address,
    $property->city,
    $property->state,
    $property->zip
  ])));

  $parseList = function($text) {
    if (empty($text)) return [];
    $items = preg_split('/[\r\n,]+/', $text);
    return array_values(array_filter(array_map('trim', $items)));
  };

  $highlightsList = $parseList($property->highlights ?? '');
  $interiorList = $parseList($property->interior_features ?? '');
  $exteriorList = $parseList($property->exterior_features ?? '');
  $schoolsList = $parseList($property->schools_info ?? '');
@endphp

<section class="hd-wrap">
  <div class="hd-container">

    <!-- TOP BAR -->
    <div class="hd-topbar">
      <div class="hd-breadcrumbs">
        <a href="{{ url('/') }}">Home</a>
        <span>/</span>
        <a href="{{ url('/properties') }}">Properties</a>
        <span>/</span>
        <span>{{ Str::limit($property->title ?? $property->property_name, 48) }}</span>
      </div>
      <div class="hd-top-actions">
        @if(!empty($property->virtual_tour_url))
          <a href="{{ $property->virtual_tour_url }}" target="_blank" rel="noopener" class="hd-action-pill">
            <i class="fa-solid fa-vr-cardboard"></i> Virtual Tour
          </a>
        @endif
        <button type="button" class="hd-action-pill" onclick="copyPropertyLink(this)">
          <i class="fa-solid fa-share-nodes"></i> Share
        </button>
      </div>
    </div>

    <!-- ZILLOW-STYLE PHOTO MOSAIC -->
    @php $photoCount = count($pictures); @endphp
    <div class="hd-gallery {{ $photoCount === 1 ? 'single-photo' : '' }}">
      <div class="hd-gallery-hero" onclick="openLightbox(0)">
        <img src="{{ $pictures[0] }}" alt="{{ $property->title }}" class="main-img">
      </div>
      @if($photoCount > 1)
      <div class="hd-gallery-grid {{ $photoCount === 2 ? 'two-photos' : '' }}">
        @foreach(array_slice($pictures, 1, 4) as $idx => $picUrl)
          <div class="hd-gallery-tile" onclick="openLightbox({{ $idx + 1 }})">
            <img src="{{ $picUrl }}" alt="{{ $property->title }} photo {{ $idx + 2 }}">
          </div>
        @endforeach
      </div>
      @endif
      <button type="button" class="hd-see-all-btn" onclick="openLightbox(0)">
        <i class="fa-regular fa-images"></i> See all {{ $photoCount }} {{ $photoCount === 1 ? 'photo' : 'photos' }}
      </button>
    </div>

    <!-- MAIN 2-COLUMN CONTENT -->
    <div class="hd-main-grid">

      <!-- LEFT COLUMN -->
      <div>
        <!-- PRICE, ADDRESS & KEY STATS -->
        <div class="hd-header-card">
          <div class="hd-badges-row">
            <span class="hd-status-badge">
              <span class="hd-status-dot"></span> {{ $property->status ?? 'Active' }}
            </span>
            @if(!empty($property->category))
              <span class="hd-meta-badge">{{ $property->category }}</span>
            @endif
            @if(!empty($property->days_on_market))
              <span class="hd-meta-badge"><i class="fa-regular fa-clock"></i> {{ $property->days_on_market }} on market</span>
            @endif
            @if(!empty($property->mls_id))
              <span class="hd-meta-badge">MLS# {{ $property->mls_id }}</span>
            @endif
          </div>

          <div class="hd-price-row">
            <div class="hd-price">
              {{ $numericPrice > 0 ? '$' . number_format($numericPrice) : 'Contact for Price' }}
            </div>
            @if($numericPrice > 0)
              <div class="hd-est-payment" id="topEstPaymentBadge">Est. —/mo</div>
            @endif
          </div>

          <h1 class="hd-title">{{ $property->title ?? $property->property_name }}</h1>
          @if($fullAddress)
            <p class="hd-address">
              <i class="fa-solid fa-location-dot" style="color:var(--clay);"></i>
              <span>{{ $fullAddress }}</span>
              @if(!empty($property->neighborhood))
                <span style="color:var(--clay-deep); font-weight:600;">· {{ $property->neighborhood }}</span>
              @endif
            </p>
          @endif

          <div class="hd-stats-bar">
            <div class="hd-stat-box">
              <span class="hd-stat-val">{{ $property->bedrooms ?: '—' }}</span>
              <span class="hd-stat-lbl">Beds</span>
            </div>
            <div class="hd-stat-box">
              <span class="hd-stat-val">{{ $property->bathrooms ?: '—' }}</span>
              <span class="hd-stat-lbl">Baths</span>
            </div>
            <div class="hd-stat-box">
              <span class="hd-stat-val">{{ ($property->size && $property->size !== 'N/A') ? $property->size : '—' }}</span>
              <span class="hd-stat-lbl">Sq Ft</span>
            </div>
            <div class="hd-stat-box">
              <span class="hd-stat-val">{{ $property->lot_size ?: '—' }}</span>
              <span class="hd-stat-lbl">Lot Size</span>
            </div>
            <div class="hd-stat-box">
              <span class="hd-stat-val">{{ $property->year_built ?: '—' }}</span>
              <span class="hd-stat-lbl">Year Built</span>
            </div>
          </div>
        </div>

        <!-- WHAT'S SPECIAL & OVERVIEW -->
        <div class="hd-section-card">
          <h2 class="hd-section-title"><i class="fa-solid fa-sparkles"></i> Overview &amp; Highlights</h2>
          @if(!empty($highlightsList))
            <div class="hd-highlights-wrap">
              @foreach($highlightsList as $hl)
                <span class="hd-highlight-chip"><i class="fa-solid fa-check"></i> {{ $hl }}</span>
              @endforeach
            </div>
          @endif
          <div class="hd-description">
            {{ $property->discription ?: $property->description ?: 'Contact Gurvinder Singh for complete property details, disclosures, and private showing availability.' }}
          </div>
        </div>

        <!-- FACTS & FEATURES -->
        <div class="hd-section-card">
          <h2 class="hd-section-title"><i class="fa-solid fa-list-check"></i> Facts &amp; Features</h2>
          <div class="hd-facts-grid">
            <!-- Property Overview Facts -->
            <div class="hd-fact-group">
              <h4><i class="fa-solid fa-house"></i> Property Overview</h4>
              <ul class="hd-fact-list">
                <li><span>Property Type</span><strong>{{ $property->category ?: 'Residential' }}</strong></li>
                <li><span>Year Built</span><strong>{{ $property->year_built ?: 'N/A' }}</strong></li>
                <li><span>Lot Size</span><strong>{{ $property->lot_size ?: 'N/A' }}</strong></li>
                <li><span>Living Area</span><strong>{{ $property->size ?: 'N/A' }}</strong></li>
                @if($pricePerSqft)
                  <li><span>Price / Sq Ft</span><strong>${{ number_format($pricePerSqft) }}</strong></li>
                @endif
                @if(!empty($property->neighborhood))
                  <li><span>Neighborhood</span><strong>{{ $property->neighborhood }}</strong></li>
                @endif
                @if(!empty($property->mls_id))
                  <li><span>MLS ID</span><strong>{{ $property->mls_id }}</strong></li>
                @endif
              </ul>
            </div>

            <!-- Interior Features -->
            <div class="hd-fact-group">
              <h4><i class="fa-solid fa-couch"></i> Interior Features</h4>
              @if(!empty($interiorList))
                <ul class="hd-feature-bullets">
                  @foreach($interiorList as $item)
                    <li><i class="fa-solid fa-circle-check"></i><span>{{ $item }}</span></li>
                  @endforeach
                </ul>
              @else
                <p style="font-size:0.88rem; color:var(--ink-soft);">Contact Gurvinder for full interior specifications and floorplan details.</p>
              @endif
            </div>

            <!-- Exterior Features -->
            <div class="hd-fact-group">
              <h4><i class="fa-solid fa-tree"></i> Exterior &amp; Lot</h4>
              @if(!empty($exteriorList))
                <ul class="hd-feature-bullets">
                  @foreach($exteriorList as $item)
                    <li><i class="fa-solid fa-circle-check"></i><span>{{ $item }}</span></li>
                  @endforeach
                </ul>
              @else
                <p style="font-size:0.88rem; color:var(--ink-soft);">Lot Size: {{ $property->lot_size ?: 'Available upon request' }}</p>
              @endif
            </div>

            <!-- Schools & Neighborhood -->
            <div class="hd-fact-group">
              <h4><i class="fa-solid fa-graduation-cap"></i> Schools &amp; Nearby</h4>
              @if(!empty($schoolsList))
                <ul class="hd-feature-bullets">
                  @foreach($schoolsList as $item)
                    <li><i class="fa-solid fa-school"></i><span>{{ $item }}</span></li>
                  @endforeach
                </ul>
              @else
                <p style="font-size:0.88rem; color:var(--ink-soft);">Located in {{ $property->city ?: 'Central Indiana' }}. Ask Gurvinder for school district boundary details.</p>
              @endif
            </div>
          </div>
        </div>

        <!-- ESTIMATED MONTHLY PAYMENT CALCULATOR -->
        @if($numericPrice > 0)
        <div class="hd-section-card">
          <h2 class="hd-section-title"><i class="fa-solid fa-calculator"></i> Estimated Monthly Payment</h2>
          <div class="hd-calc-grid">
            <div>
              <div class="hd-calc-input-group">
                <label><span>Home Price</span><strong id="lblHomePrice">${{ number_format($numericPrice) }}</strong></label>
                <input type="number" id="hdCalcPrice" value="{{ $numericPrice }}" step="1000">
              </div>
              <div class="hd-calc-input-group">
                <label><span>Down Payment (%)</span><strong id="lblDownPct">20%</strong></label>
                <input type="range" id="hdCalcDownPct" min="0" max="50" value="20">
              </div>
              <div class="hd-calc-input-group" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <div>
                  <label>Interest Rate (%)</label>
                  <input type="number" id="hdCalcRate" value="6.5" step="0.1">
                </div>
                <div>
                  <label>Loan Term</label>
                  <select id="hdCalcTerm">
                    <option value="30" selected>30 Years</option>
                    <option value="15">15 Years</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="hd-calc-result-box">
              <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.1em; color:rgba(250,248,243,0.7);">Estimated Monthly Cost</span>
              <div class="hd-calc-monthly" id="hdCalcMonthly">$0/mo</div>
              <div class="hd-calc-breakdown">
                <div><span>Principal &amp; Interest</span><strong id="hdCalcPI">$0</strong></div>
                <div><span>Property Taxes (Est.)</span><strong id="hdCalcTax">$0</strong></div>
                <div><span>Home Insurance (Est.)</span><strong id="hdCalcIns">$0</strong></div>
                <div><span>HOA Fees</span><strong id="hdCalcHoa">${{ number_format($monthlyHoa) }}</strong></div>
              </div>
              <a href="{{ url('/mortgage-calculator') }}" class="btn btn-primary" style="width:100%; margin-top:14px; font-size:0.84rem; padding:10px;">Open Full Mortgage &amp; DTI Calculator →</a>
            </div>
          </div>
        </div>
        @endif

        <!-- MAP & LOCATION -->
        @if($fullAddress)
        <div class="hd-section-card">
          <h2 class="hd-section-title"><i class="fa-solid fa-map-location-dot"></i> Location &amp; Map</h2>
          <p style="font-size:0.9rem; color:var(--ink-soft); margin-bottom:14px;">{{ $fullAddress }}</p>
          <div style="border-radius:14px; overflow:hidden; border:1px solid rgba(28,18,9,0.1);">
            <iframe
              title="Property Location Map"
              width="100%"
              height="320"
              style="border:0; display:block;"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q={{ urlencode($fullAddress) }}&output=embed">
            </iframe>
          </div>
        </div>
        @endif
      </div>

      <!-- RIGHT STICKY SIDEBAR -->
      <aside class="hd-sidebar">
        <div class="hd-tour-card">
          <h3>Request a Tour</h3>
          <p class="hd-tour-sub">Schedule a private showing or ask Gurvinder about {{ Str::limit($property->title ?? $property->property_name, 35) }}.</p>

          @if(session('success'))
            <div style="background:#d1fae5; color:#065f46; padding:10px 14px; border-radius:8px; font-size:0.85rem; margin-bottom:14px;">
              {{ session('success') }}
            </div>
          @endif

          <form action="{{ url('/contactform') }}" method="POST" id="tourRequestForm">
            @csrf
            <div class="hd-tour-type-tabs">
              <button type="button" class="hd-tour-type-btn active" onclick="setTourType('In-Person Tour', this)">
                <i class="fa-solid fa-house-user"></i> In-Person
              </button>
              <button type="button" class="hd-tour-type-btn" onclick="setTourType('Video Chat Tour', this)">
                <i class="fa-solid fa-video"></i> Video Chat
              </button>
            </div>
            <input type="hidden" id="hdTourType" value="In-Person Tour">

            <div class="hd-form-field">
              <label for="tourDate">Preferred Date</label>
              <input type="date" id="tourDate" value="{{ date('Y-m-d', strtotime('+2 days')) }}">
            </div>
            <div class="hd-form-field">
              <label for="tourName">Full Name *</label>
              <input type="text" id="tourName" name="name" placeholder="Your full name" required>
            </div>
            <div class="hd-form-field">
              <label for="tourEmail">Email Address *</label>
              <input type="email" id="tourEmail" name="email" placeholder="you@example.com" required>
            </div>
            <div class="hd-form-field">
              <label for="tourPhone">Phone Number *</label>
              <input type="tel" id="tourPhone" name="phone" placeholder="(317) 555-0199" required>
            </div>
            <div class="hd-form-field">
              <label for="tourMessage">Message</label>
              <textarea id="tourMessage" name="message" rows="3">I would like to request an In-Person Tour for {{ $property->title ?? $property->property_name }}{{ $property->mls_id ? ' (MLS# ' . $property->mls_id . ')' : '' }}.</textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:14px; font-size:0.95rem;">
              Request Tour
            </button>
          </form>

          <a href="tel:317-832-6775" class="btn btn-ghost-dark" style="width:100%; text-align:center; padding:12px; margin-top:10px; font-size:0.9rem;">
            <i class="fa-solid fa-phone"></i> Call 317-832-6775
          </a>

          <div class="hd-agent-strip">
            <img src="{{ asset('assets/images/logo.png') }}" alt="Gurvinder Singh">
            <div style="font-size:0.78rem; line-height:1.35;">
              <strong style="color:var(--pine); display:block; font-size:0.86rem;">Gurvinder Singh</strong>
              <span style="color:var(--ink-soft);">Brokered by White Stag Realty, LLC</span>
            </div>
          </div>
        </div>
      </aside>

    </div>
  </div>
</section>

<!-- LIGHTBOX MODAL -->
<div class="hd-lightbox" id="hdLightbox">
  <span class="hd-lb-close" onclick="closeLightbox()">&times;</span>
  <button type="button" class="hd-lb-nav hd-lb-prev" onclick="navLightbox(-1)"><i class="fa-solid fa-chevron-left"></i></button>
  <img id="hdLightboxImg" src="" alt="Property photo">
  <button type="button" class="hd-lb-nav hd-lb-next" onclick="navLightbox(1)"><i class="fa-solid fa-chevron-right"></i></button>
  <div class="hd-lb-counter" id="hdLightboxCounter"></div>
</div>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Interested in this property?<br>Let's talk today.</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call 317-832-6775</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Send a Message</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')

<script>
  const hdPhotos = @json($pictures);
  let hdCurrentIdx = 0;

  function openLightbox(idx) {
    hdCurrentIdx = idx;
    updateLightbox();
    document.getElementById('hdLightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('hdLightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function navLightbox(dir) {
    hdCurrentIdx = (hdCurrentIdx + dir + hdPhotos.length) % hdPhotos.length;
    updateLightbox();
  }

  function updateLightbox() {
    document.getElementById('hdLightboxImg').src = hdPhotos[hdCurrentIdx];
    document.getElementById('hdLightboxCounter').textContent = (hdCurrentIdx + 1) + ' / ' + hdPhotos.length;
  }

  document.addEventListener('keydown', function(e) {
    const lb = document.getElementById('hdLightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navLightbox(-1);
    if (e.key === 'ArrowRight') navLightbox(1);
  });

  function copyPropertyLink(btn) {
    navigator.clipboard.writeText(window.location.href).then(function() {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
      setTimeout(() => btn.innerHTML = orig, 2000);
    });
  }

  function setTourType(type, btn) {
    document.querySelectorAll('.hd-tour-type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('hdTourType').value = type;
    updateTourMessage();
  }

  function updateTourMessage() {
    const type = document.getElementById('hdTourType').value;
    const date = document.getElementById('tourDate').value;
    const msg = document.getElementById('tourMessage');
    const propTitle = @json($property->title ?? $property->property_name);
    const mls = @json($property->mls_id ? ' (MLS# ' . $property->mls_id . ')' : '');
    msg.value = `I would like to request a ${type} on ${date || 'soon'} for ${propTitle}${mls}.`;
  }
  document.getElementById('tourDate')?.addEventListener('change', updateTourMessage);

  // Inline Monthly Payment Estimator
  (function() {
    const priceEl = document.getElementById('hdCalcPrice');
    if (!priceEl) return;
    const downEl = document.getElementById('hdCalcDownPct');
    const rateEl = document.getElementById('hdCalcRate');
    const termEl = document.getElementById('hdCalcTerm');

    const annualTaxInput = {{ $annualTax > 0 ? $annualTax : 'null' }};
    const monthlyHoa = {{ $monthlyHoa > 0 ? $monthlyHoa : 0 }};

    function recalc() {
      const price = Math.max(0, parseFloat(priceEl.value) || 0);
      const downPct = parseFloat(downEl.value) || 0;
      const rate = (parseFloat(rateEl.value) || 0) / 100 / 12;
      const n = (parseInt(termEl.value) || 30) * 12;
      const loan = price * (1 - downPct / 100);

      let pi = 0;
      if (rate > 0 && n > 0) {
        pi = loan * (rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
      } else if (n > 0) {
        pi = loan / n;
      }

      const monthlyTax = annualTaxInput !== null ? (annualTaxInput / 12) : (price * 0.01 / 12);
      const monthlyIns = (price * 0.0045) / 12;
      const total = Math.round(pi + monthlyTax + monthlyIns + monthlyHoa);

      document.getElementById('lblHomePrice').textContent = '$' + Math.round(price).toLocaleString();
      document.getElementById('lblDownPct').textContent = downPct + '% ($' + Math.round(price * downPct / 100).toLocaleString() + ')';
      document.getElementById('hdCalcPI').textContent = '$' + Math.round(pi).toLocaleString();
      document.getElementById('hdCalcTax').textContent = '$' + Math.round(monthlyTax).toLocaleString();
      document.getElementById('hdCalcIns').textContent = '$' + Math.round(monthlyIns).toLocaleString();
      document.getElementById('hdCalcMonthly').textContent = '$' + total.toLocaleString() + '/mo';

      const topBadge = document.getElementById('topEstPaymentBadge');
      if (topBadge) topBadge.textContent = 'Est. $' + total.toLocaleString() + '/mo';
    }

    [priceEl, downEl, rateEl, termEl].forEach(el => el.addEventListener('input', recalc));
    recalc();
  })();
</script>
</body>
</html>
