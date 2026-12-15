$counties = @(
    @{
        name = "johnson"
        title = "Johnson County"
        hero = "johnson.webp"
        focus = "Land for Sale in Johnson County Indiana"
        desc = "Johnson County, home to Greenwood and Franklin, is one of the fastest-growing counties in Central Indiana. From suburban family homes to open land parcels, Johnson County offers incredible value for buyers, sellers, and investors alike."
        buy_text = "Find residential homes, land parcels, and new construction in Johnson County's growing suburbs including Greenwood, Bargersville, and Franklin."
        sell_text = "Sell your Johnson County property fast with strategic pricing and professional listing services tailored to this high-demand market."
        rent_text = "Explore rental options and rent-to-own programs in Johnson County - from starter homes to family neighborhoods."
        invest_text = "Johnson County is one of Indiana's top growth counties. Land and residential investment here offers strong long-term ROI."
    },
    @{
        name = "marion"
        title = "Marion County"
        hero = "marion.webp"
        focus = "Real Estate & Historic Listings in Marion County Indiana"
        desc = "Marion County is the heartbeat of Indiana, home to Indianapolis. With historic neighborhoods like Irvington, Broad Ripple, and Fountain Square alongside new developments, Marion County offers the most diverse real estate market in the state."
        buy_text = "Buy historic homes, urban condos, or investment properties across Indianapolis and Marion County's vibrant neighborhoods."
        sell_text = "Sell your Marion County or Indianapolis property with expert pricing strategy and targeted marketing in a competitive market."
        rent_text = "Find rentals in Indianapolis's most sought-after neighborhoods - from urban apartments to family homes with rent-to-own options."
        invest_text = "Marion County offers unmatched investment potential - commercial corridors, multi-family units, and gentrifying neighborhoods with strong upside."
    },
    @{
        name = "howard"
        title = "Howard County"
        hero = "howard.png"
        focus = "Homes for Sale in Howard County Indiana"
        desc = "Howard County, centered around Kokomo, offers affordable housing with strong community roots. Whether you're buying your first home or looking to invest in a growing Midwestern city, Howard County provides excellent real estate value."
        buy_text = "Find affordable family homes, starter properties, and investment houses for sale in Kokomo and across Howard County."
        sell_text = "Sell your Howard County property confidently with market-appropriate pricing and our proven listing strategy."
        rent_text = "Explore rental homes and rent-to-own opportunities throughout Howard County, including Kokomo and surrounding communities."
        invest_text = "Howard County's affordable price points and revitalized downtown Kokomo make it an attractive target for residential investment."
    },
    @{
        name = "morgan"
        title = "Morgan County"
        hero = "swg6.jpg"
        focus = "Properties for Sale in Morgan County Indiana"
        desc = "Morgan County offers the perfect blend of rural character and suburban convenience. Located just southwest of Indianapolis, Martinsville and Morgan County attract buyers seeking larger lots, peaceful surroundings, and affordable pricing."
        buy_text = "Purchase homes with acreage, rural properties, or family residences in Martinsville and across Morgan County."
        sell_text = "Sell your Morgan County property with targeted marketing that highlights rural lifestyle appeal to the right buyers."
        rent_text = "Find rental properties and rent-to-own options that offer space, privacy, and Morgan County's small-town charm."
        invest_text = "Morgan County's proximity to Indianapolis and affordable land prices make it an ideal long-term investment destination."
    },
    @{
        name = "hendricks"
        title = "Hendricks County"
        hero = "swg7.jpg"
        focus = "Real Estate Listings in Hendricks County Indiana"
        desc = "Hendricks County - home to Avon, Plainfield, and Danville - is consistently rated among Indiana's best places to live and raise a family. With excellent schools, strong communities, and growing commercial districts, it's a premier real estate destination."
        buy_text = "Buy family homes in Avon, Plainfield, Brownsburg, and Danville - some of Indiana's most desirable communities."
        sell_text = "Sell your Hendricks County home in a strong seller's market with buyers eager to move into this premier Indianapolis suburb."
        rent_text = "Explore rental homes and flexible rent-to-own programs in Hendricks County's family-friendly communities."
        invest_text = "Hendricks County's strong school districts and growing commercial base create excellent conditions for property investment."
    },
    @{
        name = "putnam"
        title = "Putnam County"
        hero = "johnson.webp"
        focus = "Houses for Sale in Putnam County Indiana"
        desc = "Putnam County, home to Greencastle and DePauw University, blends small-town Hoosier culture with growing real estate opportunity. Buyers seeking rural retreats, affordable homes, and land parcels will find tremendous value here."
        buy_text = "Find houses, rural properties, and land for sale in Greencastle and throughout beautiful Putnam County, Indiana."
        sell_text = "List your Putnam County home with a strategic approach tailored to buyers looking for Hoosier small-town living."
        rent_text = "Discover rental homes and rent-to-own opportunities in Putnam County's peaceful rural communities."
        invest_text = "Putnam County offers affordable land and property prices with proximity to I-70, making it an attractive buy-and-hold market."
    },
    @{
        name = "hamilton"
        title = "Hamilton County"
        hero = "marion.webp"
        focus = "Premium Residential Real Estate in Hamilton County Indiana"
        desc = "Hamilton County - including Carmel, Fishers, Noblesville, and Westfield - is Indiana's premier residential market. Known for excellent schools, high incomes, and premium properties, Hamilton County represents the top tier of Indiana real estate."
        buy_text = "Purchase premium homes in Carmel, Fishers, Noblesville, and Westfield - Indiana's most sought-after residential communities."
        sell_text = "Sell your Hamilton County home at top dollar with expert positioning in this competitive premium real estate market."
        rent_text = "Find upscale rental homes and flexible leasing options throughout Hamilton County's premier communities."
        invest_text = "Hamilton County's consistent appreciation and high-income demographics make it one of Indiana's safest and strongest investment markets."
    },
    @{
        name = "hancock"
        title = "Hancock County"
        hero = "johnson.webp"
        focus = "Houses for Sale in Hancock County Indiana"
        desc = "Hancock County, home to Greenfield - the birthplace of poet James Whitcomb Riley - combines Hoosier heritage with modern growth. Located just east of Indianapolis, Hancock County is attracting buyers who want suburban convenience with more space."
        buy_text = "Find houses and properties for sale in Greenfield and across Hancock County - great value just east of Indianapolis."
        sell_text = "Sell your Hancock County property as the market grows and more buyers discover this hidden gem east of Indianapolis."
        rent_text = "Explore rental homes and rent-to-own properties in Hancock County's welcoming communities."
        invest_text = "Hancock County's infrastructure growth and Indianapolis spillover demand create excellent conditions for real estate investment."
    },
    @{
        name = "boone"
        title = "Boone County"
        hero = "johnson.webp"
        focus = "Commercial Real Estate in Boone County Indiana"
        desc = "Boone County - home to Zionsville and Lebanon - is one of Indiana's fastest-growing markets for both commercial and residential real estate. With I-65 and US-421 access, Boone County is a strategic hub for business investment and upscale residential living."
        buy_text = "Buy residential and commercial properties in Zionsville and Lebanon - Boone County's most dynamic growth markets."
        sell_text = "Sell your Boone County property with confidence as commercial and residential demand continues to surge along the I-65 corridor."
        rent_text = "Find rental spaces for residential and commercial needs as Boone County's business district continues to expand."
        invest_text = "Boone County's I-65 frontage, commercial zoning, and rapid population growth make it Indiana's top commercial real estate investment destination."
    }
)

$nav = @"
<!-- ============ TOP INFO BAR ============ -->
<div class="top-bar">
  <div class="top-bar-inner">
    <div class="top-bar-left">
      <span>📞</span>
      <a href="tel:317-832-6775">317-832-6775</a>
      <span>·</span>
      <a href="tel:317-209-7775">317-209-7775</a>
      <span>·</span>
      <a href="mailto:Info@sellwithgurvinder.com">Info@sellwithgurvinder.com</a>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-socials">
        <a href="https://www.facebook.com/gurvinder.singh.502578" target="_blank"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="https://www.instagram.com/megurvindersingh2023/" target="_blank"><i class="fa-brands fa-instagram"></i></a>
        <a href="https://www.tiktok.com/@gurvindersinghrealtor" target="_blank"><i class="fa-brands fa-tiktok"></i></a>
      </div>
      <select class="lang-switcher" title="Language">
        <option>English</option>
        <option>Español</option>
        <option>Haitian Creole</option>
        <option>हिन्दी</option>
        <option>ਪੰਜਾਬੀ</option>
        <option>မြန်မာဘာသာ</option>
      </select>
    </div>
  </div>
</div>
<header class="site-header" id="siteHeader">
  <div class="nav-wrap" id="navWrap">
    <a href="../index.html" class="brand">
      <img src="../assets/images/logo.png" alt="Sell With Gurvinder Logo" class="brand-logo">
      <span class="brand-text">Sell With <em>Gurvinder</em></span>
    </a>
    <nav class="main-nav" id="mainNav">
      <a href="../index.html">Home</a>
      <a href="../index.html#pillars">Buy</a>
      <a href="../index.html#pillars">Sell</a>
      <a href="../index.html#properties">Properties</a>
      <a href="../about.html">About</a>
      <a href="../contact.html">Contact</a>
    </nav>
    <a href="../contact.html" class="nav-cta">Get Started →</a>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
"@

$footer = @"
<footer class="site-footer">
  <div class="section-inner footer-grid">
    <div class="footer-brand">
      <img src="../assets/images/logo.png" alt="Sell With Gurvinder" style="height:50px; margin-bottom:14px;">
      <p>Your Trusted Partner in Indiana Real Estate.<br>Licensed statewide, based in Greenwood.</p>
    </div>
    <div class="footer-col">
      <h5>Services</h5>
      <a href="../index.html#pillars">Buy</a>
      <a href="../index.html#pillars">Sell</a>
      <a href="../index.html#pillars">Rent</a>
      <a href="../index.html#pillars">Invest</a>
    </div>
    <div class="footer-col">
      <h5>Counties</h5>
      <a href="johnson.html">Johnson County</a>
      <a href="marion.html">Marion County</a>
      <a href="hamilton.html">Hamilton County</a>
      <a href="howard.html">Howard County</a>
      <a href="hendricks.html">Hendricks County</a>
      <a href="morgan.html">+ More</a>
    </div>
    <div class="footer-col">
      <h5>Quick Links</h5>
      <div class="footer-tag-cloud">
        <span class="footer-tag">apartment</span>
        <span class="footer-tag">home</span>
        <span class="footer-tag">land</span>
        <span class="footer-tag">rental</span>
        <span class="footer-tag">house</span>
        <span class="footer-tag">commercial</span>
      </div>
    </div>
    <div class="footer-col">
      <h5>Contact</h5>
      <a href="tel:317-832-6775">317-832-6775</a>
      <a href="mailto:Info@sellwithgurvinder.com">Info@sellwithgurvinder.com</a>
      <span>929 Shenandoah Way, Greenwood, IN</span>
    </div>
  </div>
  <div class="footer-bottom section-inner">
    <span>&copy; 2026 Sell With Gurvinder. All rights reserved.</span>
    <div class="footer-bottom-links">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Use</a>
      <a href="../contact.html">Contact</a>
    </div>
  </div>
</footer>
"@

foreach ($c in $counties) {
    $html = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>$($c.focus) | Sell With Gurvinder</title>
  <meta name="description" content="Expert real estate services in $($c.title), Indiana. Buy, sell, rent, or invest with Gurvinder Singh - Indiana's trusted real estate agent for 20+ years.">
  <link rel="icon" href="../assets/images/logo.png">
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
<div class="grain-overlay"></div>

$nav

<!-- PAGE HERO -->
<section class="page-hero" style="background-image: url('../assets/images/$($c.hero)');">
  <div class="hero-overlay"></div>
  <div class="page-hero-inner">
    <span class="page-hero-eyebrow">$($c.title) · Indiana Real Estate</span>
    <h1 class="page-hero-title">$($c.focus)</h1>
    <div class="breadcrumb-bar">
      <a href="../index.html">Home</a>
      <span class="breadcrumb-sep">/</span>
      <a href="../index.html#counties">Counties</a>
      <span class="breadcrumb-sep">/</span>
      <span>$($c.title)</span>
    </div>
  </div>
</section>

<!-- INTRO -->
<section class="county-intro">
  <div class="section-inner">
    <div class="county-intro-text reveal">
      <span class="section-eyebrow teal">$($c.title) Real Estate</span>
      <h2>Your Expert Guide to Real Estate<br>in $($c.title)</h2>
      <p>$($c.desc)</p>
    </div>
  </div>
</section>

<!-- SERVICES -->
<section class="county-services">
  <div class="section-inner">
    <div class="section-head center reveal">
      <span class="section-eyebrow">Our Services</span>
      <h2 class="section-title">How We Help in $($c.title)</h2>
    </div>
    <div class="county-services-grid">
      <div class="county-service-card reveal">
        <div class="county-service-icon">🏠</div>
        <h3>Buy</h3>
        <p>$($c.buy_text)</p>
        <a href="../contact.html" class="btn btn-primary" style="margin-top:20px; padding:10px 22px; font-size:0.88rem;">Get Started →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">💰</div>
        <h3>Sell</h3>
        <p>$($c.sell_text)</p>
        <a href="../contact.html" class="btn btn-primary" style="margin-top:20px; padding:10px 22px; font-size:0.88rem;">Get Started →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">🏘️</div>
        <h3>Rent</h3>
        <p>$($c.rent_text)</p>
        <a href="../contact.html" class="btn btn-primary" style="margin-top:20px; padding:10px 22px; font-size:0.88rem;">Get Started →</a>
      </div>
      <div class="county-service-card reveal">
        <div class="county-service-icon">📈</div>
        <h3>Invest</h3>
        <p>$($c.invest_text)</p>
        <a href="../contact.html" class="btn btn-primary" style="margin-top:20px; padding:10px 22px; font-size:0.88rem;">Get Started →</a>
      </div>
    </div>
  </div>
</section>

<!-- CTA BAND -->
<section class="county-cta-band" style="background-image: url('../assets/lovable/editorial.jpg');">
  <div class="hero-overlay"></div>
  <div class="section-inner county-cta-content reveal">
    <h2>Ready to Buy, Sell, or Invest<br>in $($c.title)?</h2>
    <p>Get personalized real estate guidance for $($c.title) from Gurvinder Singh - Indiana's trusted agent with 20+ years of experience.</p>
    <a href="../contact.html" class="btn btn-primary btn-lg">Get Started Today</a>
  </div>
</section>

<!-- WHAT WE OFFER -->
<section class="county-offer">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Services Overview</span>
      <h2 class="section-title">What We Offer in $($c.title)</h2>
    </div>
    <div class="county-offer-wrap">
      <div class="county-offer-card reveal">
        <h4>🔑 Property Search</h4>
        <p>Access to MLS listings and off-market properties in $($c.title) tailored to your needs.</p>
      </div>
      <div class="county-offer-card reveal">
        <h4>📋 Contract Management</h4>
        <p>Full guidance through offers, counteroffers, and closing paperwork in $($c.title).</p>
      </div>
      <div class="county-offer-center reveal">
        <h3>What We Offer</h3>
        <p>Sell With Gurvinder</p>
        <p style="margin-top:10px; font-size:0.78rem; color:rgba(246,242,233,0.5);">$($c.title), Indiana</p>
      </div>
      <div class="county-offer-card reveal">
        <h4>🏦 Financing Support</h4>
        <p>Referrals to trusted Indiana lenders and guidance through the mortgage process.</p>
      </div>
      <div class="county-offer-card reveal">
        <h4>📊 Market Analysis</h4>
        <p>Detailed $($c.title) market reports and comparable sales analysis for informed decisions.</p>
      </div>
      <div class="county-offer-card reveal">
        <h4>🤝 Negotiations</h4>
        <p>Expert negotiation to maximize your outcome - whether buying or selling in $($c.title).</p>
      </div>
      <div class="county-offer-card reveal">
        <h4>🏡 Property Inspections</h4>
        <p>Coordinating inspections and navigating repair negotiations for a smooth closing.</p>
      </div>
    </div>
  </div>
</section>

<!-- WHY CHOOSE US -->
<section class="county-why">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">Why Choose Me</span>
      <h2 class="section-title">Why Clients Trust Gurvinder<br>in $($c.title)</h2>
    </div>
    <div class="county-why-grid">
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">🔍</div>
        <h4>Complete Transparency</h4>
        <p>Clear, honest communication through every phase - no surprises when it counts most.</p>
      </div>
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">📅</div>
        <h4>20+ Years of Experience</h4>
        <p>Deep expertise in $($c.title) real estate trends, values, and neighborhood dynamics.</p>
      </div>
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">📍</div>
        <h4>Local $($c.title) Knowledge</h4>
        <p>Intimate familiarity with $($c.title)'s communities, schools, and price corridors.</p>
      </div>
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">🏦</div>
        <h4>Lender Connections</h4>
        <p>Strong banking partnerships for streamlined financing and fast pre-approvals.</p>
      </div>
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">⚡</div>
        <h4>Fast Closings</h4>
        <p>Efficient process management - from first showing to signed closing documents.</p>
      </div>
      <div class="county-why-card reveal">
        <div class="county-why-icon-wrap">👥</div>
        <h4>Client-First Always</h4>
        <p>Your goals drive every decision - no quotas, no pressure, just results.</p>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="county-faqs">
  <div class="section-inner">
    <div class="section-head center reveal" style="margin-bottom:48px;">
      <span class="section-eyebrow">FAQs</span>
      <h2 class="section-title">$($c.title) Real Estate FAQs</h2>
    </div>
    <div class="faq-list reveal" style="max-width:820px; margin:0 auto;">
      <div class="faq-item open">
        <div class="faq-question">
          <h4>What is the real estate market like in $($c.title)?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>$($c.desc) Contact Gurvinder for a detailed, up-to-date market report specific to your needs in $($c.title).</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>How do I buy a home in $($c.title)?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>$($c.buy_text) Start by getting pre-approved for a mortgage, then contact Gurvinder to begin your personalized property search in $($c.title).</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>How do I sell my house fast in $($c.title)?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>$($c.sell_text) Gurvinder's market analysis and professional listing strategy ensure your $($c.title) home gets maximum exposure and the best possible price.</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>Are there rent-to-own homes in $($c.title)?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>$($c.rent_text) Gurvinder helps structure clear rent-to-own agreements that protect both parties and set you on the path to ownership.</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>Is $($c.title) a good place to invest in real estate?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>$($c.invest_text) Contact Gurvinder for a detailed investment analysis and to explore current opportunities in $($c.title).</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>How can I contact a real estate agent in $($c.title)?</h4>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
          <p>You can reach Gurvinder Singh directly by calling 317-832-6775 or 317-209-7775, emailing Info@sellwithgurvinder.com, or filling out the contact form at our Contact page. Gurvinder typically responds within the same day.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="county-testimonials testimonials">
  <div class="section-inner">
    <div class="section-head center reveal">
      <span class="section-eyebrow">Client Stories</span>
      <h2 class="section-title">What Clients Say</h2>
    </div>
    <div class="county-testimonials-grid">
      <article class="testimonial-card reveal">
        <div class="quote-mark">"</div>
        <p style="color:rgba(246,242,233,0.88);">Gurvinder helped me find the perfect property in $($c.title). The process was smooth, transparent, and stress-free from start to finish.</p>
        <div class="testimonial-by" style="border-color:rgba(255,255,255,0.1);">
          <span class="by-name">Local $($c.title) Buyer</span>
          <span class="by-role">Homeowner</span>
        </div>
      </article>
      <article class="testimonial-card reveal">
        <div class="quote-mark">"</div>
        <p style="color:rgba(246,242,233,0.88);">I sold my house fast in $($c.title) at a great price. Gurvinder's pricing strategy and marketing made all the difference.</p>
        <div class="testimonial-by" style="border-color:rgba(255,255,255,0.1);">
          <span class="by-name">$($c.title) Seller</span>
          <span class="by-role">Property Owner</span>
        </div>
      </article>
      <article class="testimonial-card reveal">
        <div class="quote-mark">"</div>
        <p style="color:rgba(246,242,233,0.88);">20+ years of experience shows. Gurvinder knew $($c.title)'s market better than anyone. Highly recommend for any real estate need.</p>
        <div class="testimonial-by" style="border-color:rgba(255,255,255,0.1);">
          <span class="by-name">Satisfied Investor</span>
          <span class="by-role">Real Estate Investor</span>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-band">
  <div class="section-inner cta-inner reveal">
    <h2>Ready to make your move<br>in $($c.title)?</h2>
    <div class="cta-actions">
      <a href="tel:317-832-6775" class="btn btn-primary btn-lg">Call 317-832-6775</a>
      <a href="../contact.html" class="btn btn-outline-light btn-lg">Send a Message</a>
    </div>
  </div>
</section>

$footer

<script src="../script.js"></script>
</body>
</html>
"@

    $outputPath = "counties\$($c.name).html"
    Set-Content -Path $outputPath -Value $html -Encoding UTF8
    Write-Host "Created: $outputPath"
}

Write-Host "`nAll 9 county pages created successfully!"
