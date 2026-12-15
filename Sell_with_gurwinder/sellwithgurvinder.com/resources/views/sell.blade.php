<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sell Your Property in Indiana | Sell With Gurvinder</title>
  <meta name="description" content="Sell your home for top dollar with Gurvinder Singh, Central Indiana's premier real estate agent. Request a home valuation today.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/lovable/sell.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Real Estate Services</span>
    <h1 class="page-hero-title">Sell Your Property</h1>
    <p class="page-hero-sub">Get top dollar for your home. Gurvinder Singh combines deep market knowledge with premium digital marketing to get your Indiana home sold fast and stress-free.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Sell</span>
    </div>
  </div>
</section>

<!-- ============ SELL CONTENT ============ -->
<section style="padding:90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div style="display:grid; grid-template-columns:1.15fr 0.85fr; gap:64px; align-items:start; margin-bottom:80px;">
      <div class="reveal">
        <span class="section-eyebrow">Maximum Exposure</span>
        <h2 class="section-title">Get Top Dollar For Your Home</h2>
        <p style="color:var(--ink-soft); font-size:1.05rem; line-height:1.8; margin-bottom:20px;">Selling a property requires more than just listing it online. It demands strategic pricing, premium presentation, and targeted exposure. Gurvinder Singh combines 5 star reviews with aggressive digital marketing to get your home in front of qualified buyers.</p>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin:36px 0 28px;">
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">🎯 Accurate Valuations</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Detailed comparative market analysis (CMA) to price your home perfectly from day one.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">✨ Premium Marketing</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Professional HDR photography, virtual tours, and hyper-targeted local social media ads.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">🤝 Expert Negotiation</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Securing the best contract terms and highest possible net profit for you at closing.</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.15rem; margin-bottom:8px;">📋 Seamless Transaction</h4>
            <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.6; margin:0;">Handling inspections, title review, and legal paperwork to guide you stress-free to closing.</p>
          </div>
        </div>
      </div>

      <!-- Seller Valuation Inquiry Form -->
      <div class="reveal" style="background:#fff; border-radius:20px; padding:36px; box-shadow:0 8px 40px rgba(28,43,34,0.06); border:1px solid rgba(201,168,76,0.15);">
        <h3 style="font-family:var(--font-display); font-size:1.4rem; color:var(--pine); margin-bottom:6px;">Home Value Estimate</h3>
        <p style="color:var(--ink-soft); font-size:0.88rem; margin-bottom:24px;">Find out what your Indiana property is worth in today's market.</p>

        @if(session('success'))
          <div style="background:rgba(45,90,62,0.1); border:1px solid var(--pine); color:var(--pine); padding:12px 16px; border-radius:8px; margin-bottom:20px; font-size:0.9rem;">
            ✅ {{ session('success') }}
          </div>
        @endif

        <form method="POST" action="{{ url('/contactform') }}">
          @csrf
          <input type="hidden" name="subject" value="Seller Home Evaluation Request">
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
              <label for="message">Property Address & Details</label>
              <textarea name="message" id="message" rows="3" placeholder="Address, beds, baths, notable upgrades..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:14px; margin-top:8px;">Request Valuation →</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Selling steps -->
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Our Selling Process</span>
      <h2 class="section-title">How We Sell Your Home</h2>
    </div>
    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:32px;">
      <div style="background:#fff; padding:36px 28px; border-radius:16px; border:1px solid rgba(201,168,76,0.15);" class="reveal">
        <span style="font-size:2rem; display:block; margin-bottom:16px;">01</span>
        <h3 style="font-family:var(--font-display); color:var(--pine); font-size:1.25rem; margin-bottom:10px;">Consult & Prep</h3>
        <p style="font-size:0.9rem; color:var(--ink-soft); line-height:1.6; margin:0;">We walk through your home, suggest minimal updates or staging to maximize value, and set a precise pricing strategy based on local MLS data.</p>
      </div>
      <div style="background:#fff; padding:36px 28px; border-radius:16px; border:1px solid rgba(201,168,76,0.15);" class="reveal">
        <span style="font-size:2rem; display:block; margin-bottom:16px;">02</span>
        <h3 style="font-family:var(--font-display); color:var(--pine); font-size:1.25rem; margin-bottom:10px;">Launch & Show</h3>
        <p style="font-size:0.9rem; color:var(--ink-soft); line-height:1.6; margin:0;">Your property goes live on major real estate networks (Zillow, Realtor, Trulia) backed by premium photography and professional walkthrough tours.</p>
      </div>
      <div style="background:#fff; padding:36px 28px; border-radius:16px; border:1px solid rgba(201,168,76,0.15);" class="reveal">
        <span style="font-size:2rem; display:block; margin-bottom:16px;">03</span>
        <h3 style="font-family:var(--font-display); color:var(--pine); font-size:1.25rem; margin-bottom:10px;">Negotiate & Close</h3>
        <p style="font-size:0.9rem; color:var(--ink-soft); line-height:1.6; margin:0;">We filter multiple offers, negotiate optimal contract terms, manage buyer inspections, and coordinate title signing for a smooth closing.</p>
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
  div[style*="grid-template-columns:repeat(3"] { grid-template-columns:1fr!important; }
}
</style>

@include('footer')
@include('script')
</body>
</html>
