<!DOCTYPE html>
<html lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>{{ isset($countryPage) ? 'Edit Country Page: ' . $countryPage->country_name : 'Create Country Landing Page' }} | Admin Panel</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @include('admin.link')
    <style>
        .nav-tabs .nav-link { color: #495057; font-weight: 600; padding: 12px 20px; border-radius: 8px 8px 0 0; }
        .nav-tabs .nav-link.active { color: #856404; background-color: #fff; border-color: #dee2e6 #dee2e6 #fff; border-top: 3px solid #C9A84C; font-weight: 700; }
        .tab-content { background: #fff; border: 1px solid #dee2e6; border-top: none; padding: 30px; border-radius: 0 0 8px 8px; }
        .form-section-title { font-size: 1.1rem; font-weight: 700; color: #1C1209; margin-bottom: 20px; padding-bottom: 8px; border-bottom: 2px solid #FAF8F3; }
        .repeater-card { background: #FAF8F3; border: 1px solid #EAE5D9; border-radius: 10px; padding: 18px; margin-bottom: 15px; }
    </style>
</head>
<body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
<div class="app-wrapper">
    @include('admin.header')
    <main class="app-main">
        <div class="app-content-header">
            <div class="container-fluid">
                <div class="row align-items-center">
                    <div class="col-sm-6">
                        <h3 class="mb-0">
                            <i class="bi bi-globe text-warning me-2"></i>
                            {{ isset($countryPage) ? 'Edit Country Page: ' . $countryPage->country_name : 'Create Country Landing Page' }}
                        </h3>
                    </div>
                    <div class="col-sm-6 text-end">
                        <a href="{{ url('admin/country-pages') }}" class="btn btn-outline-secondary">
                            <i class="bi bi-arrow-left me-1"></i> Back to All Pages
                        </a>
                        @if(isset($countryPage))
                            <a href="{{ url('/country/' . $countryPage->slug) }}" target="_blank" class="btn btn-primary ms-2">
                                <i class="bi bi-box-arrow-up-right me-1"></i> View Live Page
                            </a>
                        @endif
                    </div>
                </div>
            </div>
        </div>
        <div class="app-content">
            <div class="container-fluid">
                @if(isset($errors) && $errors->any())
                    <div class="alert alert-danger alert-dismissible fade show" role="alert">
                        <strong><i class="bi bi-exclamation-triangle-fill me-2"></i> Please fix the errors below:</strong>
                        <ul class="mb-0 mt-2">
                            @foreach($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif

                @php
                    $isEdit = isset($countryPage);
                    $actionUrl = $isEdit ? url('admin/country-pages/update/' . $countryPage->id) : url('admin/country-pages/store');
                    
                    // Default values for new pages
                    $cName = $isEdit ? $countryPage->country_name : '';
                    $cCode = $isEdit ? $countryPage->country_code : '';
                    $cFlag = $isEdit ? $countryPage->flag_emoji : '🇺🇸';
                    $cSlug = $isEdit ? $countryPage->slug : '';
                    $cTitle = $isEdit ? $countryPage->title : 'Real Estate & Properties for Sale in [Country]';
                    $cMetaTitle = $isEdit ? $countryPage->meta_title : 'Real Estate & Homes for Sale in [Country] | Sell With Gurvinder';
                    $cMetaDesc = $isEdit ? $countryPage->meta_description : 'Discover top real estate listings, homes for sale, commercial property, and land investment opportunities in [Country] with expert guide Gurvinder Singh.';
                    $cMetaKw = $isEdit ? $countryPage->meta_keywords : 'Real Estate in [Country], Homes for Sale [Country], Property Investment [Country], Buy Land [Country]';
                    $cStatus = $isEdit ? $countryPage->status : true;

                    // Hero defaults
                    $hTag = $isEdit ? $countryPage->hero_tag : 'Real Estate Listings · [Country]';
                    $hTitle = $isEdit ? $countryPage->hero_title : 'Real Estate & Homes for Sale in [Country]';
                    $hDesc = $isEdit ? $countryPage->hero_desc : 'Explore premier real estate, residential homes, land parcels, and commercial investments in [Country]. Gurvinder Singh delivers expert guidance with genuine local market knowledge.';
                    $s1Num = $isEdit ? $countryPage->stat1_num : '100K+';
                    $s1Lbl = $isEdit ? $countryPage->stat1_lbl : 'Population / Demand';
                    $s2Num = $isEdit ? $countryPage->stat2_num : 'Top 5';
                    $s2Lbl = $isEdit ? $countryPage->stat2_lbl : 'Market Growth';
                    $s3Num = $isEdit ? $countryPage->stat3_num : 'High';
                    $s3Lbl = $isEdit ? $countryPage->stat3_lbl : 'ROI Potential';
                    $s4Num = $isEdit ? $countryPage->stat4_num : 'A+';
                    $s4Lbl = $isEdit ? $countryPage->stat4_lbl : 'Living Quality';

                    // Strip items defaults
                    $strips = $isEdit && $countryPage->strip_items ? $countryPage->strip_items : [
                        ['icon' => 'fa-solid fa-chart-line', 'title' => 'Rapid Growth', 'desc' => 'High demand market area'],
                        ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top Infrastructure', 'desc' => 'Schools, transit & amenities'],
                        ['icon' => 'fa-solid fa-road', 'title' => 'Strategic Location', 'desc' => 'Prime connectivity corridors'],
                        ['icon' => 'fa-solid fa-house-chimney', 'title' => 'New Projects', 'desc' => 'Active residential expansion']
                    ];

                    // About section defaults
                    $abEyebrow = $isEdit ? $countryPage->about_eyebrow : 'About [Country] Market';
                    $abH2 = $isEdit ? $countryPage->about_h2 : 'Premier Property Destination';
                    $abLead = $isEdit ? $countryPage->about_lead : '[Country] has become one of the most attractive real estate destinations for home buyers, expanding families, and global property investors.';
                    $abDesc = $isEdit ? $countryPage->about_desc : 'Whether you are buying your first residence, expanding your portfolio into commercial assets, or looking to sell your existing property at peak market value, Sell With Gurvinder provides full-spectrum brokerage services customized to your goals.';

                    // Area Cards defaults
                    $areas = $isEdit && $countryPage->area_cards ? $countryPage->area_cards : [
                        ['icon' => 'fa-solid fa-star', 'title' => 'Metropolitan & Urban Centers', 'desc' => 'Thriving city districts with modern high-rises, commercial offices, and vibrant neighborhood amenities.'],
                        ['icon' => 'fa-solid fa-rocket', 'title' => 'Suburban Communities', 'desc' => 'Fast-growing residential neighborhoods with top-rated schools, parks, and custom single-family homes.'],
                        ['icon' => 'fa-solid fa-plane', 'title' => 'Commercial & Industrial Hubs', 'desc' => 'Strategic economic zones perfect for retail storefronts, warehousing, and high-yield real estate investments.']
                    ];

                    // Agent Card defaults
                    $agFocus = $isEdit ? $countryPage->agent_focus : 'Residential & Commercial Real Estate';
                    $agCoverage = $isEdit ? $countryPage->agent_coverage : '[Country] Regional Coverage';
                    $agCities = $isEdit ? $countryPage->agent_cities : 'Major Metropolitan & Suburban Areas';
                    $agLicense = $isEdit ? $countryPage->agent_license : 'Licensed Real Estate Brokerage';
                    $agResponse = $isEdit ? $countryPage->agent_response : 'Within 2 business hours';

                    // Services grid defaults
                    $svcEyebrow = $isEdit ? $countryPage->services_eyebrow : 'Our Services';
                    $svcH2 = $isEdit ? $countryPage->services_h2 : 'How We Help You in [Country]';
                    $svcLead = $isEdit ? $countryPage->services_lead : 'Expert full-service real estate support for buyers, sellers, renters, and investors across all regions.';
                    $services = $isEdit && $countryPage->services_list ? $countryPage->services_list : [
                        ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Property', 'desc' => 'Navigate the market with expert guidance, strategic price negotiation, and early access to off-market listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                        ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Property', 'desc' => 'Expert pricing strategy, professional photography, digital marketing, and targeted outreach to maximize sale value.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                        ['icon' => 'fa-solid fa-key', 'title' => 'Leasing & Rental', 'desc' => 'Find verified luxury rentals or list your rental portfolio with complete tenant screening and lease management.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                        ['icon' => 'fa-solid fa-building-columns', 'title' => 'Real Estate Investment', 'desc' => 'Identify high-ROI properties backed by real market analytics and growth trajectory data.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
                    ];

                    // Why Choose Us defaults
                    $whyEyebrow = $isEdit ? $countryPage->why_eyebrow : 'Why Choose Us';
                    $whyH2 = $isEdit ? $countryPage->why_h2 : 'The Local & Global Advantage';
                    $whyLead = $isEdit ? $countryPage->why_lead : 'Gurvinder Singh brings deep local insights and global network reach to every transaction, ensuring seamless success.';
                    $whyBadges = $isEdit && $countryPage->why_badges ? $countryPage->why_badges : ['Licensed Broker', 'Fast Response', 'Multilingual Support'];
                    $whyPoints = $isEdit && $countryPage->why_points ? $countryPage->why_points : [
                        ['num' => '01', 'title' => 'Deep Market Knowledge', 'desc' => 'Accurate valuation, localized neighborhood analytics, and strategic timing on every deal.'],
                        ['num' => '02', 'title' => 'Full-Service Representation', 'desc' => 'From initial search and paperwork to closing table execution — we handle every detail.'],
                        ['num' => '03', 'title' => 'Transparent Communication', 'desc' => 'Honest guidance without aggressive sales pressure. Your long-term success is our priority.'],
                        ['num' => '04', 'title' => 'Multilingual Advisory', 'desc' => 'Serving diverse clients seamlessly in English, Punjabi, Hindi, and Spanish.']
                    ];

                    // FAQ & CTA defaults
                    $faqs = $isEdit && $countryPage->faqs_list ? $countryPage->faqs_list : [
                        ['question' => 'How do I start buying property in [Country]?', 'answer' => 'Contact Gurvinder Singh at 317-832-6775 or send an inquiry. We will review your goals, budget, and desired location, then present curated listings.'],
                        ['question' => 'What is the real estate outlook in [Country]?', 'answer' => '[Country] continues to demonstrate steady appreciation, robust rental yields, and high demand across prime residential and commercial corridors.'],
                        ['question' => 'Can Gurvinder help international buyers or investors?', 'answer' => 'Yes! We specialize in assisting both local residents and international investors with seamless property acquisition, documentation, and advisory.']
                    ];
                    $ctaEyebrow = $isEdit ? $countryPage->cta_eyebrow : 'Ready to Get Started?';
                    $ctaH2 = $isEdit ? $countryPage->cta_h2 : 'Find Your Perfect Property in [Country]';
                    $ctaDesc = $isEdit ? $countryPage->cta_desc : 'Connect with Gurvinder Singh today for a confidential consultation. Buying, selling, or investing — we are ready to guide you.';
                @endphp

                <form action="{{ $actionUrl }}" method="POST" enctype="multipart/form-data">
                    @csrf

                    <!-- TAB NAVIGATION -->
                    <ul class="nav nav-tabs" id="countryTab" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="general-tab" data-bs-toggle="tab" data-bs-target="#general" type="button" role="tab">
                                <i class="bi bi-gear-fill me-1"></i> 1. General & SEO
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="hero-tab" data-bs-toggle="tab" data-bs-target="#hero" type="button" role="tab">
                                <i class="bi bi-card-heading me-1"></i> 2. Hero & Stats
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="strip-overview-tab" data-bs-toggle="tab" data-bs-target="#strip-overview" type="button" role="tab">
                                <i class="bi bi-layout-three-columns me-1"></i> 3. Strip & Overview
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="regions-tab" data-bs-toggle="tab" data-bs-target="#regions" type="button" role="tab">
                                <i class="bi bi-building me-1"></i> 4. Regions & Cities
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="services-tab" data-bs-toggle="tab" data-bs-target="#services" type="button" role="tab">
                                <i class="bi bi-award-fill me-1"></i> 5. Services & Advantage
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="faq-cta-tab" data-bs-toggle="tab" data-bs-target="#faq-cta" type="button" role="tab">
                                <i class="bi bi-question-circle-fill me-1"></i> 6. FAQ & CTA
                            </button>
                        </li>
                    </ul>

                    <!-- TAB CONTENT -->
                    <div class="tab-content" id="countryTabContent">
                        
                        <!-- TAB 1: GENERAL & SEO -->
                        <div class="tab-pane fade show active" id="general" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-info-circle-fill text-warning me-2"></i>Country Details & URL Settings</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Country Name <span class="text-danger">*</span></label>
                                    <input type="text" name="country_name" class="form-control" value="{{ old('country_name', $cName) }}" placeholder="e.g. United States, Canada, India" required>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label font-weight-bold">Country Code</label>
                                    <input type="text" name="country_code" class="form-control" value="{{ old('country_code', $cCode) }}" placeholder="e.g. US, CA, IN">
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label font-weight-bold">Flag Emoji / Icon</label>
                                    <input type="text" name="flag_emoji" class="form-control" value="{{ old('flag_emoji', $cFlag) }}" placeholder="e.g. 🇺🇸, 🇨🇦, 🇮🇳">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">URL Slug (e.g. united-states)</label>
                                    <input type="text" name="slug" class="form-control" value="{{ old('slug', $cSlug) }}" placeholder="Leave blank to auto-generate from Country Name">
                                    <small class="text-muted">Will produce live website URL: <code>/country/{{ $cSlug ?: 'your-slug' }}</code></small>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Active Status</label>
                                    <div class="form-check form-switch fs-5 mt-1">
                                        <input class="form-check-input" type="checkbox" name="status" value="1" {{ $cStatus ? 'checked' : '' }}>
                                        <label class="form-check-label fs-6 ms-2">Published & Visible on Website</label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-search text-warning me-2"></i>SEO & Search Engine Information</div>
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Browser Title</label>
                                    <input type="text" name="title" class="form-control" value="{{ old('title', $cTitle) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Meta Title (SEO)</label>
                                    <input type="text" name="meta_title" class="form-control" value="{{ old('meta_title', $cMetaTitle) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Meta Description (SEO)</label>
                                    <textarea name="meta_description" class="form-control" rows="2">{{ old('meta_description', $cMetaDesc) }}</textarea>
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Meta Keywords</label>
                                    <input type="text" name="meta_keywords" class="form-control" value="{{ old('meta_keywords', $cMetaKw) }}" placeholder="Comma separated keywords">
                                </div>
                            </div>
                        </div>

                        <!-- TAB 2: HERO & STATS -->
                        <div class="tab-pane fade" id="hero" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-card-heading text-warning me-2"></i>Hero Banner Section</div>
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Hero Tag Badge</label>
                                    <input type="text" name="hero_tag" class="form-control" value="{{ old('hero_tag', $hTag) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Hero Background Image</label>
                                    <input type="file" name="hero_bg_image" class="form-control" accept="image/*">
                                    @if($isEdit && $countryPage->hero_bg_image)
                                        <small class="text-success">Current: {{ $countryPage->hero_bg_image }}</small>
                                    @endif
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Hero H1 Title</label>
                                    <input type="text" name="hero_title" class="form-control" value="{{ old('hero_title', $hTitle) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Hero Subtitle / Description</label>
                                    <textarea name="hero_desc" class="form-control" rows="3">{{ old('hero_desc', $hDesc) }}</textarea>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-bar-chart-fill text-warning me-2"></i>Hero Glassmorphic Stat Counter Cards (4 Items)</div>
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 1 Number</label>
                                        <input type="text" name="stat1_num" class="form-control mb-2" value="{{ old('stat1_num', $s1Num) }}">
                                        <label class="form-label fw-bold">Stat 1 Label</label>
                                        <input type="text" name="stat1_lbl" class="form-control" value="{{ old('stat1_lbl', $s1Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 2 Number</label>
                                        <input type="text" name="stat2_num" class="form-control mb-2" value="{{ old('stat2_num', $s2Num) }}">
                                        <label class="form-label fw-bold">Stat 2 Label</label>
                                        <input type="text" name="stat2_lbl" class="form-control" value="{{ old('stat2_lbl', $s2Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 3 Number</label>
                                        <input type="text" name="stat3_num" class="form-control mb-2" value="{{ old('stat3_num', $s3Num) }}">
                                        <label class="form-label fw-bold">Stat 3 Label</label>
                                        <input type="text" name="stat3_lbl" class="form-control" value="{{ old('stat3_lbl', $s3Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 4 Number</label>
                                        <input type="text" name="stat4_num" class="form-control mb-2" value="{{ old('stat4_num', $s4Num) }}">
                                        <label class="form-label fw-bold">Stat 4 Label</label>
                                        <input type="text" name="stat4_lbl" class="form-control" value="{{ old('stat4_lbl', $s4Lbl) }}">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 3: STRIP & OVERVIEW -->
                        <div class="tab-pane fade" id="strip-overview" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-menu-app-fill text-warning me-2"></i>Highlight Strip Bar (4 Items)</div>
                            <div class="row g-3">
                                @for($i = 0; $i < 4; $i++)
                                    @php $st = $strips[$i] ?? ['icon' => 'fa-solid fa-check', 'title' => '', 'desc' => '']; @endphp
                                    <div class="col-md-3">
                                        <div class="repeater-card">
                                            <h6 class="fw-bold mb-2">Strip Item #{{ $i + 1 }}</h6>
                                            <label class="form-label small">FontAwesome Icon Class</label>
                                            <input type="text" name="strip_items[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $st['icon'] }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="strip_items[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $st['title'] }}">
                                            <label class="form-label small">Subtext / Description</label>
                                            <input type="text" name="strip_items[{{ $i }}][desc]" class="form-control form-control-sm" value="{{ $st['desc'] }}">
                                        </div>
                                    </div>
                                @endfor
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-file-text-fill text-warning me-2"></i>About & Market Overview Section</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Section Eyebrow</label>
                                    <input type="text" name="about_eyebrow" class="form-control" value="{{ old('about_eyebrow', $abEyebrow) }}">
                                </div>
                                <div class="col-md-8">
                                    <label class="form-label font-weight-bold">Section H2 Title</label>
                                    <input type="text" name="about_h2" class="form-control" value="{{ old('about_h2', $abH2) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Lead Paragraph</label>
                                    <textarea name="about_lead" class="form-control" rows="2">{{ old('about_lead', $abLead) }}</textarea>
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Full Market Overview Description</label>
                                    <textarea name="about_desc" class="form-control" rows="3">{{ old('about_desc', $abDesc) }}</textarea>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-person-badge-fill text-warning me-2"></i>Specialist Card (Right Sidebar)</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Area of Focus</label>
                                    <input type="text" name="agent_focus" class="form-control" value="{{ old('agent_focus', $agFocus) }}">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Coverage Area</label>
                                    <input type="text" name="agent_coverage" class="form-control" value="{{ old('agent_coverage', $agCoverage) }}">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Key Cities / Regions</label>
                                    <input type="text" name="agent_cities" class="form-control" value="{{ old('agent_cities', $agCities) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">License Information</label>
                                    <input type="text" name="agent_license" class="form-control" value="{{ old('agent_license', $agLicense) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Response Time</label>
                                    <input type="text" name="agent_response" class="form-control" value="{{ old('agent_response', $agResponse) }}">
                                </div>
                            </div>
                        </div>

                        <!-- TAB 4: REGIONS & CITIES -->
                        <div class="tab-pane fade" id="regions" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-geo-alt-fill text-warning me-2"></i>Featured Area & Region Cards (3 Cards)</div>
                            <p class="text-muted small mb-3">These cards appear in the About section to showcase top cities or market regions within this country.</p>
                            
                            <div class="row g-3">
                                @for($i = 0; $i < 3; $i++)
                                    @php $area = $areas[$i] ?? ['icon' => 'fa-solid fa-location-dot', 'title' => '', 'desc' => '']; @endphp
                                    <div class="col-md-4">
                                        <div class="repeater-card">
                                            <h6 class="fw-bold mb-2">Area Card #{{ $i + 1 }}</h6>
                                            <label class="form-label small">FontAwesome Icon Class</label>
                                            <input type="text" name="area_cards[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $area['icon'] }}">
                                            <label class="form-label small">City / Region Name</label>
                                            <input type="text" name="area_cards[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $area['title'] }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="area_cards[{{ $i }}][desc]" class="form-control form-control-sm" rows="3">{{ $area['desc'] }}</textarea>
                                        </div>
                                    </div>
                                @endfor
                            </div>
                        </div>

                        <!-- TAB 5: SERVICES & ADVANTAGE -->
                        <div class="tab-pane fade" id="services" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-briefcase-fill text-warning me-2"></i>Services Grid Section (4 Cards)</div>
                            <div class="row g-3 mb-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Section Eyebrow</label>
                                    <input type="text" name="services_eyebrow" class="form-control" value="{{ old('services_eyebrow', $svcEyebrow) }}">
                                </div>
                                <div class="col-md-8">
                                    <label class="form-label font-weight-bold">Section H2 Title</label>
                                    <input type="text" name="services_h2" class="form-control" value="{{ old('services_h2', $svcH2) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Section Lead Paragraph</label>
                                    <textarea name="services_lead" class="form-control" rows="2">{{ old('services_lead', $svcLead) }}</textarea>
                                </div>
                            </div>

                            <div class="row g-3">
                                @for($i = 0; $i < 4; $i++)
                                    @php $sc = $services[$i] ?? ['icon' => 'fa-solid fa-house', 'title' => '', 'desc' => '', 'link_text' => 'Learn More', 'link_url' => '/contact']; @endphp
                                    <div class="col-md-3">
                                        <div class="repeater-card">
                                            <h6 class="fw-bold mb-2">Service Card #{{ $i + 1 }}</h6>
                                            <label class="form-label small">FontAwesome Icon</label>
                                            <input type="text" name="services_list[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $sc['icon'] }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="services_list[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $sc['title'] }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="services_list[{{ $i }}][desc]" class="form-control form-control-sm mb-2" rows="3">{{ $sc['desc'] }}</textarea>
                                            <label class="form-label small">Link Text</label>
                                            <input type="text" name="services_list[{{ $i }}][link_text]" class="form-control form-control-sm mb-2" value="{{ $sc['link_text'] }}">
                                            <label class="form-label small">Link URL</label>
                                            <input type="text" name="services_list[{{ $i }}][link_url]" class="form-control form-control-sm" value="{{ $sc['link_url'] }}">
                                        </div>
                                    </div>
                                @endfor
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-shield-check text-warning me-2"></i>Why Choose Us / Advantage Section</div>
                            <div class="row g-3 mb-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Eyebrow</label>
                                    <input type="text" name="why_eyebrow" class="form-control" value="{{ old('why_eyebrow', $whyEyebrow) }}">
                                </div>
                                <div class="col-md-8">
                                    <label class="form-label font-weight-bold">Section H2 Title</label>
                                    <input type="text" name="why_h2" class="form-control" value="{{ old('why_h2', $whyH2) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Lead Paragraph</label>
                                    <textarea name="why_lead" class="form-control" rows="2">{{ old('why_lead', $whyLead) }}</textarea>
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Trust Badges (3 items)</label>
                                    <div class="row g-2">
                                        <div class="col-md-4"><input type="text" name="why_badges[0]" class="form-control" value="{{ $whyBadges[0] ?? 'Licensed Brokerage' }}"></div>
                                        <div class="col-md-4"><input type="text" name="why_badges[1]" class="form-control" value="{{ $whyBadges[1] ?? 'Fast Response' }}"></div>
                                        <div class="col-md-4"><input type="text" name="why_badges[2]" class="form-control" value="{{ $whyBadges[2] ?? 'Multilingual Support' }}"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row g-3">
                                @for($i = 0; $i < 4; $i++)
                                    @php $wp = $whyPoints[$i] ?? ['num' => sprintf('%02d', $i+1), 'title' => '', 'desc' => '']; @endphp
                                    <div class="col-md-3">
                                        <div class="repeater-card">
                                            <h6 class="fw-bold mb-2">Advantage Point #{{ $i + 1 }}</h6>
                                            <label class="form-label small">Number (e.g. 01, 02)</label>
                                            <input type="text" name="why_points[{{ $i }}][num]" class="form-control form-control-sm mb-2" value="{{ $wp['num'] }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="why_points[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $wp['title'] }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="why_points[{{ $i }}][desc]" class="form-control form-control-sm" rows="3">{{ $wp['desc'] }}</textarea>
                                        </div>
                                    </div>
                                @endfor
                            </div>
                        </div>

                        <!-- TAB 6: FAQ & CTA -->
                        <div class="tab-pane fade" id="faq-cta" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-patch-question-fill text-warning me-2"></i>Frequently Asked Questions (Accordion)</div>
                            
                            <div id="faq-container">
                                @foreach($faqs as $index => $faq)
                                    <div class="repeater-card faq-row">
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <h6 class="fw-bold m-0">FAQ #{{ $index + 1 }}</h6>
                                            <button type="button" class="btn btn-sm btn-outline-danger remove-faq-btn" onclick="this.closest('.faq-row').remove()"><i class="bi bi-trash"></i> Remove</button>
                                        </div>
                                        <div class="mb-2">
                                            <label class="form-label small fw-bold">Question</label>
                                            <input type="text" name="faqs_list[{{ $index }}][question]" class="form-control" value="{{ $faq['question'] }}">
                                        </div>
                                        <div>
                                            <label class="form-label small fw-bold">Answer</label>
                                            <textarea name="faqs_list[{{ $index }}][answer]" class="form-control" rows="2">{{ $faq['answer'] }}</textarea>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                            <button type="button" class="btn btn-outline-primary mt-2 mb-4" id="add-faq-btn">
                                <i class="bi bi-plus-circle me-1"></i> Add Another FAQ Item
                            </button>

                            <div class="form-section-title mt-4"><i class="bi bi-megaphone-fill text-warning me-2"></i>Bottom Call-To-Action (CTA) Banner</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">CTA Eyebrow</label>
                                    <input type="text" name="cta_eyebrow" class="form-control" value="{{ old('cta_eyebrow', $ctaEyebrow) }}">
                                </div>
                                <div class="col-md-8">
                                    <label class="form-label font-weight-bold">CTA H2 Title</label>
                                    <input type="text" name="cta_h2" class="form-control" value="{{ old('cta_h2', $ctaH2) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">CTA Subtitle / Description</label>
                                    <textarea name="cta_desc" class="form-control" rows="2">{{ old('cta_desc', $ctaDesc) }}</textarea>
                                </div>
                            </div>
                        </div>

                    </div> <!-- END TAB CONTENT -->

                    <!-- STICKY SUBMIT FOOTER -->
                    <div class="card-footer bg-white py-3 mt-4 rounded border d-flex justify-content-between align-items-center">
                        <a href="{{ url('admin/country-pages') }}" class="btn btn-light border">Cancel</a>
                        <button type="submit" class="btn btn-warning text-dark font-weight-bold px-4 py-2 fs-6 shadow-sm">
                            <i class="bi bi-save-fill me-1"></i> {{ $isEdit ? 'Save Changes' : 'Create Country Landing Page' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </main>
    @include('admin.footer')
</div>
@include('admin.script')

<script>
    document.getElementById('add-faq-btn').addEventListener('click', function() {
        var container = document.getElementById('faq-container');
        var count = container.querySelectorAll('.faq-row').length;
        var div = document.createElement('div');
        div.className = 'repeater-card faq-row';
        div.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <h6 class="fw-bold m-0">FAQ #${count + 1}</h6>
                <button type="button" class="btn btn-sm btn-outline-danger remove-faq-btn" onclick="this.closest('.faq-row').remove()"><i class="bi bi-trash"></i> Remove</button>
            </div>
            <div class="mb-2">
                <label class="form-label small fw-bold">Question</label>
                <input type="text" name="faqs_list[${count}][question]" class="form-control" placeholder="Enter question here">
            </div>
            <div>
                <label class="form-label small fw-bold">Answer</label>
                <textarea name="faqs_list[${count}][answer]" class="form-control" rows="2" placeholder="Enter answer here"></textarea>
            </div>
        `;
        container.appendChild(div);
    });
</script>
</body>
</html>
