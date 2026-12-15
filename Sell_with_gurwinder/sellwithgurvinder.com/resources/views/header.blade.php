
<script>window.currentLocale = "{{ app()->getLocale() }}";</script>

<div class="grain-overlay"></div>

<!-- ALWAYS-ACTIVE GOOGLE TRANSLATION CONTAINER -->
<div id="google_translate_element" style="position:absolute; top:-9999px; left:-9999px; width:1px; height:1px; overflow:hidden; opacity:0; pointer-events:none;"></div>
<script type="text/javascript">
  function googleTranslateElementInit() {
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: 'en,es,ht,hi,pa,my',
      autoDisplay: false
    }, 'google_translate_element');
  }
  function ensureTranslateAlt() {
    var elems = document.querySelectorAll('#google_translate_element img, .goog-te-gadget img, .goog-te-banner-frame img, .goog-te-menu-value img, img[src*="translate"], img[src*="gstatic.com"], img[src*="cleardot.gif"]');
    for (var i = 0; i < elems.length; i++) {
      if (!elems[i].hasAttribute('alt') || elems[i].getAttribute('alt') === '' || elems[i].getAttribute('alt') === null) {
        elems[i].setAttribute('alt', 'Google Translate Logo');
      }
    }
  }
  if (typeof MutationObserver !== 'undefined') {
    var observer = new MutationObserver(function() {
      ensureTranslateAlt();
    });
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, { childList: true, subtree: true });
      ensureTranslateAlt();
      setTimeout(ensureTranslateAlt, 1000);
      setTimeout(ensureTranslateAlt, 3000);
    });
  }
</script>
<script type="text/javascript" src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" defer></script>

<!-- ============ LLM CONTENT ANALYSIS & GEO SEARCH SCHEMA.ORG MARKUP ============ -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Sell With Gurvinder - Gurvinder Singh Realtor",
  "url": "https://sellwithgurvinder.com",
  "image": "https://sellwithgurvinder.com/assets/images/logo.png",
  "telePhone": "+1-317-832-6775",
  "email": "Info@sellwithgurvinder.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Greenwood",
    "addressRegion": "IN",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "39.6137",
    "longitude": "-86.1067"
  },
  "areaServed": [
    "Johnson County", "Marion County", "Howard County", "Morgan County", 
    "Hendricks County", "Putnam County", "Hamilton County", "Hancock County", "Boone County"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "50",
    "bestRating": "5"
  },
  "makesOffer": [
    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Residential Real Estate Buying & Selling" } },
    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Rent-to-Own Homes in Indiana" } },
    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Real Estate Investment Consulting" } },
    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Commercial Real Estate Brokerage" } }
  ]
}
</script>

<!-- ============ TOP INFO BAR ============ -->
<div class="top-bar">
  <div class="top-bar-inner">
    <div class="top-bar-left">
      <a href="https://whitestagrealty.com" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:7px; color:rgba(246,242,233,0.95); font-weight:600; text-decoration:none; margin-right:4px;" title="White Stag Realty LLC">
        <img src="{{ asset('assets/images/whitestag-logo-white-sm.png') }}" alt="Logo" style="height:18px; width:auto; vertical-align:middle; filter:brightness(1.15);" loading="eager">
        <span>White Stag Realty LLC</span>
      </a>
      <span>·</span>
      <span>📞</span>
      <a href="tel:317-832-6775">317-832-6775</a>
      <span>·</span>
      <a href="tel:765-823-0007">765-823-0007</a>
      <span>·</span>
      <a href="mailto:Info@sellwithgurvinder.com">Info@sellwithgurvinder.com</a>
      <span>·</span>
      <button type="button" onclick="openAppointmentModal()" style="background:none; border:none; color:#C9A84C; font-weight:700; cursor:pointer; padding:0; font-family:inherit; font-size:inherit;" aria-label="Schedule a Consultation"><i class="fa-regular fa-calendar-days"></i> Schedule a Consultation</button>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-socials">
        <a href="https://www.facebook.com/gurvinder.singh.502578" target="_blank" title="Facebook" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="https://www.instagram.com/megurvindersingh2023/" target="_blank" title="Instagram" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="https://www.tiktok.com/@gurvindersinghrealtor" target="_blank" title="TikTok" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
      </div>
      <select class="lang-switcher" id="swgLangSwitcher" onchange="doGTranslate(this.value)" title="Language" aria-label="Language">
        <option value="en|en">English</option>
        <option value="en|es">Español</option>
        <option value="en|ht">Haitian Creole</option>
        <option value="en|hi">हिन्दी</option>
        <option value="en|pa">ਪੰਜਾਬੀ</option>
        <option value="en|my">မြန်မာဘာသာ</option>
      </select>
    </div>
  </div>
</div>

<!-- ============ NAV ============ -->
<header class="site-header" id="siteHeader">
  <div class="nav-wrap" id="navWrap">
    <a href="{{ url('/') }}" class="brand">
      <img src="{{ asset('assets/images/logo.webp') }}" alt="Sell With Gurvinder Logo" class="brand-logo" width="65" height="65" fetchpriority="high">
      <div class="brand-title-wrap">
        <span class="brand-text">{{ __('Sell With') }} <em>Gurvinder</em></span>
        <span class="brand-subtext">of White Stag Realty LLC</span>
      </div>
    </a>
    <nav class="main-nav" id="mainNav">
      <a href="{{ url('/') }}" class="{{ request()->routeIs('home') ? 'active' : '' }}">{{ __('Home') }}</a>
      <a href="{{ url('/buy1') }}" class="{{ request()->routeIs('buy1') ? 'active' : '' }}">{{ __('Buy') }}</a>
      <a href="{{ url('/sell') }}" class="{{ request()->routeIs('sell') ? 'active' : '' }}">{{ __('Sell') }}</a>
      <a href="{{ url('/properties') }}" class="{{ request()->routeIs('properties') ? 'active' : '' }}">{{ __('Properties') }}</a>
      <a href="{{ url('/about') }}" class="{{ request()->routeIs('about') ? 'active' : '' }}">{{ __('About') }}</a>
      <a href="{{ url('/mortgage-calculator') }}" class="{{ request()->routeIs('calculator') ? 'active' : '' }}">{{ __('Calculator') }}</a>
      <a href="{{ url('/blog') }}" class="{{ request()->routeIs('blog') ? 'active' : '' }}">{{ __('Blog') }}</a>
      <a href="{{ url('/contact') }}" class="{{ request()->routeIs('contact') ? 'active' : '' }}">{{ __('Contact') }}</a>
      <div class="mobile-nav-extras">
        <a href="tel:317-832-6775" class="mobile-nav-call"><i class="fa-solid fa-phone"></i> 317-832-6775</a>
        <button type="button" onclick="openAppointmentModal()" class="mobile-nav-consult"><i class="fa-regular fa-calendar-days"></i> Book Consultation</button>
        <div style="margin-top:14px; padding:10px 14px; background:rgba(255,255,255,0.06); border-radius:10px; display:flex; align-items:center; gap:12px; border:1px solid rgba(201,168,76,0.25);">
          <img src="{{ asset('assets/images/whitestag-logo-white-sm.png') }}" alt="White Stag Realty LLC" style="height:32px; width:auto; object-fit:contain;">
          <span style="font-size:0.75rem; color:rgba(246,242,233,0.85); line-height:1.35;">Brokered by<br><strong style="color:#FAF8F3;">White Stag Realty, LLC</strong><br><span style="font-size:0.7rem; color:rgba(246,242,233,0.75); display:block; margin-top:2px;">White Stag Realty is licensed to practice in Indiana.</span></span>
        </div>
        <div class="mobile-nav-lang-box" style="margin-top: 14px; padding: 10px 12px; background: rgba(255,255,255,0.06); border-radius: 10px; border: 1px solid rgba(201,168,76,0.3);">
          <label for="swgLangSwitcherMobile" style="font-size:0.75rem; color:rgba(246,242,233,0.7); display:block; margin-bottom:6px; font-weight:600;">🌐 Select Language / Idioma:</label>
          <select class="lang-switcher" id="swgLangSwitcherMobile" onchange="doGTranslate(this.value)" title="Language" aria-label="Language" style="width:100%; padding:8px 10px; background:#1C1209; border:1px solid #C9A84C; color:#FFF; border-radius:6px; font-size:0.85rem; font-weight:600; cursor:pointer;">
            <option value="en|en">English</option>
            <option value="en|es">Español</option>
            <option value="en|ht">Kreyòl (Haitian)</option>
            <option value="en|hi">हिन्दी (Hindi)</option>
            <option value="en|pa">ਪੰਜਾਬੀ (Punjabi)</option>
            <option value="en|my">မြန်မာ (Burmese)</option>
          </select>
        </div>
      </div>
    </nav>
    <div class="nav-actions">
      <select class="lang-switcher" id="swgLangSwitcherHeader" onchange="doGTranslate(this.value)" title="Language" aria-label="Language">
        <option value="en|en">🌐 English</option>
        <option value="en|es">🌐 Español</option>
        <option value="en|ht">🌐 Kreyòl</option>
        <option value="en|hi">🌐 हिन्दी</option>
        <option value="en|pa">🌐 ਪੰਜਾਬੀ</option>
        <option value="en|my">🌐 မြန်မာ</option>
      </select>
      <a href="{{ url('/contact') }}" class="nav-cta">{{ __('Get Started') }} →</a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
