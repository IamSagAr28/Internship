<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>@yield('title', 'JP Tax & Accounting — Trusted Tax & Payroll Services Across Indiana')</title>
    <meta name="description" content="@yield('meta_description', 'JP Tax & Accounting LLC offers expert, fully remote tax preparation and payroll services for individuals and businesses across Indiana. IRS compliant, 256-bit encrypted, 100% confidential.')" />
    <meta name="keywords" content="@yield('meta_keywords', 'tax preparation, payroll services, remote accounting, online tax filing, business taxes, individual taxes, greenwood tax services')" />
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="author" content="JP Tax &amp; Accounting LLC" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    @hasSection('canonical')
        <link rel="canonical" href="@yield('canonical')" />
    @else
        <link rel="canonical" href="{{ url()->current() }}" />
    @endif

    <meta property="og:title" content="JP Tax &amp; Accounting LLC" />
    <meta property="og:description" content="Expert remote tax &amp; payroll services across Indiana." />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="/logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="JP Tax &amp; Accounting LLC" />
    <meta name="twitter:image" content="/logo.png" />

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <!-- Lottie Player web component -->
    <script src="https://unpkg.com/@lottiefiles/lottie-player@2.0.8/dist/lottie-player.js"></script>
    <!-- Alpine Intersect Plugin -->
    <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/intersect@3.x.x/dist/cdn.min.js"></script>
    <!-- Alpine.js CDN for interactivity -->
    <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
    <!-- Signature Pad CDN -->
    <script src="https://cdn.jsdelivr.net/npm/signature_pad@4.1.7/dist/signature_pad.umd.min.js"></script>
    <!-- jsPDF CDN -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-M3C14VYEYQ"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-M3C14VYEYQ');
    </script>

    <!-- Schema Markup -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "AccountingService",
      "name": "JP Tax & Accounting LLC",
      "url": "https://www.jptaxaccountings.com",
      "logo": "https://www.jptaxaccountings.com/logo.png",
      "description": "Expert remote tax & payroll services across Indiana.",
      "telephone": "+1-317-779-7406",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Greenwood",
        "addressRegion": "IN",
        "addressCountry": "US"
      }
    }
    </script>
</head>
<body class="bg-background text-foreground font-sans antialiased">
    @yield('content')
</body>
</html>
