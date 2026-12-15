<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" media="print" onload="this.media='all'">
<link rel="preload" href="{{ asset('assets/css/styles.css') }}" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="{{ asset('assets/css/styles.css') }}"></noscript>
{{-- Mobile-only performance CSS: loaded ONLY on mobile devices --}}
<link rel="stylesheet" href="{{ asset('assets/css/mobile-perf.css') }}" media="screen and (max-width: 768px)">
<link rel="icon" href="{{ asset('assets/images/logo.webp') }}"/>
<link rel="canonical" href="https://www.sellwithgurvinder.com{{ request()->getPathInfo() == '/' ? '' : request()->getPathInfo() }}" />

<!-- Google Analytics 4 (GA4) Tracking -->
@php
  $ga4Id = env('GA4_MEASUREMENT_ID', '');
@endphp
@if(!empty($ga4Id) && $ga4Id !== 'G-XXXXXXXXXX')
<script async src="https://www.googletagmanager.com/gtag/js?id={{ $ga4Id }}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '{{ $ga4Id }}');
</script>
@endif

<!-- Meta / Facebook Pixel Code -->
@php
  $fbPixelId = env('FB_PIXEL_ID', '');
@endphp
@if(!empty($fbPixelId) && $fbPixelId !== 'XXXXXXXXXX')
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '{{ $fbPixelId }}');
  fbq('track', 'PageView');
</script>
<noscript>
  <img height="1" width="1" style="display:none" alt="Facebook Pixel"
       src="https://www.facebook.com/tr?id={{ $fbPixelId }}&ev=PageView&noscript=1"/>
</noscript>
@endif
