<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>About Gurvinder Singh – Indiana Real Estate Expert | Sell With Gurvinder</title>
  <meta name="description" content="Meet Gurvinder Singh – a fully licensed Indiana real estate agent with 5 star reviews helping Hoosiers buy, sell, rent, and invest across Central Indiana.">
  <meta name="keywords" content="Indiana real estate agent, Gurvinder Singh realtor, Sell With Gurvinder, real estate agent Indiana, buy house Indiana, sell house Indiana">
  <meta name="google-site-verification" content="aa007afa1c8f4bb5" />
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:title" content="About Gurvinder Singh – Indiana Real Estate Expert | Sell With Gurvinder">
  <meta property="og:description" content="Meet Gurvinder Singh – a fully licensed Indiana real estate agent with 5 star reviews helping clients buy, sell, and invest across Central Indiana.">
  <meta property="og:url" content="https://www.sellwithgurvinder.com/about">
  <meta property="og:site_name" content="Sell With Gurvinder">
  @include('link')
</head>
<body>

@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/swg1.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">About Us</span>
    <h1 class="page-hero-title">Your Trusted Partner in<br>Indiana Real Estate</h1>
    <p class="page-hero-sub">Get to know Gurvinder Singh, a dedicated real estate professional with 5 star reviews helping families, buyers, and investors navigate the Central Indiana property market with absolute confidence.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>About</span>
    </div>
  </div>
</section>

<!-- ============ ABOUT INTRO ============ -->
<section class="about">
  <div class="section-inner about-grid">
    <div class="about-visual reveal">
      <div class="about-frame">
        <div class="about-portrait">
          <img src="{{ asset('assets/images/Person-5.jpeg') }}" alt="Gurvinder Singh – Indiana Real Estate Agent">
        </div>
        <div class="about-badge">
          <span class="about-badge-num">5★</span>
          <span class="about-badge-label">5 Star Reviews</span>
        </div>
      </div>
    </div>

    <div class="about-copy reveal">
      <span class="section-eyebrow">About Gurvinder</span>
      <h2 class="section-title">Sell With Gurvinder —<br>Indiana's Dedicated Agent</h2>
      <p>I’m Gurvinder Singh who is behind this platform. With a great experience in the real estate industry, I bring a focused approach to helping individuals and families buy, sell, rent, and invest in real estate across Indiana.</p>
      <blockquote style="font-family:var(--font-display); font-size:1.15rem; font-style:italic; color:var(--clay); border-left:3px solid var(--clay); padding-left:20px; margin:24px 0; line-height:1.6;">
        "For me, real estate isn’t just about closing deals—it’s about opening doors to new beginnings and lasting relationships."
      </blockquote>
      <p>Whether you're buying your first home, selling a property you've loved for decades, searching for the right rental, or building a real estate portfolio, I bring the same thing to every deal: straight answers, steady communication, and a plan built around you.</p>
      <p>Proudly serving Central Indiana, I am fully licensed to operate throughout the entire state. Whether you're looking for houses for sale in America, homes for sale near me, or commercial real estate, I have the expertise and network to help.</p>
      <p>No mass-agency treatment. No vanishing after the signature. Just a Hoosier who picks up the phone.</p>

      <div class="about-brokerage-card" style="margin:24px 0; padding:18px 22px; background:#fff; border-radius:16px; border:1px solid rgba(201,168,76,0.3); display:flex; align-items:center; gap:20px; box-shadow:0 6px 20px rgba(28,18,9,0.04);">
        <a href="https://whitestagrealty.com" target="_blank" rel="noopener noreferrer">
          <img src="{{ asset('assets/images/whitestag-logo-sm.png') }}" alt="White Stag Realty LLC" style="height:54px; width:auto; object-fit:contain; display:block;">
        </a>
        <div>
          <span style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--clay); font-weight:700; display:block; margin-bottom:2px;">Brokerage Affiliation</span>
          <strong style="color:var(--pine); font-size:1.05rem; display:block;">White Stag Realty, LLC</strong>
          <span style="font-size:0.86rem; color:var(--ink-soft); line-height:1.4; display:block;">White Stag Realty is licensed to practice in Indiana. Full-service brokerage serving Central Indiana.</span>
        </div>
      </div>

      <div class="about-languages">
        <span class="languages-label">Se habla español &middot; ਪੰਜਾਬੀ &middot; हिंदी &middot; Kreyòl &middot; မြန်မာ</span>
        <p>Translators available in Haitian Creole, Hindi, Myanmar (Burmese), Punjabi (Gurmukhi), and Spanish — because every Hoosier deserves a clear conversation about their next move.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ WHAT WE OFFER ============ -->
<section class="what-we-offer" style="padding: 80px 0;">
  <div class="section-inner">
    <div class="section-head center reveal">
      <span class="section-eyebrow">Services</span>
      <h2 class="section-title">What We Offer</h2>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:24px;">
      <div class="county-service-card reveal">
        <div class="county-service-icon">🏠</div>
        <h3>Buying</h3>
        <p>Expert guidance to find the right property — first-time buyers to seasoned investors. We simplify the search and secure the best deal.</p>
        <a href="{{ url('/buy1') }}" class="btn btn-primary" style="margin-top:16px; padding:10px 20px; font-size:0.85rem;">Buy →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">💰</div>
        <h3>Selling</h3>
        <p>Strategic marketing, pricing expertise, and professional listings built for Indiana's competitive market — maximum value, no guesswork.</p>
        <a href="{{ url('/contact') }}" class="btn btn-primary" style="margin-top:16px; padding:10px 20px; font-size:0.85rem;">Sell →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">🏘️</div>
        <h3>Renting</h3>
        <p>Comprehensive rental support including rent-to-own options — move in now, buy later on clear, agreed terms. Residential and commercial.</p>
        <a href="{{ url('/contact') }}" class="btn btn-primary" style="margin-top:16px; padding:10px 20px; font-size:0.85rem;">Rent →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">📈</div>
        <h3>Investing</h3>
        <p>Drawing on my own investment experience, I identify high-potential properties backed by market analysis and ROI estimates.</p>
        <a href="{{ url('/contact') }}" class="btn btn-primary" style="margin-top:16px; padding:10px 20px; font-size:0.85rem;">Invest →</a>
      </div>
    </div>
  </div>
</section>

<!-- ============ WHY CHOOSE ME ============ -->
<section style="padding: 100px 0; background: var(--limestone-dim);">
  <div class="section-inner">
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:70px; align-items:center;">
      <div class="reveal">
        <span class="section-eyebrow">Why Choose Me</span>
        <h2 class="section-title">Real estate handled<br>the right way.</h2>
        <p style="font-size:1.05rem; color:var(--ink-soft); margin:20px 0 28px; line-height:1.7;">Clients choose to work with me because I bring a combination of local expertise, personal dedication, and a transparent approach to every transaction. Unlike larger agencies where you might feel like just another file, I provide personalized attention to each client. Every deal is a partnership, and your success is my success.</p>
        <p style="font-size:0.97rem; color:var(--ink-soft); line-height:1.7; margin-bottom:36px;">My clients value the professionalism, prompt communication, and honest advice I provide throughout the process. Whether it’s negotiating a better price, providing realistic expectations, or recommending trusted service providers, I go the extra mile because I care about your experience—not just the outcome.</p>
        <a href="{{ url('/contact') }}" class="btn btn-primary">Let's Talk →</a>
      </div>
      <div class="reveal">
        <div class="about-portrait" style="border-radius:20px; overflow:hidden; box-shadow:0 30px 60px -20px rgba(28,43,34,0.25);">
          <img src="{{ asset('assets/images/swg6.jpg') }}" alt="Indiana Real Estate" style="width:100%; display:block;">
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ COMMITMENT LIST ============ -->
<section class="commitment-list">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow light">My Commitment</span>
      <h2 class="section-title light" style="color:var(--limestone)!important;">What I bring to every deal.</h2>
    </div>
    <div class="commit-grid">
      <div class="commit-item reveal">
        <div class="commit-icon">🎯</div>
        <h4>Tailored Strategy</h4>
        <p>Every client gets a custom plan aligned with their unique goals, timeline, and budget.</p>
      </div>
      <div class="commit-item reveal">
        <div class="commit-icon">📊</div>
        <h4>Market Insights</h4>
        <p>Market insights on houses for sale in America and apartments for sale across all 9 Indiana counties.</p>
      </div>
      <div class="commit-item reveal">
        <div class="commit-icon">🏦</div>
        <h4>Bank Partnerships</h4>
        <p>Direct lender relationships that streamline mortgage pre-approval and financing.</p>
      </div>
      <div class="commit-item reveal">
        <div class="commit-icon">✅</div>
        <h4>Stress-Free Closings</h4>
        <p>Handling paperwork, inspections, and negotiations — start to finish, no surprises.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ CTA BAND ============ -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Ready to work with Indiana's<br>most dedicated real estate agent?</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call 317-832-6775</a>
      <a href="{{ url('/contact') }}" class="btn btn-outline-light btn-lg">Get In Touch</a>
    </div>
  </div>
</section>

@include('footer')
@include('script')
</body>
</html>
