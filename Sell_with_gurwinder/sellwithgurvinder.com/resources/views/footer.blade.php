<footer class="site-footer">
  <div class="section-inner footer-grid">
    <div class="footer-brand">
      <img src="{{ asset('assets/images/logo.png') }}" alt="Sell With Gurvinder" class="footer-logo-img" width="50" height="50" loading="lazy">
      <p>{{ __('Your Trusted Partner in Indiana Real Estate.') }}<br>{{ __('Licensed statewide, based in Greenwood.') }}</p>
      <div class="footer-brokerage" style="margin: 14px 0 16px 0; padding-top: 12px; border-top: 1px solid rgba(246,242,233,0.12); display: flex; align-items: center; gap: 12px;">
        <a href="https://whitestagrealty.com" target="_blank" rel="noopener noreferrer" title="White Stag Realty LLC">
          <img src="{{ asset('assets/images/whitestag-logo-white-sm.png') }}" alt="White Stag Realty LLC Logo" style="height: 38px; width: auto; object-fit: contain; filter: brightness(1.05);" loading="lazy">
        </a>
        <div style="font-size: 0.76rem; color: rgba(246,242,233,0.7); line-height: 1.35;">
          <span style="display:block; text-transform:uppercase; font-size:0.65rem; letter-spacing:0.08em; color:var(--clay); font-weight:700;">Brokered by</span>
          <strong style="color:var(--limestone); font-weight:600;">White Stag Realty, LLC</strong>
          <span style="display:block; color:rgba(246,242,233,0.8); font-size:0.73rem; margin-top:3px;">White Stag Realty is licensed to practice in Indiana.</span>
        </div>
      </div>
      <a href="{{ url('/about') }}" class="footer-learn-more">{{ __('Learn More') }} →</a>
    </div>
    <div class="footer-col">
      <h5>{{ __('Services') }}</h5>
      <a href="{{ url('/buy1') }}">{{ __('Buy') }}</a>
      <a href="{{ url('/sell') }}">{{ __('Sell') }}</a>
      <a href="{{ url('/rent') }}">{{ __('Rent') }}</a>
      <a href="{{ url('/invest') }}">{{ __('Invest') }}</a>
    </div>
    <div class="footer-col">
      <h5>{{ __('Counties') }}</h5>
      @php
        try {
          $footerCounties = \App\Models\CountyPage::active()->orderBy('id', 'asc')->get()->unique('county_name');
        } catch (\Throwable $e) {
          $footerCounties = collect();
        }
      @endphp
      @forelse($footerCounties as $fCounty)
        <a href="{{ url('/' . ltrim($fCounty->slug, '/')) }}">{{ __($fCounty->county_name) }}</a>
      @empty
        <a href="{{ url('johnson/houses-for-sale-in-johnson') }}">{{ __('Johnson County') }}</a>
        <a href="{{ url('marion/homes-for-sale-in-marion') }}">{{ __('Marion County') }}</a>
        <a href="{{ url('hamilton/houses-for-sale-in-hamilton') }}">{{ __('Hamilton County') }}</a>
        <a href="{{ url('howard/homes-for-sale-in-howard') }}">{{ __('Howard County') }}</a>
        <a href="{{ url('hendricks/houses-for-sale-in-hendricks') }}">{{ __('Hendricks County') }}</a>
        <a href="{{ url('putnam/houses-for-sale-in-putnam') }}">{{ __('Putnam County') }}</a>
        <a href="{{ url('morgan/houses-for-sale-in-morgan') }}">{{ __('Morgan County') }}</a>
        <a href="{{ url('hancock/houses-for-sale-in-hancock') }}">{{ __('Hancock County') }}</a>
        <a href="{{ url('boone/houses-for-sale-in-boone') }}">{{ __('Boone County') }}</a>
      @endforelse
    </div>
    <div class="footer-col">
      <h5>{{ __('Helpful Links') }}</h5>
      <a href="{{ url('/mortgage-calculator') }}">{{ __('Mortgage Calculator') }}</a>
      <a href="{{ url('/properties') }}">{{ __('Properties') }}</a>
      <a href="{{ url('/about') }}">{{ __('About') }}</a>
      <a href="{{ url('/blog') }}">{{ __('Blog') }}</a>
      <a href="{{ url('/contact') }}">{{ __('Contact') }}</a>
      <div class="footer-tag-cloud" style="margin-top: 14px;">
        <span class="footer-tag">{{ __('apartment') }}</span>
        <span class="footer-tag">{{ __('home') }}</span>
        <span class="footer-tag">{{ __('land') }}</span>
        <span class="footer-tag">{{ __('rental') }}</span>
        <span class="footer-tag">{{ __('house') }}</span>
        <span class="footer-tag">{{ __('commercial') }}</span>
      </div>
    </div>
    <div class="footer-col">
      <h5>{{ __('Contact') }}</h5>
      <a href="tel:317-832-6775">317-832-6775</a>
      <a href="tel:765-823-0007">765-823-0007</a>
      <a href="mailto:Info@sellwithgurvinder.com">Info@sellwithgurvinder.com</a>
      <span>929 Shenandoah Way, Greenwood, IN</span>
      <div class="footer-social-icons">
        <a href="https://www.facebook.com/gurvinder.singh.502578" target="_blank" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="https://www.instagram.com/megurvindersingh2023/" target="_blank" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="https://www.tiktok.com/@gurvindersinghrealtor" target="_blank" title="TikTok"><i class="fa-brands fa-tiktok"></i></a>
      </div>
      <form class="newsletter-form">
        <input type="email" placeholder="{{ __('Your email') }}">
        <button type="submit">→</button>
      </form>
    </div>
  </div>
  <div class="footer-bottom section-inner">
    <div style="display:flex; flex-direction:column; gap:4px;">
      <span>© <script>document.write(new Date().getFullYear());</script> Sell With Gurvinder · Brokered by White Stag Realty LLC. {{ __('All rights reserved.') }} | <a href="https://limatsoftsolutions.co.in/" target="_blank" class="footer-credit-link">Li-Mat Soft Solution Pvt. Ltd.</a></span>
      <span style="font-size:0.76rem; color:rgba(246,242,233,0.75);">White Stag Realty is licensed to practice in Indiana.</span>
    </div>
    <div class="footer-bottom-links">
      <a href="{{ url('/blog') }}">{{ __('Blog') }}</a>
      <a href="{{ url('/privacy-policy') }}">{{ __('Privacy Policy') }}</a>
      <a href="{{ url('/terms-of-use') }}">{{ __('Terms of Use') }}</a>
      <a href="{{ url('/contact') }}">{{ __('Contact') }}</a>
    </div>
  </div>
</footer>

@include('floating-contact')

<!-- FIRST-TIME VISITOR CALCULATOR GUIDANCE WIDGET -->
<div id="calcGuideOverlay" class="calc-guide-overlay" style="display:none;">
  <div class="calc-guide-modal">
    <button type="button" class="calc-guide-close" onclick="closeCalcGuide(true)" aria-label="Close guidance">&times;</button>
    <div class="calc-guide-badge">
      <i class="fa-solid fa-calculator" style="color: #C9A84C;"></i> {{ __('First-Time Visitor Guide') }}
    </div>
    <h3 class="calc-guide-title">🧮 {{ __('Estimate Your Home Payments & Savings') }}</h3>
    <p class="calc-guide-text">
      {{ __('Welcome to Sell With Gurvinder! Check out our free Real Estate & Mortgage Calculator to estimate your monthly payments, home buyer budget, or seller profits.') }}
    </p>
    <div class="calc-guide-actions">
      <a href="{{ url('/mortgage-calculator') }}" onclick="closeCalcGuide(true)" class="calc-guide-btn-primary">
        <i class="fa-solid fa-chart-line"></i> {{ __('Calculate Now') }} →
      </a>
      <button type="button" onclick="closeCalcGuide(true)" class="calc-guide-btn-secondary">
        {{ __('Skip Guidance') }}
      </button>
    </div>
  </div>
</div>

<style>
  .calc-guide-overlay {
    position: fixed;
    bottom: 24px;
    left: 24px;
    z-index: 9990;
    max-width: 410px;
    width: calc(100% - 48px);
    animation: calcGuideSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes calcGuideSlideUp {
    from { opacity: 0; transform: translateY(40px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .calc-guide-modal {
    background: rgba(28, 18, 9, 0.96);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(201, 168, 76, 0.45);
    border-radius: 20px;
    padding: 24px 26px;
    color: #FAF8F3;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4), 0 0 30px rgba(201, 168, 76, 0.15);
    position: relative;
  }
  .calc-guide-close {
    position: absolute;
    top: 12px;
    right: 16px;
    background: none;
    border: none;
    color: rgba(250, 248, 243, 0.6);
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
    transition: color 0.2s;
  }
  .calc-guide-close:hover {
    color: #C9A84C;
  }
  .calc-guide-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #C9A84C;
    background: rgba(201, 168, 76, 0.15);
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 12px;
    border: 1px solid rgba(201, 168, 76, 0.3);
  }
  .calc-guide-title {
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.22rem;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 8px;
    line-height: 1.3;
  }
  .calc-guide-text {
    font-size: 0.88rem;
    line-height: 1.55;
    color: rgba(250, 248, 243, 0.82);
    margin-bottom: 20px;
  }
  .calc-guide-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .calc-guide-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 22px;
    background: #C9A84C;
    color: #1C1209;
    font-weight: 700;
    font-size: 0.85rem;
    border-radius: 999px;
    text-decoration: none;
    transition: all 0.25s;
  }
  .calc-guide-btn-primary:hover {
    background: #F5E6C0;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(201, 168, 76, 0.4);
  }
  .calc-guide-btn-secondary {
    padding: 9px 18px;
    background: transparent;
    color: rgba(250, 248, 243, 0.7);
    border: 1px solid rgba(250, 248, 243, 0.25);
    font-weight: 600;
    font-size: 0.82rem;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.25s;
  }
  .calc-guide-btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #FFFFFF;
  }
  @media(max-width: 768px) {
    .calc-guide-overlay {
      left: 16px;
      bottom: 85px;
      width: calc(100% - 32px);
    }
  }
</style>

<script>
  function initCalcGuide() {
    // Don't show calculator popup if user is already on the calculator page
    if (window.location.pathname.indexOf('mortgage-calculator') !== -1) {
      return;
    }
    if (!localStorage.getItem('swg_calc_guide_dismissed')) {
      setTimeout(function() {
        var el = document.getElementById('calcGuideOverlay');
        if (el) el.style.display = 'block';
      }, 1200);
    }
  }

  function closeCalcGuide(remember) {
    var el = document.getElementById('calcGuideOverlay');
    if (el) el.style.display = 'none';
    if (remember) {
      localStorage.setItem('swg_calc_guide_dismissed', 'true');
    }
  }

  document.addEventListener('DOMContentLoaded', initCalcGuide);
</script>

