<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Gurvinder Singh – Indiana Real Estate | Sell With Gurvinder</title>
  <meta name="description" content="Get in touch with Gurvinder Singh, Indiana's trusted real estate agent. Call 317-832-6775 or send a message to get started on buying, selling, or investing.">
  @include('link')
</head>
<body>

@include('header')

<!-- ============ PAGE HERO ============ -->
<section class="page-hero" style="background-image: url('{{ asset('assets/images/swg7.jpg') }}');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">Get In Touch</span>
    <h1 class="page-hero-title">Contact Us</h1>
    <p class="page-hero-sub">Have questions about listings, valuations, rent-to-own programs, or commercial sites? Reach out to Gurvinder Singh today and receive personalized, expert assistance.</p>
    <div class="breadcrumb-bar">
      <a href="{{ url('/') }}">Home</a>
      <span class="breadcrumb-sep">/</span>
      <span>Contact</span>
    </div>
  </div>
</section>

<!-- ============ CONTACT SECTION ============ -->
<section style="padding: 90px 0; background: var(--parchment);">
  <div class="section-inner">
    <!-- Map + CTA row -->
    <div style="display:grid; grid-template-columns:2fr 1fr; gap:32px; margin-bottom:56px; align-items:stretch;">
      <div>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d98396.1875293614!2d-86.1933848547959!3d39.584835400459376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886b42a9a4ddbc1d%3A0x4e7fa13ad50ce66a!2s929%20Shenandoah%20Way%2C%20Greenwood%2C%20IN%2046143%2C%20USA!5e0!3m2!1sen!2sin!4v1769340901710!5m2!1sen!2sin"
                width="100%" height="360" style="border:0; border-radius:12px; display:block;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div style="background:var(--pine); color:var(--limestone); border-radius:16px; padding:40px 32px; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <h3 style="font-family:var(--font-display); color:var(--clay); font-size:1.5rem; margin-bottom:16px;">Let's Get Started</h3>
          <p style="color:rgba(246,242,233,0.7); line-height:1.6; margin-bottom:28px;">Ready to buy, sell, rent, or invest? Browse our current listings and find your next property today.</p>
        </div>
        <a href="{{ url('/buy1') }}" class="btn btn-primary" style="text-align:center;">Browse Properties →</a>
      </div>
    </div>

    <!-- Form + Info -->
    <div style="display:grid; grid-template-columns:2fr 1fr; gap:32px; align-items:stretch;">
      <div style="background:#fff; border-radius:20px; padding:48px; box-shadow:0 4px 40px rgba(28,43,34,0.06);">
        <h3 style="font-family:var(--font-display); font-size:1.8rem; margin-bottom:8px; color:var(--pine);">Get in touch</h3>
        <p style="color:var(--ink-soft); margin-bottom:32px;">We respond to every inquiry within 24 hours.</p>

        @if(session('success'))
          <div style="background:rgba(45,90,62,0.1); border:1px solid var(--pine); color:var(--pine); padding:16px 20px; border-radius:10px; margin-bottom:24px;">
            ✅ {{ session('success') }}
          </div>
        @endif

        <form method="POST" action="{{ url('/contactform') }}" id="contactForm">
          @csrf
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
            <div class="contact-field-group">
              <label for="name">Full Name</label>
              <input type="text" name="name" id="name" placeholder="Your full name" required>
            </div>
            <div class="contact-field-group">
              <label for="email">Email Address</label>
              <input type="email" name="email" id="email" placeholder="you@example.com" required>
            </div>
            <div class="contact-field-group">
              <label for="contact">Phone Number</label>
              <input type="text" name="contact" id="contact" placeholder="317-xxx-xxxx">
            </div>
            <div class="contact-field-group">
              <label for="subject">Subject</label>
              <input type="text" name="subject" id="subject" placeholder="Buying / Selling / Investing">
            </div>
            <div class="contact-field-group" style="grid-column:1/-1;">
              <label for="message">Message</label>
              <textarea name="message" id="message" rows="5" placeholder="Tell us how we can help..." required></textarea>
            </div>
            <div style="grid-column:1/-1;">
              <button type="submit" class="btn btn-primary" style="width:100%; padding:16px; font-size:1rem;">Send Message →</button>
            </div>
          </div>
        </form>
      </div>

      <!-- Info Panel -->
      <div style="background:var(--pine); color:var(--limestone); border-radius:20px; padding:48px 36px; display:flex; flex-direction:column; gap:32px;">
        <div>
          <h3 style="font-family:var(--font-display); color:var(--clay); font-size:1.5rem; margin-bottom:28px;">Let's get in touch</h3>
          <p style="color:rgba(246,242,233,0.7); font-size:0.9rem; margin-bottom:0;">We're open for any suggestion or just to have a chat.</p>
        </div>
        <div style="display:flex; gap:16px; align-items:flex-start;">
          <span style="color:var(--clay); font-size:1.3rem; margin-top:2px;"><i class="fa-solid fa-location-dot"></i></span>
          <div>
            <p style="font-size:0.78rem; color:var(--clay); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:4px;">Address</p>
            <p style="color:rgba(246,242,233,0.8); font-size:0.9rem; line-height:1.5; margin:0;">929 Shenandoah Way, Greenwood, Indiana 46143</p>
          </div>
        </div>
        <div style="display:flex; gap:16px; align-items:flex-start;">
          <span style="color:var(--clay); font-size:1.3rem; margin-top:2px;"><i class="fa-solid fa-phone"></i></span>
          <div>
            <p style="font-size:0.78rem; color:var(--clay); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:4px;">Phone</p>
            <a href="tel:317-832-6775" style="color:rgba(246,242,233,0.8); display:block; font-size:0.9rem; text-decoration:none; margin-bottom:4px;">317-832-6775</a>
            <a href="tel:765-823-0007" style="color:rgba(246,242,233,0.8); display:block; font-size:0.9rem; text-decoration:none;">765-823-0007</a>
          </div>
        </div>
        <div style="display:flex; gap:16px; align-items:flex-start;">
          <span style="color:var(--clay); font-size:1.3rem; margin-top:2px;"><i class="fa-solid fa-envelope"></i></span>
          <div>
            <p style="font-size:0.78rem; color:var(--clay); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:4px;">Email</p>
            <a href="mailto:Info@sellwithgurvinder.com" style="color:rgba(246,242,233,0.8); font-size:0.9rem; text-decoration:none;">Info@sellwithgurvinder.com</a>
          </div>
        </div>
        <div style="display:flex; gap:16px; align-items:flex-start;">
          <span style="color:var(--clay); font-size:1.3rem; margin-top:2px;"><i class="fa-solid fa-globe"></i></span>
          <div>
            <p style="font-size:0.78rem; color:var(--clay); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:4px;">Website</p>
            <a href="https://www.sellwithgurvinder.com" target="_blank" style="color:rgba(246,242,233,0.8); font-size:0.9rem; text-decoration:none;">www.sellwithgurvinder.com</a>
          </div>
        <div style="display:flex; gap:14px; align-items:center; padding:12px 14px; background:rgba(255,255,255,0.06); border-radius:12px; border:1px solid rgba(201,168,76,0.25);">
          <a href="https://whitestagrealty.com" target="_blank" rel="noopener noreferrer">
            <img src="{{ asset('assets/images/whitestag-logo-white-sm.png') }}" alt="White Stag Realty LLC" style="height:38px; width:auto; object-fit:contain; display:block;">
          </a>
          <div>
            <span style="font-size:0.68rem; color:var(--clay); text-transform:uppercase; letter-spacing:0.08em; display:block; font-weight:700;">Brokerage Affiliation</span>
            <span style="color:#FAF8F3; font-size:0.88rem; font-weight:600; display:block;">White Stag Realty, LLC</span>
            <span style="color:rgba(246,242,233,0.78); font-size:0.75rem; display:block; margin-top:2px;">White Stag Realty is licensed to practice in Indiana.</span>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:auto; padding-top:20px; border-top:1px solid rgba(201,168,76,0.2);">
          <a href="https://www.facebook.com/gurvinder.singh.502578" target="_blank" title="Facebook" style="width:38px; height:38px; border-radius:50%; background:rgba(201,168,76,0.1); display:flex; align-items:center; justify-content:center; color:var(--clay); text-decoration:none; border:1px solid rgba(201,168,76,0.3);"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="https://www.instagram.com/megurvindersingh2023/" target="_blank" title="Instagram" style="width:38px; height:38px; border-radius:50%; background:rgba(201,168,76,0.1); display:flex; align-items:center; justify-content:center; color:var(--clay); text-decoration:none; border:1px solid rgba(201,168,76,0.3);"><i class="fa-brands fa-instagram"></i></a>
          <a href="https://www.tiktok.com/@gurvindersinghrealtor" target="_blank" title="TikTok" style="width:38px; height:38px; border-radius:50%; background:rgba(201,168,76,0.1); display:flex; align-items:center; justify-content:center; color:var(--clay); text-decoration:none; border:1px solid rgba(201,168,76,0.3);"><i class="fa-brands fa-tiktok"></i></a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
.contact-field-group { display:flex; flex-direction:column; gap:8px; }
.contact-field-group label { font-size:0.82rem; font-weight:600; color:var(--pine); text-transform:uppercase; letter-spacing:0.08em; }
.contact-field-group input,
.contact-field-group textarea { width:100%; padding:14px 16px; border:1.5px solid rgba(28,43,34,0.15); border-radius:10px; font-family:var(--font-body); font-size:0.95rem; color:var(--ink); background:#faf9f5; transition:border-color 0.2s; outline:none; resize:vertical; }
.contact-field-group input:focus,
.contact-field-group textarea:focus { border-color:var(--clay); background:#fff; }
@media(max-width:768px){
  .section-inner > div[style*="grid-template-columns:2fr 1fr"]{ grid-template-columns:1fr!important; }
  .section-inner > div[style*="grid-template-columns:1fr 1fr"]{ grid-template-columns:1fr!important; }
}
</style>

@include('footer')
@include('script')
</body>
</html>
