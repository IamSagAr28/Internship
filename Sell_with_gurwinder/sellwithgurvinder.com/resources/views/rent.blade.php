<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rent Homes in Indiana | Sell With Gurvinder</title>
  <meta name="description" content="Find rental homes and explore rent-to-own programs in Central Indiana with professional real estate guidance from Gurvinder Singh.">
  @include('link')
</head>
<body>
@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/lovable/rent.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Real Estate Services</span>
    <h1 class="page-hero-title">Rent & Rent-to-Own Homes</h1>
    <p class="page-hero-sub">Find your next home in Central Indiana. Explore our flexible rent-to-own programs and standard single-family leases designed around your timeline.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Rent</span>
    </div>
  </div>
</section>

<!-- ============ RENT CONTENT ============ -->
<section style="padding:90px 0; background:var(--parchment);">
  <div class="section-inner">
    <div style="display:grid; grid-template-columns:1.15fr 0.85fr; gap:64px; align-items:start; margin-bottom:80px;">
      <div class="reveal">
        <span class="section-eyebrow">Lease & Ownership Options</span>
        <h2 class="section-title">Rent-to-Own & Rental Services</h2>
        <p style="color:var(--ink-soft); font-size:1.05rem; line-height:1.8; margin-bottom:20px;">Whether you are looking for a standard long-term rental home or want to explore paths to homeownership through rent-to-own lease purchase agreements, Gurvinder Singh can help you find suitable properties across Central Indiana counties.</p>
        
        <div style="display:flex; flex-direction:column; gap:20px; margin-top:28px;">
          <div style="display:flex; gap:16px;">
            <span style="font-size:1.5rem; color:var(--clay);">🔑</span>
            <div>
              <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.1rem; margin-bottom:4px;">Rent-to-Own Programs</h4>
              <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.5; margin:0;">Move into your dream home now and lock in the purchase price while you prepare for a mortgage or build credit.</p>
            </div>
          </div>
          <div style="display:flex; gap:16px;">
            <span style="font-size:1.5rem; color:var(--clay);">🏘️</span>
            <div>
              <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.1rem; margin-bottom:4px;">Premium Rental Homes</h4>
              <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.5; margin:0;">Access unlisted single-family houses and premium rentals in top school districts across Greenwood, Carmel, and Indianapolis.</p>
            </div>
          </div>
          <div style="display:flex; gap:16px;">
            <span style="font-size:1.5rem; color:var(--clay);">📊</span>
            <div>
              <h4 style="font-family:var(--font-display); color:var(--pine); font-size:1.1rem; margin-bottom:4px;">Credit & Income Guidance</h4>
              <p style="font-size:0.88rem; color:var(--ink-soft); line-height:1.5; margin:0;">We help analyze your household budget and guide you through local lease requirements for quick approval.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Renter Application Inquiry Form -->
      <div class="reveal" style="background:#fff; border-radius:20px; padding:36px; box-shadow:0 8px 40px rgba(28,43,34,0.06); border:1px solid rgba(201,168,76,0.15);">
        <h3 style="font-family:var(--font-display); font-size:1.4rem; color:var(--pine); margin-bottom:6px;">Rental Inquiry</h3>
        <p style="color:var(--ink-soft); font-size:0.88rem; margin-bottom:24px;">Send us your criteria and we'll check matching rental inventory.</p>

        @if(session('success'))
          <div style="background:rgba(45,90,62,0.1); border:1px solid var(--pine); color:var(--pine); padding:12px 16px; border-radius:8px; margin-bottom:20px; font-size:0.9rem;">
            ✅ {{ session('success') }}
          </div>
        @endif

        <form method="POST" action="{{ url('/contactform') }}">
          @csrf
          <input type="hidden" name="subject" value="Renter Criteria Inquiry">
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
              <label for="message">Desired Locations & Budget</label>
              <textarea name="message" id="message" rows="3" placeholder="Target counties/cities, max rent, desired beds/baths, preferred move-in date..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%; padding:14px; margin-top:8px;">Send Requirements →</button>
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
