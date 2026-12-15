<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Homes for Sale in Marion | Houses & Marion Real Estate Listings</title>
  <meta name="description" content="Discover top homes for sale in Marion. Search houses for sale in Marion, property for sale in Marion, affordable homes for sale in Marion, new homes for sale in Marion, and complete Marion real estate listings.">
  <meta name="keywords" content="Homes for Sale in Marion, Houses for Sale in Marion, Property for Sale in Marion, Affordable Homes for Sale in Marion, New Homes for Sale in Marion, Marion Real Estate Listings, apartments for rent Marion, rentals in Marion, homes for sale in Marion landing, real estate in Marion county Indiana">
  @include('link')
  <style>
.county-hero { position:relative; min-height:85vh; display:flex; align-items:center; background-image:url('{{ asset("assets/images/marion.webp") }}'); background-size:cover; background-position:center; overflow:hidden; }
.county-hero::before { content:''; position:absolute; inset:0; background:linear-gradient(170deg,rgba(10,8,5,0.25) 0%,rgba(10,8,5,0.40) 40%,rgba(10,8,5,0.85) 100%); }
.county-hero-content { position:relative; z-index:2; width:100%; padding:140px 0 60px; }
.county-hero-inner { max-width:1180px; margin:0 auto; padding:0 40px; display:grid; grid-template-columns:1fr 380px; gap:60px; align-items:flex-end; }
.hero-crumb { display:flex; align-items:center; gap:8px; font-size:0.78rem; color:rgba(255,255,255,0.55); margin-bottom:20px; letter-spacing:0.03em; }
.hero-crumb a { color:rgba(255,255,255,0.65); text-decoration:none; transition:color 0.2s; }
.hero-crumb a:hover { color:#C9A84C; }
.hero-crumb i { font-size:0.6rem; }
.hero-tag { display:inline-block; background:rgba(201,168,76,0.2); border:1px solid rgba(201,168,76,0.5); color:#C9A84C; font-size:0.7rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; padding:6px 14px; border-radius:4px; margin-bottom:22px; }
.county-hero h1 { font-family:'Fraunces',Georgia,serif; font-size:clamp(2rem,4.5vw,3.6rem); font-weight:700; color:#fff; line-height:1.12; margin-bottom:20px; letter-spacing:-0.01em; }
.county-hero-desc { font-size:1.05rem; color:rgba(255,255,255,0.75); line-height:1.8; margin-bottom:36px; max-width:580px; }
.hero-btns { display:flex; gap:14px; flex-wrap:wrap; }
.hero-btn-primary { background:#C9A84C; color:#1C1209; font-weight:700; font-size:0.9rem; padding:14px 28px; border-radius:8px; text-decoration:none; transition:background 0.2s,transform 0.2s; display:inline-flex; align-items:center; gap:8px; }
.hero-btn-primary:hover { background:#d4b55e; transform:translateY(-2px); }
.hero-btn-ghost { background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.28); color:#fff; font-weight:600; font-size:0.9rem; padding:14px 24px; border-radius:8px; text-decoration:none; backdrop-filter:blur(8px); transition:all 0.2s; display:inline-flex; align-items:center; gap:8px; }
.hero-btn-ghost:hover { border-color:#C9A84C; color:#C9A84C; }
.hero-stats-card { background:rgba(255,255,255,0.08); backdrop-filter:blur(20px); border:1px solid rgba(255,255,255,0.15); border-radius:20px; padding:32px; display:grid; grid-template-columns:1fr 1fr; gap:1px; overflow:hidden; }
.hero-stat-item { padding:22px 20px; text-align:center; background:rgba(255,255,255,0.05); transition:background 0.2s; }
.hero-stat-item:hover { background:rgba(201,168,76,0.1); }
.hero-stat-num { display:block; font-family:'Fraunces',Georgia,serif; font-size:1.9rem; font-weight:700; color:#C9A84C; line-height:1; margin-bottom:6px; }
.hero-stat-lbl { font-size:0.68rem; color:rgba(255,255,255,0.58); text-transform:uppercase; letter-spacing:0.1em; font-weight:600; }
.county-strip { background:#1C1209; padding:0; overflow:hidden; }
.county-strip-inner { max-width:1180px; margin:0 auto; padding:0 40px; display:grid; grid-template-columns:repeat(4,1fr); }
.strip-item { display:flex; align-items:center; gap:16px; padding:28px 24px; border-right:1px solid rgba(255,255,255,0.07); transition:background 0.2s; }
.strip-item:last-child { border-right:none; }
.strip-item:hover { background:rgba(201,168,76,0.06); }
.strip-icon { width:42px; height:42px; background:rgba(201,168,76,0.12); border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.strip-icon i { color:#C9A84C; font-size:1rem; }
.strip-text strong { display:block; color:#fff; font-size:0.88rem; font-weight:700; margin-bottom:3px; }
.strip-text span { color:rgba(255,255,255,0.48); font-size:0.76rem; }
.county-about { padding:100px 0; background:#FAF8F3; }
.about-inner { max-width:1180px; margin:0 auto; padding:0 40px; display:grid; grid-template-columns:1fr 440px; gap:80px; align-items:start; }
.eyebrow { display:inline-flex; align-items:center; gap:8px; font-size:0.72rem; font-weight:700; letter-spacing:0.13em; text-transform:uppercase; color:#C9A84C; margin-bottom:16px; }
.eyebrow::before { content:''; width:24px; height:2px; background:#C9A84C; border-radius:2px; }
.section-h2 { font-family:'Fraunces',Georgia,serif; font-size:clamp(1.8rem,3vw,2.6rem); font-weight:700; color:#1C1209; line-height:1.2; margin-bottom:20px; letter-spacing:-0.01em; }
.section-lead { font-size:1.05rem; color:rgba(28,18,9,0.65); line-height:1.85; margin-bottom:40px; }
.area-cards { display:flex; flex-direction:column; gap:16px; }
.area-card-h { display:flex; align-items:flex-start; gap:18px; background:#fff; border:1px solid rgba(0,0,0,0.07); border-radius:16px; padding:24px; transition:all 0.25s; }
.area-card-h:hover { border-color:rgba(201,168,76,0.4); box-shadow:0 8px 32px rgba(0,0,0,0.07); transform:translateX(4px); }
.area-card-icon { width:46px; height:46px; background:#F5E6C0; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.area-card-icon i { color:#A88230; font-size:1.05rem; }
.area-card-body h3 { font-size:0.98rem; font-weight:700; color:#1C1209; margin-bottom:5px; }
.area-card-body p { font-size:0.86rem; color:rgba(28,18,9,0.6); line-height:1.65; margin:0; }
.contact-card { background:#1C1209; border-radius:24px; padding:40px; position:sticky; top:100px; }
.contact-card-top { display:flex; align-items:center; gap:14px; margin-bottom:28px; padding-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.08); }
.agent-avatar { width:52px; height:52px; background:rgba(201,168,76,0.18); border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.agent-avatar i { color:#C9A84C; font-size:1.2rem; }
.agent-info p:first-child { font-size:0.68rem; color:#C9A84C; text-transform:uppercase; letter-spacing:0.1em; font-weight:700; margin-bottom:3px; }
.agent-info p:last-child { font-size:1rem; font-weight:700; color:#fff; }
.card-data-row { padding:14px 0; border-bottom:1px solid rgba(255,255,255,0.06); display:flex; flex-direction:column; gap:4px; }
.card-data-row:last-of-type { border-bottom:none; }
.card-data-label { font-size:0.65rem; color:#C9A84C; text-transform:uppercase; letter-spacing:0.1em; font-weight:700; }
.card-data-value { font-size:0.9rem; color:rgba(255,255,255,0.85); font-weight:500; }
.card-cta-group { margin-top:28px; display:flex; flex-direction:column; gap:10px; }
.card-btn-gold { display:flex; align-items:center; justify-content:center; gap:8px; background:#C9A84C; color:#1C1209; font-weight:700; font-size:0.9rem; padding:14px 20px; border-radius:10px; text-decoration:none; transition:background 0.2s; }
.card-btn-gold:hover { background:#d4b55e; }
.card-btn-outline { display:flex; align-items:center; justify-content:center; gap:8px; background:transparent; border:1.5px solid rgba(255,255,255,0.2); color:rgba(255,255,255,0.8); font-weight:600; font-size:0.9rem; padding:13px 20px; border-radius:10px; text-decoration:none; transition:all 0.2s; }
.card-btn-outline:hover { border-color:#C9A84C; color:#C9A84C; }
.county-services { padding:100px 0; background:#fff; }
.services-inner { max-width:1180px; margin:0 auto; padding:0 40px; }
.section-header { text-align:center; margin-bottom:60px; }
.section-header .eyebrow { justify-content:center; }
.section-header .eyebrow::before { display:none; }
.section-header .section-h2 { margin-bottom:12px; }
.section-header p { font-size:1rem; color:rgba(28,18,9,0.6); max-width:520px; margin:0 auto; line-height:1.75; }
.services-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:24px; }
.svc-card { display:flex; flex-direction:column; background:#FAF8F3; border:1px solid rgba(0,0,0,0.07); border-radius:20px; padding:36px; text-decoration:none; transition:all 0.28s; position:relative; overflow:hidden; }
.svc-card::after { content:''; position:absolute; bottom:0; left:0; right:0; height:3px; background:linear-gradient(90deg,#C9A84C,#d4b55e); transform:scaleX(0); transform-origin:left; transition:transform 0.3s; }
.svc-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(0,0,0,0.09); border-color:rgba(201,168,76,0.25); }
.svc-card:hover::after { transform:scaleX(1); }
.svc-icon { width:56px; height:56px; background:rgba(201,168,76,0.12); border-radius:14px; display:flex; align-items:center; justify-content:center; margin-bottom:24px; }
.svc-icon i { color:#A88230; font-size:1.3rem; }
.svc-card h3 { font-size:1.1rem; font-weight:700; color:#1C1209; margin-bottom:10px; }
.svc-card p { font-size:0.9rem; color:rgba(28,18,9,0.6); line-height:1.7; margin-bottom:24px; flex:1; }
.svc-link { display:inline-flex; align-items:center; gap:6px; font-size:0.82rem; font-weight:700; color:#A88230; text-decoration:none; }
.svc-link i { font-size:0.7rem; transition:transform 0.2s; }
.svc-card:hover .svc-link i { transform:translateX(4px); }
.county-why { padding:100px 0; background:#FAF8F3; }
.why-inner { max-width:1180px; margin:0 auto; padding:0 40px; display:grid; grid-template-columns:400px 1fr; gap:80px; align-items:center; }
.why-left .section-lead { margin-bottom:32px; }
.why-badge-row { display:flex; gap:12px; flex-wrap:wrap; }
.why-badge { display:inline-flex; align-items:center; gap:6px; background:#1C1209; color:rgba(255,255,255,0.85); font-size:0.78rem; font-weight:600; padding:8px 14px; border-radius:6px; }
.why-badge i { color:#C9A84C; font-size:0.75rem; }
.why-points { display:flex; flex-direction:column; gap:20px; }
.why-point { display:flex; align-items:flex-start; gap:18px; background:#fff; border:1px solid rgba(0,0,0,0.06); border-radius:16px; padding:24px; transition:all 0.25s; }
.why-point:hover { border-color:rgba(201,168,76,0.3); box-shadow:0 6px 24px rgba(0,0,0,0.06); }
.why-point-num { width:40px; height:40px; background:#F5E6C0; border-radius:10px; display:flex; align-items:center; justify-content:center; font-family:'Fraunces',Georgia,serif; font-size:1rem; font-weight:700; color:#A88230; flex-shrink:0; }
.why-point-body h4 { font-size:0.95rem; font-weight:700; color:#1C1209; margin-bottom:5px; }
.why-point-body p { font-size:0.85rem; color:rgba(28,18,9,0.6); line-height:1.65; margin:0; }
.county-faq { padding:100px 0; background:#fff; }
.faq-inner { max-width:800px; margin:0 auto; padding:0 40px; }
.faq-list { margin-top:50px; }
.faq-item { border-bottom:1px solid rgba(0,0,0,0.08); }
.faq-item:first-child { border-top:1px solid rgba(0,0,0,0.08); }
.faq-q { display:flex; align-items:center; justify-content:space-between; gap:20px; padding:22px 0; font-size:1rem; font-weight:700; color:#1C1209; cursor:pointer; user-select:none; transition:color 0.2s; }
.faq-q:hover { color:#A88230; }
.faq-icon { width:30px; height:30px; background:#FAF8F3; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:background 0.2s; }
.faq-icon i { font-size:0.75rem; color:#A88230; transition:transform 0.3s; }
.faq-item.open .faq-icon { background:#F5E6C0; }
.faq-item.open .faq-icon i { transform:rotate(45deg); }
.faq-a { font-size:0.93rem; color:rgba(28,18,9,0.65); line-height:1.8; padding:0 40px 22px 0; display:none; }
.faq-item.open .faq-a { display:block; }
.county-cta { padding:100px 0; background:#1C1209; position:relative; overflow:hidden; }
.county-cta::before { content:''; position:absolute; top:-60px; right:-60px; width:400px; height:400px; background:radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%); pointer-events:none; }
.cta-inner { max-width:700px; margin:0 auto; padding:0 40px; text-align:center; position:relative; z-index:1; }
.cta-inner .eyebrow { justify-content:center; color:rgba(201,168,76,0.85); }
.cta-inner .eyebrow::before { background:rgba(201,168,76,0.6); }
.cta-inner h2 { font-family:'Fraunces',Georgia,serif; font-size:clamp(1.8rem,3.5vw,2.8rem); font-weight:700; color:#fff; line-height:1.2; margin-bottom:16px; letter-spacing:-0.01em; }
.cta-inner p { font-size:1rem; color:rgba(255,255,255,0.6); line-height:1.75; margin-bottom:40px; }
.cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
.cta-btn-primary { background:#C9A84C; color:#1C1209; font-weight:700; font-size:0.95rem; padding:16px 32px; border-radius:8px; text-decoration:none; display:inline-flex; align-items:center; gap:8px; transition:background 0.2s,transform 0.2s; }
.cta-btn-primary:hover { background:#d4b55e; transform:translateY(-2px); }
.cta-btn-outline { background:transparent; border:1.5px solid rgba(255,255,255,0.2); color:rgba(255,255,255,0.85); font-weight:600; font-size:0.95rem; padding:16px 28px; border-radius:8px; text-decoration:none; display:inline-flex; align-items:center; gap:8px; transition:all 0.2s; }
.cta-btn-outline:hover { border-color:#C9A84C; color:#C9A84C; }
@media (max-width:1024px) { .county-hero-inner { grid-template-columns:1fr; gap:40px; } .hero-stats-card { display:none; } .about-inner { grid-template-columns:1fr; } .contact-card { position:static; } .why-inner { grid-template-columns:1fr; gap:50px; } }
@media (max-width:768px) { .county-strip-inner { grid-template-columns:repeat(2,1fr); } .strip-item { border-right:none; border-bottom:1px solid rgba(255,255,255,0.07); } .strip-item:nth-child(odd) { border-right:1px solid rgba(255,255,255,0.07); } .services-grid { grid-template-columns:1fr; } .county-hero-inner,.about-inner,.services-inner,.why-inner,.faq-inner,.cta-inner { padding:0 20px; } .county-hero-content { padding:140px 0 60px; } }
  </style>
</head>
<body>
@include('header')

<section class="county-hero">
  <div class="county-hero-content">
    <div class="county-hero-inner">
      <div class="hero-left reveal">
        <div class="hero-crumb"><a href="{{ url('/') }}">Home</a><i class="fa-solid fa-chevron-right"></i><span>Marion County</span></div>
        <span class="hero-tag">Real Estate &nbsp;·&nbsp; Indiana</span>
        <h1>Real Estate &amp; Homes for Sale in Marion County Indiana</h1>
        <p class="county-hero-desc">Explore premier real estate in Marion County Indiana. Whether you are searching for homes for sale in Marion, houses for sale in Marion, homes for sale in Marion Landing, apartments for rent Marion, or prime property for sale in Marion, Gurvinder Singh delivers expert local representation.</p>
        <div class="hero-btns">
          <a href="{{ url('/contact') }}" class="hero-btn-primary"><i class="fa-regular fa-calendar-check"></i> Schedule a Consultation</a>
          <a href="tel:317-832-6775" class="hero-btn-ghost"><i class="fa-solid fa-phone"></i> 317-832-6775</a>
        </div>
      </div>
      <div class="hero-stats-card reveal">
        <div class="hero-stat-item"><span class="hero-stat-num">978K</span><span class="hero-stat-lbl">County Population</span></div>
        <div class="hero-stat-item"><span class="hero-stat-num">#1</span><span class="hero-stat-lbl">Largest County</span></div>
        <div class="hero-stat-item"><span class="hero-stat-num">$215K</span><span class="hero-stat-lbl">Median Home Price</span></div>
        <div class="hero-stat-item"><span class="hero-stat-num">500+</span><span class="hero-stat-lbl">Neighborhoods</span></div>
      </div>
    </div>
  </div>
</section>

<div class="county-strip">
  <div class="county-strip-inner">
    <div class="strip-item"><div class="strip-icon"><i class="fa-solid fa-city"></i></div><div class="strip-text"><strong>Urban City Center</strong><span>Condos, lofts &amp; walkable living</span></div></div>
    <div class="strip-item"><div class="strip-icon"><i class="fa-solid fa-graduation-cap"></i></div><div class="strip-text"><strong>Major Universities</strong><span>IUPUI, Butler, Marian</span></div></div>
    <div class="strip-item"><div class="strip-icon"><i class="fa-solid fa-briefcase"></i></div><div class="strip-text"><strong>Economic Hub</strong><span>Fortune 500 employers</span></div></div>
    <div class="strip-item"><div class="strip-icon"><i class="fa-solid fa-map-location-dot"></i></div><div class="strip-text"><strong>Diverse Neighborhoods</strong><span>Broad Ripple to Warren</span></div></div>
  </div>
</div>

<section class="county-about">
  <div class="about-inner">
    <div class="about-left">
      <span class="eyebrow reveal">About Marion County</span>
      <h2 class="section-h2 reveal">Indiana's Most Dynamic Real Estate Market</h2>
      <p class="section-lead reveal">As the heart of Indiana, Marion County offers the widest variety of real estate anywhere in the state. Urban professionals seek high-rise condos downtown; growing families settle into established neighborhoods; investors target multi-family properties with strong rental demand.</p>
    <p class="reveal" style="font-size:0.95rem; color:rgba(28,18,9,0.6); line-height:1.75; margin-top:16px;">Searching for the perfect place in Marion? Whether you're exploring homes for sale in Marion, browsing houses for sale in Marion, considering homes for sale in Marion Landing, or looking for apartments for rent Marion and other rentals in Marion, you need trusted guidance and local expertise to make the right move.</p>
      <div class="area-cards">
        <div class="area-card-h reveal"><div class="area-card-icon"><i class="fa-solid fa-building"></i></div><div class="area-card-body"><h3>Downtown Indianapolis</h3><p>Urban condos, lofts, and walkable lifestyle properties near Mass Ave, Fountain Square, and the Cultural Trail.</p></div></div>
        <div class="area-card-h reveal"><div class="area-card-icon"><i class="fa-solid fa-tree"></i></div><div class="area-card-body"><h3>Broad Ripple &amp; Meridian</h3><p>Established midtown neighborhoods with character homes, strong resale values, and vibrant local culture.</p></div></div>
        <div class="area-card-h reveal"><div class="area-card-icon"><i class="fa-solid fa-house"></i></div><div class="area-card-body"><h3>Beech Grove &amp; Warren</h3><p>Affordable starter homes and investment properties with solid rental demand and suburban convenience.</p></div></div>
      </div>
    </div>
    <div class="about-right">
      <div class="contact-card reveal">
        <div class="contact-card-top"><div class="agent-avatar"><i class="fa-solid fa-user-tie"></i></div><div class="agent-info"><p>Your County Specialist</p><p>Gurvinder Singh</p></div></div>
        <div class="card-data-row"><span class="card-data-label">Area of Focus</span><span class="card-data-value">Residential &amp; Investment Real Estate</span></div>
        <div class="card-data-row"><span class="card-data-label">Coverage Area</span><span class="card-data-value">Marion County, Indiana</span></div>
        <div class="card-data-row"><span class="card-data-label">Key Areas</span><span class="card-data-value">Indianapolis · Broad Ripple · Beech Grove</span></div>
        <div class="card-data-row"><span class="card-data-label">License</span><span class="card-data-value">Licensed Statewide — Indiana</span></div>
        <div class="card-data-row"><span class="card-data-label">Response Time</span><span class="card-data-value">Within 2 business hours</span></div>
        <div class="card-cta-group"><a href="{{ url('/contact') }}" class="card-btn-gold"><i class="fa-regular fa-envelope"></i> Schedule a Consultation</a><a href="tel:317-832-6775" class="card-btn-outline"><i class="fa-solid fa-phone"></i> 317-832-6775</a></div>
      </div>
    </div>
  </div>
</section>

<section class="county-services">
  <div class="services-inner">
    <div class="section-header"><span class="eyebrow reveal">Our Services</span><h2 class="section-h2 reveal">How We Help You in Marion County</h2><p class="reveal">Expert real estate services for buyers, sellers, renters, and investors across all of Marion County's diverse neighborhoods.</p></div>
    <div class="services-grid">
      <a href="{{ url('/buy1') }}" class="svc-card reveal"><div class="svc-icon"><i class="fa-solid fa-magnifying-glass-location"></i></div><h3>Buying a Home</h3><p>From first showings to closing day, Gurvinder guides every step of your Marion County home purchase with insider market knowledge.</p><span class="svc-link">Explore Buying <i class="fa-solid fa-arrow-right"></i></span></a>
      <a href="{{ url('/contact') }}" class="svc-card reveal"><div class="svc-icon"><i class="fa-solid fa-tag"></i></div><h3>Selling Your Home</h3><p>Maximum exposure, professional staging guidance, and expert pricing strategy for your Marion County property.</p><span class="svc-link">Start Selling <i class="fa-solid fa-arrow-right"></i></span></a>
      <a href="{{ url('/contact') }}" class="svc-card reveal"><div class="svc-icon"><i class="fa-solid fa-key"></i></div><h3>Renting &amp; Rent-to-Own</h3><p>Find the right rental or lease-purchase arrangement with flexibility in Indianapolis and surrounding areas.</p><span class="svc-link">View Rentals <i class="fa-solid fa-arrow-right"></i></span></a>
      <a href="{{ url('/contact') }}" class="svc-card reveal"><div class="svc-icon"><i class="fa-solid fa-building-columns"></i></div><h3>Investment Properties</h3><p>Multi-family, rental, and flip opportunities with detailed ROI analysis for Marion County investors.</p><span class="svc-link">Invest Smarter <i class="fa-solid fa-arrow-right"></i></span></a>
    </div>
  </div>
</section>

<section class="county-why">
  <div class="why-inner">
    <div class="why-left"><span class="eyebrow reveal">Why Choose Us</span><h2 class="section-h2 reveal">Experience the Difference of Local Expertise</h2><p class="section-lead reveal">Gurvinder Singh brings years of hands-on experience in Marion County's competitive real estate market — giving you real advantages at every stage.</p><div class="why-badge-row reveal"><span class="why-badge"><i class="fa-solid fa-check"></i> Licensed in Indiana</span><span class="why-badge"><i class="fa-solid fa-check"></i> Fast Response</span><span class="why-badge"><i class="fa-solid fa-check"></i> Bilingual</span></div></div>
    <div class="why-points">
      <div class="why-point reveal"><div class="why-point-num">01</div><div class="why-point-body"><h4>Deep Local Knowledge</h4><p>Years of Marion County experience means accurate pricing, neighborhood insight, and strategic advantages on every transaction.</p></div></div>
      <div class="why-point reveal"><div class="why-point-num">02</div><div class="why-point-body"><h4>Full-Service Representation</h4><p>From your first search to final signatures, every detail is managed so you can focus on your goals, not the paperwork.</p></div></div>
      <div class="why-point reveal"><div class="why-point-num">03</div><div class="why-point-body"><h4>Transparent Communication</h4><p>Honest advice, regular updates, and clear explanations — not sales pressure. Your best outcome is always the priority.</p></div></div>
      <div class="why-point reveal"><div class="why-point-num">04</div><div class="why-point-body"><h4>Multilingual Support</h4><p>Serving buyers and sellers in English, Spanish, Hindi, and Punjabi — clear communication in your own language.</p></div></div>
    </div>
  </div>
</section>

<section class="county-faq">
  <div class="faq-inner">
    <div class="section-header"><span class="eyebrow reveal">FAQ</span><h2 class="section-h2 reveal">Common Questions About Marion County</h2></div>
    <div class="faq-list">
      <div class="faq-item open"><div class="faq-q">Where can I find homes for sale in Marion?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">You can explore updated homes for sale in Marion through a local real estate expert for the latest listings and pricing insights.</p></div>
      <div class="faq-item"><div class="faq-q">Are there affordable houses for sale in Marion?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">Yes, there are houses for sale in Marion available in various price ranges to suit different budgets and needs.</p></div>
      <div class="faq-item"><div class="faq-q">What options are available for apartments for rent Marion?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">Apartments for rent Marion include studios, family units, and modern apartments in convenient locations.</p></div>
      <div class="faq-item"><div class="faq-q">How do I find reliable rentals in Marion?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">Working with a local agent helps you quickly find verified rentals in Marion that match your budget and preferences.</p></div>
      <div class="faq-item"><div class="faq-q">Why choose homes for sale in Marion Landing?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">Homes for sale in Marion Landing are popular for their peaceful surroundings and strong property value.</p></div>
      <div class="faq-item"><div class="faq-q">Is Property for sale in Marion a good investment?<span class="faq-icon"><i class="fa-solid fa-plus"></i></span></div><p class="faq-a">Property for sale in Marion offers solid growth potential and attractive long-term investment opportunities.</p></div>
    </div>
  </div>
</section>

<section class="county-cta">
  <div class="cta-inner">
    <span class="eyebrow reveal">Ready to Get Started?</span>
    <h2 class="reveal">Find Your Perfect Property in Marion County</h2>
    <p class="reveal">Connect with Gurvinder Singh today for a no-obligation consultation. Buying, selling, or investing — we are ready to help.</p>
    <div class="cta-btns reveal"><a href="tel:317-832-6775" class="cta-btn-primary"><i class="fa-solid fa-phone"></i> Call 317-832-6775</a><a href="{{ url('/contact') }}" class="cta-btn-outline"><i class="fa-regular fa-envelope"></i> Send a Message</a></div>
  </div>
</section>

@include('footer')
@include('script')
<script>document.querySelectorAll('.faq-q').forEach(function(q){q.addEventListener('click',function(){var item=this.parentElement;var isOpen=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});if(!isOpen)item.classList.add('open');});});</script>
</body>
</html>
