<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ $page->title ?: ('Real Estate & Properties in ' . $page->country_name . ' | Sell With Gurvinder') }}</title>
  <meta name="description" content="{{ $page->meta_description ?: ('Discover top real estate in ' . $page->country_name . '. Browse homes for sale, properties, land investments, and luxury residences.') }}">
  <meta name="keywords" content="{{ $page->meta_keywords ?: ('Real Estate in ' . $page->country_name . ', Homes for Sale in ' . $page->country_name . ', Property Investment ' . $page->country_name) }}">
  @include('link')
  <style>
.county-hero{position:relative;min-height:85vh;display:flex;align-items:center;background-image:url('{{ $page->hero_bg_image ? asset("uploads/countries/" . $page->hero_bg_image) : asset("assets/images/swg7.jpg") }}');background-size:cover;background-position:center;overflow:hidden}.county-hero::before{content:'';position:absolute;inset:0;background:linear-gradient(170deg,rgba(10,8,5,0.25) 0%,rgba(10,8,5,0.40) 40%,rgba(10,8,5,0.85) 100%)}.county-hero-content{position:relative;z-index:2;width:100%;padding:140px 0 60px}.county-hero-inner{max-width:1180px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:1fr 380px;gap:60px;align-items:flex-end}.hero-crumb{display:flex;align-items:center;gap:8px;font-size:0.78rem;color:rgba(255,255,255,0.55);margin-bottom:20px}.hero-crumb a{color:rgba(255,255,255,0.65);text-decoration:none}.hero-crumb a:hover{color:#C9A84C}.hero-crumb i{font-size:0.6rem}.hero-tag{display:inline-block;background:rgba(201,168,76,0.2);border:1px solid rgba(201,168,76,0.5);color:#C9A84C;font-size:0.7rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:6px 14px;border-radius:4px;margin-bottom:22px}.county-hero h1{font-family:'Fraunces',Georgia,serif;font-size:clamp(2rem,4.5vw,3.6rem);font-weight:700;color:#fff;line-height:1.12;margin-bottom:20px;letter-spacing:-0.01em}.county-hero-desc{font-size:1.05rem;color:rgba(255,255,255,0.75);line-height:1.8;margin-bottom:36px;max-width:580px}.hero-btns{display:flex;gap:14px;flex-wrap:wrap}.hero-btn-primary{background:#C9A84C;color:#1C1209;font-weight:700;font-size:0.9rem;padding:14px 28px;border-radius:8px;text-decoration:none;transition:background 0.2s,transform 0.2s;display:inline-flex;align-items:center;gap:8px}.hero-btn-primary:hover{background:#d4b55e;transform:translateY(-2px)}.hero-btn-ghost{background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.28);color:#fff;font-weight:600;font-size:0.9rem;padding:14px 24px;border-radius:8px;text-decoration:none;backdrop-filter:blur(8px);transition:all 0.2s;display:inline-flex;align-items:center;gap:8px}.hero-btn-ghost:hover{border-color:#C9A84C;color:#C9A84C}.hero-stats-card{background:rgba(255,255,255,0.08);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.15);border-radius:20px;padding:32px;display:grid;grid-template-columns:1fr 1fr;gap:1px;overflow:hidden}.hero-stat-item{padding:22px 20px;text-align:center;background:rgba(255,255,255,0.05)}.hero-stat-num{display:block;font-family:'Fraunces',Georgia,serif;font-size:1.9rem;font-weight:700;color:#C9A84C;line-height:1;margin-bottom:6px}.hero-stat-lbl{font-size:0.68rem;color:rgba(255,255,255,0.58);text-transform:uppercase;letter-spacing:0.1em;font-weight:600}.county-strip{background:#1C1209;overflow:hidden}.county-strip-inner{max-width:1180px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:repeat(4,1fr)}.strip-item{display:flex;align-items:center;gap:16px;padding:28px 24px;border-right:1px solid rgba(255,255,255,0.07);transition:background 0.2s}.strip-item:last-child{border-right:none}.strip-item:hover{background:rgba(201,168,76,0.06)}.strip-icon{width:42px;height:42px;background:rgba(201,168,76,0.12);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.strip-icon i{color:#C9A84C;font-size:1rem}.strip-text strong{display:block;color:#fff;font-size:0.88rem;font-weight:700;margin-bottom:3px}.strip-text span{color:rgba(255,255,255,0.48);font-size:0.76rem}.county-about{padding:100px 0;background:#FAF8F3}.about-inner{max-width:1180px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:1fr 440px;gap:80px;align-items:start}.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:0.72rem;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:#C9A84C;margin-bottom:16px}.eyebrow::before{content:'';width:24px;height:2px;background:#C9A84C;border-radius:2px}.section-h2{font-family:'Fraunces',Georgia,serif;font-size:clamp(1.8rem,3vw,2.6rem);font-weight:700;color:#1C1209;line-height:1.2;margin-bottom:20px;letter-spacing:-0.01em}.section-lead{font-size:1.05rem;color:rgba(28,18,9,0.65);line-height:1.85;margin-bottom:40px}.area-cards{display:flex;flex-direction:column;gap:16px}.area-card-h{display:flex;align-items:flex-start;gap:18px;background:#fff;border:1px solid rgba(0,0,0,0.07);border-radius:16px;padding:24px;transition:all 0.25s}.area-card-h:hover{border-color:rgba(201,168,76,0.4);box-shadow:0 8px 32px rgba(0,0,0,0.07);transform:translateX(4px)}.area-card-icon{width:46px;height:46px;background:#F5E6C0;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.area-card-icon i{color:#A88230;font-size:1.05rem}.area-card-body h3{font-size:0.98rem;font-weight:700;color:#1C1209;margin-bottom:5px}.area-card-body p{font-size:0.86rem;color:rgba(28,18,9,0.6);line-height:1.65;margin:0}.contact-card{background:#1C1209;border-radius:24px;padding:40px;position:sticky;top:100px}.contact-card-top{display:flex;align-items:center;gap:14px;margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,0.08)}.agent-avatar{width:52px;height:52px;background:rgba(201,168,76,0.18);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}.agent-avatar i{color:#C9A84C;font-size:1.2rem}.agent-info p:first-child{font-size:0.68rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;margin-bottom:3px}.agent-info p:last-child{font-size:1rem;font-weight:700;color:#fff}.card-data-row{padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;flex-direction:column;gap:4px}.card-data-row:last-of-type{border-bottom:none}.card-data-label{font-size:0.65rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;font-weight:700}.card-data-value{font-size:0.9rem;color:rgba(255,255,255,0.85);font-weight:500}.card-cta-group{margin-top:28px;display:flex;flex-direction:column;gap:10px}.card-btn-gold{display:flex;align-items:center;justify-content:center;gap:8px;background:#C9A84C;color:#1C1209;font-weight:700;font-size:0.9rem;padding:14px 20px;border-radius:10px;text-decoration:none;transition:background 0.2s}.card-btn-gold:hover{background:#d4b55e}.card-btn-outline{display:flex;align-items:center;justify-content:center;gap:8px;background:transparent;border:1.5px solid rgba(255,255,255,0.2);color:rgba(255,255,255,0.8);font-weight:600;font-size:0.9rem;padding:13px 20px;border-radius:10px;text-decoration:none;transition:all 0.2s}.card-btn-outline:hover{border-color:#C9A84C;color:#C9A84C}.county-services{padding:100px 0;background:#fff}.services-inner{max-width:1180px;margin:0 auto;padding:0 40px}.section-header{text-align:center;margin-bottom:60px}.section-header .eyebrow{justify-content:center}.section-header .eyebrow::before{display:none}.section-header p{font-size:1rem;color:rgba(28,18,9,0.6);max-width:520px;margin:0 auto;line-height:1.75}.services-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}.svc-card{display:flex;flex-direction:column;background:#FAF8F3;border:1px solid rgba(0,0,0,0.07);border-radius:20px;padding:36px;text-decoration:none;transition:all 0.28s;position:relative;overflow:hidden}.svc-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#C9A84C,#d4b55e);transform:scaleX(0);transform-origin:left;transition:transform 0.3s}.svc-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,0.09);border-color:rgba(201,168,76,0.25)}.svc-card:hover::after{transform:scaleX(1)}.svc-icon{width:56px;height:56px;background:rgba(201,168,76,0.12);border-radius:14px;display:flex;align-items:center;justify-content:center;margin-bottom:24px}.svc-icon i{color:#A88230;font-size:1.3rem}.svc-card h3{font-size:1.1rem;font-weight:700;color:#1C1209;margin-bottom:10px}.svc-card p{font-size:0.9rem;color:rgba(28,18,9,0.6);line-height:1.7;margin-bottom:24px;flex:1}.svc-link{display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;color:#A88230;text-decoration:none}.svc-link i{font-size:0.7rem;transition:transform 0.2s}.svc-card:hover .svc-link i{transform:translateX(4px)}.county-why{padding:100px 0;background:#FAF8F3}.why-inner{max-width:1180px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:400px 1fr;gap:80px;align-items:center}.why-left .section-lead{margin-bottom:32px}.why-badge-row{display:flex;gap:12px;flex-wrap:wrap}.why-badge{display:inline-flex;align-items:center;gap:6px;background:#1C1209;color:rgba(255,255,255,0.85);font-size:0.78rem;font-weight:600;padding:8px 14px;border-radius:6px}.why-badge i{color:#C9A84C;font-size:0.75rem}.why-points{display:flex;flex-direction:column;gap:20px}.why-point{display:flex;align-items:flex-start;gap:18px;background:#fff;border:1px solid rgba(0,0,0,0.06);border-radius:16px;padding:24px;transition:all 0.25s}.why-point:hover{border-color:rgba(201,168,76,0.3);box-shadow:0 6px 24px rgba(0,0,0,0.06)}.why-point-num{width:40px;height:40px;background:#F5E6C0;border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',Georgia,serif;font-size:1rem;font-weight:700;color:#A88230;flex-shrink:0}.why-point-body h4{font-size:0.95rem;font-weight:700;color:#1C1209;margin-bottom:5px}.why-point-body p{font-size:0.85rem;color:rgba(28,18,9,0.6);line-height:1.65;margin:0}.county-faq{padding:100px 0;background:#fff}.faq-inner{max-width:800px;margin:0 auto;padding:0 40px}.faq-list{margin-top:50px}.faq-item{border-bottom:1px solid rgba(0,0,0,0.08)}.faq-item:first-child{border-top:1px solid rgba(0,0,0,0.08)}.faq-q{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 0;font-size:1rem;font-weight:700;color:#1C1209;cursor:pointer;user-select:none;transition:color 0.2s}.faq-q:hover{color:#A88230}.faq-icon{width:30px;height:30px;background:#FAF8F3;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}.faq-icon i{font-size:0.75rem;color:#A88230;transition:transform 0.3s}.faq-item.open .faq-icon{background:#F5E6C0}.faq-item.open .faq-icon i{transform:rotate(45deg)}.faq-a{font-size:0.93rem;color:rgba(28,18,9,0.65);line-height:1.8;padding:0 40px 22px 0;display:none}.faq-item.open .faq-a{display:block}.county-cta{padding:100px 0;background:#1C1209;position:relative;overflow:hidden}.county-cta::before{content:'';position:absolute;top:-60px;right:-60px;width:400px;height:400px;background:radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%);pointer-events:none}.cta-inner{max-width:700px;margin:0 auto;padding:0 40px;text-align:center;position:relative;z-index:1}.cta-inner .eyebrow{justify-content:center;color:rgba(201,168,76,0.85)}.cta-inner .eyebrow::before{background:rgba(201,168,76,0.6)}.cta-inner h2{font-family:'Fraunces',Georgia,serif;font-size:clamp(1.8rem,3.5vw,2.8rem);font-weight:700;color:#fff;line-height:1.2;margin-bottom:16px}.cta-inner p{font-size:1rem;color:rgba(255,255,255,0.6);line-height:1.75;margin-bottom:40px}.cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}.cta-btn-primary{background:#C9A84C;color:#1C1209;font-weight:700;font-size:0.95rem;padding:16px 32px;border-radius:8px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;transition:background 0.2s,transform 0.2s}.cta-btn-primary:hover{background:#d4b55e;transform:translateY(-2px)}.cta-btn-outline{background:transparent;border:1.5px solid rgba(255,255,255,0.2);color:rgba(255,255,255,0.85);font-weight:600;font-size:0.95rem;padding:16px 28px;border-radius:8px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;transition:all 0.2s}.cta-btn-outline:hover{border-color:#C9A84C;color:#C9A84C}
@media(max-width:1024px){.county-hero-inner{grid-template-columns:1fr}.hero-stats-card{display:none}.about-inner{grid-template-columns:1fr}.contact-card{position:static}.why-inner{grid-template-columns:1fr;gap:50px}}
@media(max-width:768px){.county-strip-inner{grid-template-columns:repeat(2,1fr)}.strip-item{border-right:none;border-bottom:1px solid rgba(255,255,255,0.07)}.strip-item:nth-child(odd){border-right:1px solid rgba(255,255,255,0.07)}.services-grid{grid-template-columns:1fr}.county-hero-inner,.about-inner,.services-inner,.why-inner,.faq-inner,.cta-inner{padding:0 20px}.county-hero-content{padding:140px 0 60px}}
  </style>
</head>
<body>
@include('header')

<!-- HERO SECTION -->
<section class="county-hero">
  <div class="county-hero-content"><div class="county-hero-inner">
    <div class="hero-left reveal">
      <div class="hero-crumb">
        <a href="{{ url('/') }}">Home</a>
        <i class="fa-solid fa-chevron-right"></i>
        <span>{{ $page->country_name }}</span>
      </div>
      <span class="hero-tag">
        {{ $page->flag_emoji }} {{ $page->hero_tag ?: ('Real Estate Listings · ' . $page->country_name) }}
      </span>
      <h1>{{ $page->hero_title ?: ('Real Estate & Homes for Sale in ' . $page->country_name) }}</h1>
      <p class="county-hero-desc">
        {{ $page->hero_desc ?: ('Explore premier real estate for sale in ' . $page->country_name . ', including residential homes, private property, land parcels, and investment opportunities with expert guidance.') }}
      </p>
      <div class="hero-btns">
        <a href="{{ url('/contact') }}" class="hero-btn-primary"><i class="fa-regular fa-calendar-check"></i> Schedule a Consultation</a>
        <a href="tel:317-832-6775" class="hero-btn-ghost"><i class="fa-solid fa-phone"></i> 317-832-6775</a>
      </div>
    </div>

    <!-- HERO STATS COUNTER -->
    <div class="hero-stats-card reveal">
      <div class="hero-stat-item">
        <span class="hero-stat-num">{{ $page->stat1_num ?: '100K+' }}</span>
        <span class="hero-stat-lbl">{{ $page->stat1_lbl ?: 'Market Demand' }}</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-num">{{ $page->stat2_num ?: 'Top 5' }}</span>
        <span class="hero-stat-lbl">{{ $page->stat2_lbl ?: 'Growth Rating' }}</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-num">{{ $page->stat3_num ?: 'High' }}</span>
        <span class="hero-stat-lbl">{{ $page->stat3_lbl ?: 'ROI Potential' }}</span>
      </div>
      <div class="hero-stat-item">
        <span class="hero-stat-num">{{ $page->stat4_num ?: 'A+' }}</span>
        <span class="hero-stat-lbl">{{ $page->stat4_lbl ?: 'Living Quality' }}</span>
      </div>
    </div>
  </div></div>
</section>

<!-- HIGHLIGHT STRIP BAR -->
@php
  $stripItems = $page->strip_items ?: [
    ['icon' => 'fa-solid fa-chart-line', 'title' => 'Rapid Growth', 'desc' => 'High demand market area'],
    ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top Infrastructure', 'desc' => 'Schools, transit & amenities'],
    ['icon' => 'fa-solid fa-road', 'title' => 'Strategic Location', 'desc' => 'Prime connectivity corridors'],
    ['icon' => 'fa-solid fa-house-chimney', 'title' => 'New Projects', 'desc' => 'Active residential expansion']
  ];
@endphp
<div class="county-strip"><div class="county-strip-inner">
  @foreach($stripItems as $item)
    <div class="strip-item">
      <div class="strip-icon"><i class="{{ $item['icon'] ?? 'fa-solid fa-check' }}"></i></div>
      <div class="strip-text">
        <strong>{{ $item['title'] ?? '' }}</strong>
        <span>{{ $item['desc'] ?? '' }}</span>
      </div>
    </div>
  @endforeach
</div></div>

<!-- ABOUT & MARKET OVERVIEW SECTION -->
<section class="county-about"><div class="about-inner">
  <div class="about-left">
    <span class="eyebrow reveal">{{ $page->about_eyebrow ?: ('About ' . $page->country_name) }}</span>
    <h2 class="section-h2 reveal">{{ $page->about_h2 ?: 'Premier Real Estate & Property Destination' }}</h2>
    <p class="section-lead reveal">
      {{ $page->about_lead ?: ($page->country_name . ' offers unmatched property value, thriving communities, and premier real estate growth opportunities for buyers and investors alike.') }}
    </p>
    @if($page->about_desc)
      <p class="reveal" style="font-size:0.95rem; color:rgba(28,18,9,0.6); line-height:1.75; margin-top:16px;">
        {{ $page->about_desc }}
      </p>
    @endif

    <!-- FEATURED REGIONS / AREA CARDS -->
    @php
      $areaCards = $page->area_cards ?: [
        ['icon' => 'fa-solid fa-star', 'title' => 'Metropolitan Centers', 'desc' => 'Prime city districts with high appreciation and active commercial hubs.'],
        ['icon' => 'fa-solid fa-rocket', 'title' => 'Suburban Communities', 'desc' => 'Family-friendly neighborhoods with top schools, parks, and spacious homes.'],
        ['icon' => 'fa-solid fa-plane', 'title' => 'Investment Regions', 'desc' => 'High-yield commercial and residential growth zones with strong rental demand.']
      ];
    @endphp
    <div class="area-cards">
      @foreach($areaCards as $area)
        <div class="area-card-h reveal">
          <div class="area-card-icon"><i class="{{ $area['icon'] ?? 'fa-solid fa-location-dot' }}"></i></div>
          <div class="area-card-body">
            <h3>{{ $area['title'] ?? '' }}</h3>
            <p>{{ $area['desc'] ?? '' }}</p>
          </div>
        </div>
      @endforeach
    </div>
  </div>

  <!-- SPECIALIST SIDEBAR CARD -->
  <div class="about-right">
    <div class="contact-card reveal">
      <div class="contact-card-top">
        <div class="agent-avatar"><i class="fa-solid fa-user-tie"></i></div>
        <div class="agent-info">
          <p>Your {{ $page->country_name }} Specialist</p>
          <p>Gurvinder Singh</p>
        </div>
      </div>
      <div class="card-data-row">
        <span class="card-data-label">Area of Focus</span>
        <span class="card-data-value">{{ $page->agent_focus ?: 'Residential & Commercial Real Estate' }}</span>
      </div>
      <div class="card-data-row">
        <span class="card-data-label">Coverage Area</span>
        <span class="card-data-value">{{ $page->agent_coverage ?: ($page->country_name . ' Region') }}</span>
      </div>
      <div class="card-data-row">
        <span class="card-data-label">Key Cities</span>
        <span class="card-data-value">{{ $page->agent_cities ?: 'Suburban & Metropolitan Hubs' }}</span>
      <div class="card-data-row">
        <span class="card-data-label">Brokerage</span>
        <span class="card-data-value" style="display:inline-flex; align-items:center; gap:6px;">
          <img src="{{ asset('assets/images/whitestag-logo-sm.png') }}" alt="White Stag Realty" style="height:18px; width:auto; vertical-align:middle;">
          White Stag Realty LLC
        </span>
      </div>
      <div class="card-data-row">
        <span class="card-data-label">License</span>
        <span class="card-data-value">{{ $page->agent_license ?: 'Licensed Real Estate Brokerage' }}</span>
      </div>
      <div class="card-data-row">
        <span class="card-data-label">Response Time</span>
        <span class="card-data-value">{{ $page->agent_response ?: 'Within 2 business hours' }}</span>
      </div>
      <div class="card-cta-group">
        <a href="{{ url('/contact') }}" class="card-btn-gold"><i class="fa-regular fa-envelope"></i> Schedule a Consultation</a>
        <a href="tel:317-832-6775" class="card-btn-outline"><i class="fa-solid fa-phone"></i> 317-832-6775</a>
      </div>
    </div>
  </div>
</div></section>

<!-- SERVICES GRID SECTION -->
@php
  $servicesList = $page->services_list ?: [
    ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Property', 'desc' => 'Navigate the market with expert guidance, strong negotiation, and insider access to available listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
    ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Property', 'desc' => 'Expert pricing, professional marketing, and targeted outreach to maximize your sale price and speed.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
    ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Rent-to-Own', 'desc' => 'Find your ideal rental property with flexible lease and lease-purchase options across top communities.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
    ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'Identify high-ROI opportunities backed by real market data and long-term appreciation trajectory.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
  ];
@endphp
<section class="county-services"><div class="services-inner">
  <div class="section-header">
    <span class="eyebrow reveal">{{ $page->services_eyebrow ?: 'Our Services' }}</span>
    <h2 class="section-h2 reveal">{{ $page->services_h2 ?: ('How We Help You in ' . $page->country_name) }}</h2>
    <p class="reveal">{{ $page->services_lead ?: ('Expert full-service real estate support for buyers, sellers, renters, and investors across ' . $page->country_name . '.') }}</p>
  </div>
  <div class="services-grid">
    @foreach($servicesList as $svc)
      <a href="{{ url($svc['link_url'] ?? '/contact') }}" class="svc-card reveal">
        <div class="svc-icon"><i class="{{ $svc['icon'] ?? 'fa-solid fa-house' }}"></i></div>
        <h3>{{ $svc['title'] ?? '' }}</h3>
        <p>{{ $svc['desc'] ?? '' }}</p>
        <span class="svc-link">{{ $svc['link_text'] ?? 'Learn More' }} <i class="fa-solid fa-arrow-right"></i></span>
      </a>
    @endforeach
  </div>
</div></section>

<!-- WHY CHOOSE US / ADVANTAGE SECTION -->
@php
  $whyBadges = $page->why_badges ?: ['Licensed Brokerage', 'Fast Response', 'Multilingual Support'];
  $whyPoints = $page->why_points ?: [
    ['num' => '01', 'title' => 'Deep Local Knowledge', 'desc' => 'Accurate pricing, neighborhood insights, and strategic advantages on every transaction.'],
    ['num' => '02', 'title' => 'Full-Service Representation', 'desc' => 'Every detail managed from initial search to final closing signature.'],
    ['num' => '03', 'title' => 'Transparent Communication', 'desc' => 'Honest advice and regular updates — your best outcome is always our priority.'],
    ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients seamlessly in English, Punjabi, Hindi, and Spanish.']
  ];
@endphp
<section class="county-why"><div class="why-inner">
  <div class="why-left">
    <span class="eyebrow reveal">{{ $page->why_eyebrow ?: 'Why Choose Us' }}</span>
    <h2 class="section-h2 reveal">{{ $page->why_h2 ?: ('The Advantage in ' . $page->country_name) }}</h2>
    <p class="section-lead reveal">{{ $page->why_lead ?: ('Gurvinder Singh brings deep real estate expertise and genuine commitment to every client in ' . $page->country_name . '.') }}</p>
    <div class="why-badge-row reveal">
      @foreach($whyBadges as $badge)
        <span class="why-badge"><i class="fa-solid fa-check"></i> {{ $badge }}</span>
      @endforeach
    </div>
  </div>
  <div class="why-points">
    @foreach($whyPoints as $pt)
      <div class="why-point reveal">
        <div class="why-point-num">{{ $pt['num'] ?? '01' }}</div>
        <div class="why-point-body">
          <h4>{{ $pt['title'] ?? '' }}</h4>
          <p>{{ $pt['desc'] ?? '' }}</p>
        </div>
      </div>
    @endforeach
  </div>
</div></section>

<!-- FREQUENTLY ASKED QUESTIONS (ACCORDION) -->
@php
  $faqsList = $page->faqs_list ?: [
    ['question' => ('How do I find real estate for sale in ' . $page->country_name . '?'), 'answer' => ('You can find the best real estate options by contacting Gurvinder Singh at 317-832-6775 or submitting an enquiry to receive vetted listings.')],
    ['question' => ('Is property investment profitable in ' . $page->country_name . '?'), 'answer' => ($page->country_name . ' offers robust rental demand and long-term capital appreciation, making it ideal for property investors.')],
    ['question' => 'How can I schedule a property consultation?', 'answer' => 'Simply click "Schedule a Consultation" or call 317-832-6775 to arrange an in-person or virtual consultation with Gurvinder.']
  ];
@endphp
<section class="county-faq"><div class="faq-inner">
  <div class="section-header">
    <span class="eyebrow reveal">FAQ</span>
    <h2 class="section-h2 reveal">Common Questions About {{ $page->country_name }}</h2>
  </div>
  <div class="faq-list">
    @foreach($faqsList as $index => $faq)
      <div class="faq-item {{ $index === 0 ? 'open' : '' }}">
        <div class="faq-q">
          {{ $faq['question'] ?? '' }}
          <span class="faq-icon"><i class="fa-solid fa-plus"></i></span>
        </div>
        <p class="faq-a">{{ $faq['answer'] ?? '' }}</p>
      </div>
    @endforeach
  </div>
</div></section>

<!-- CALL TO ACTION (CTA) SECTION -->
<section class="county-cta"><div class="cta-inner">
  <span class="eyebrow reveal">{{ $page->cta_eyebrow ?: 'Ready to Get Started?' }}</span>
  <h2 class="reveal">{{ $page->cta_h2 ?: ('Find Your Perfect Property in ' . $page->country_name) }}</h2>
  <p class="reveal">{{ $page->cta_desc ?: 'Connect with Gurvinder Singh today for a confidential, no-obligation consultation. Buying, selling, or investing — we are ready to guide you.' }}</p>
  <div class="cta-btns reveal">
    <a href="tel:317-832-6775" class="cta-btn-primary"><i class="fa-solid fa-phone"></i> Call 317-832-6775</a>
    <a href="{{ url('/contact') }}" class="cta-btn-outline"><i class="fa-regular fa-envelope"></i> Send a Message</a>
  </div>
</div></section>

@include('footer')
@include('script')
<script>
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = this.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i){ i.classList.remove('open'); });
      if(!isOpen) item.classList.add('open');
    });
  });
</script>
</body>
</html>
