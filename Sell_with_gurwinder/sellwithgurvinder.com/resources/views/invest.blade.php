<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invest in Indiana Real Estate | Sell With Gurvinder</title>
  <meta name="description" content="Build wealth through Indiana real estate investments. Commercial listings, fix-and-flips, and multi-family rental analysis from expert Gurvinder Singh.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/lovable/invest.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Real Estate Services</span>
    <h1 class="page-hero-title">Real Estate Investment</h1>
    <p class="page-hero-sub">Maximize your ROI. Partner with Indiana's real estate investment specialist to identify off-market deals, run commercial cash flows, and build wealth.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Invest</span>
    </div>
  </div>
</section>

<!-- ============ INVEST CONTENT ============ -->
<section style="padding:90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div style="display:grid; grid-template-columns:1.15fr 0.85fr; gap:64px; align-items:start; margin-bottom:80px;">
      <div class="reveal">
        <span class="section-eyebrow">Wealth Building</span>
        <h2 class="section-title">Indiana Investment Strategies</h2>
        <p style="color:var(--ink-soft); font-size:1.05rem; line-height:1.8; margin-bottom:20px;">Central Indiana remains one of the country's top markets for yield-focused real estate investors, offering low entry price thresholds, robust rental demand, and steady capital appreciation. Gurvinder Singh provides full-service investor support — identifying off-market wholesale opportunities, running rental cash flow metrics, and managing commercial property acquisitions.</p>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin:36px 0 28px;">
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">📈 High Yield Rentals</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Identifying single-family and multi-family assets that cashflow from day one in strong rental submarkets.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">🛠️ Rehab & Flip Deals</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Access to properties with strong ARV potential for investors looking for equity appreciation.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">🏢 Commercial Assets</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Expert guidance for office, retail, industrial, and mixed-use acquisitions in Indiana's high growth corridors.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">🗺️ Portfolio Expansion</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Strategic analysis of 1031 tax exchanges, refinancing options, and long-term portfolio growth.</p>
          </div>
        </div>
      </div>

      <!-- Investor Inquiry Form -->
      <div class="reveal" style="background:#fff; border-radius:20px; padding:36px; box-shadow:0 8px 40px rgba(28,43,34,0.06); border:1px solid rgba(201,168,76,0.15);">
        <h3 style="font-family:var(--font-display); font-size:1.4rem; color:var(--pine); margin-bottom:6px;">Investor Consultation</h3>
        <p style="color:var(--ink-soft); font-size:0.88rem; margin-bottom:24px;">Connect with Gurvinder to review current off-market investor deals.</p>

        @if(session('success'))
          <div style="background:rgba(45,90,62,0.1); border:1px solid var(--pine); color:var(--pine); padding:12px 16px; border-radius:8px; margin-bottom:20px; font-size:0.9rem;">
            ✅ {{ session('success') }}
          </div>
        @endif

        <form method="POST" action="{{ url('/contactform') }}">
          @csrf
          <input type="hidden" name="subject" value="Investor Criteria Consultation Request">
          <div style="display:grid; grid-template-columns:1fr; gap:16px;">
            <div class="contact-field-group">
              <label for="name">Full Name</label>
              <input type="text" name="name" id="name" placeholder="Your name" required>
            </div>
            <div class="contact-field-group">
              <label for="email">Email</label>
              <input type="email" name="email" id="email" placeholder="you@example.com" required>
            </div>
            <div class="contact-field-group">
              <label for="contact">Phone</label>
              <input type="text" name="contact" id="contact" placeholder="317-xxx-xxxx" required>
            </div>
            <div class="contact-field-group">
              <label for="message">Investment Goals & Criteria</label>
              <textarea name="message" id="message" rows="3" placeholder="Target budget, desired asset class (Single Family, Multi-Family, Commercial), preferred locations, cash buyer or financed..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:14px; margin-top:8px;">Submit Consultation Request →</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>

<style>
.contact-field-group { display:flex; flex-direction:column; gap:6px; }
.contact-field-group label { font-size:0.75rem; font-weight:600; color:var(--pine); text-transform:uppercase; letter-spacing:0.06em; }
.contact-field-group input,
.contact-field-group textarea { width:100%; padding:10px 12px; border:1.5px solid rgba(28,43,34,0.15); border-radius:8px; font-family:var(--font-body); font-size:0.9rem; color:var(--ink); background:#faf9f5; transition:border-color 0.2s; outline:none; box-sizing:border-box; }
.contact-field-group input:focus,
.contact-field-group textarea:focus { border-color:var(--clay); background:#fff; }
@media(max-width:768px){
  .section-inner > div[style*="grid-template-columns"] { grid-template-columns:1fr!important; }
}
</style>

@include('footer')
@include('script')
</body>
</html>
