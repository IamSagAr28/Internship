<!DOCTYPE html>
<html lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>{{ isset($countyPage) ? 'Edit County Page: ' . $countyPage->county_name : 'Create County Landing Page' }} | Admin Panel</title>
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
                            <i class="bi bi-map-fill text-warning me-2"></i>
                            {{ isset($countyPage) ? 'Edit County Page: ' . $countyPage->county_name : 'Create County Landing Page' }}
                        </h3>
                    </div>
                    <div class="col-sm-6 text-end">
                        <a href="{{ url('admin/county-pages') }}" class="btn btn-outline-secondary">
                            <i class="bi bi-arrow-left me-1"></i> Back to All Counties
                        </a>
                        @if(isset($countyPage))
                            <a href="{{ url('/' . ltrim($countyPage->slug, '/')) }}" target="_blank" class="btn btn-primary ms-2">
                                <i class="bi bi-box-arrow-up-right me-1"></i> View Live Page
                            </a>
                        @endif
                    </div>
                </div>
            </div>
        </div>
        <div class="app-content">
            <div class="container-fluid">
                @if(session('error'))
                    <div class="alert alert-danger alert-dismissible fade show" role="alert">
                        <strong><i class="bi bi-exclamation-octagon-fill me-2"></i> Error:</strong> {{ session('error') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif

                @if(session('success'))
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <strong><i class="bi bi-check-circle-fill me-2"></i> Success:</strong> {{ session('success') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                @endif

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
                    $isEdit = isset($countyPage);
                    $actionUrl = $isEdit ? url('admin/county-pages/update/' . $countyPage->id) : url('admin/county-pages/store');
                    
                    // Defaults for new pages
                    $cName = $isEdit ? $countyPage->county_name : '';
                    $bNum = $isEdit ? $countyPage->badge_num : '01 of 09';
                    $bText = $isEdit ? $countyPage->badge_text : 'Real Estate Listings';
                    $bEmoji = $isEdit ? $countyPage->badge_emoji : '🏡';
                    $cSlug = $isEdit ? $countyPage->slug : '';
                    $cRedirectFrom = $isEdit ? $countyPage->redirect_from : '';
                    $cTitle = $isEdit ? $countyPage->title : 'Real Estate & Homes for Sale in [County] County Indiana | Sell With Gurvinder';
                    $cMetaTitle = $isEdit ? $countyPage->meta_title : 'Real Estate for Sale in [County] County Indiana | Sell With Gurvinder';
                    $cMetaDesc = $isEdit ? $countyPage->meta_description : 'Discover top real estate in [County] County Indiana. Browse homes for sale, land parcels, and investment properties with Gurvinder Singh.';
                    $cMetaKw = $isEdit ? $countyPage->meta_keywords : 'Real Estate in [County] County, Homes for Sale in [County] County Indiana, Sell my house in [County]';
                    $cStatus = $isEdit ? $countyPage->status : true;

                    // Hero defaults
                    $hTag = $isEdit ? $countyPage->hero_tag : 'Real Estate Listings · Indiana';
                    $hTitle = $isEdit ? $countyPage->hero_title : 'Real Estate for Sale in [County] County Indiana';
                    $hDesc = $isEdit ? $countyPage->hero_desc : 'Explore premier family communities, fast-growing suburbs, and top-rated school districts in [County] County, Indiana with Gurvinder Singh.';
                    $s1Num = $isEdit ? $countyPage->stat1_num : '100k+';
                    $s1Lbl = $isEdit ? $countyPage->stat1_lbl : 'County Population';
                    $s2Num = $isEdit ? $countyPage->stat2_num : '20 min';
                    $s2Lbl = $isEdit ? $countyPage->stat2_lbl : 'Drive to Indianapolis';
                    $s3Num = $isEdit ? $countyPage->stat3_num : '$280k';
                    $s3Lbl = $isEdit ? $countyPage->stat3_lbl : 'Median Home Price';
                    $s4Num = $isEdit ? $countyPage->stat4_num : 'A+';
                    $s4Lbl = $isEdit ? $countyPage->stat4_lbl : 'School Rating';

                    // Strip items defaults
                    $strips = $isEdit && $countyPage->strip_items ? $countyPage->strip_items : [
                        ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top School Districts', 'desc' => 'Nationally recognized schools'],
                        ['icon' => 'fa-solid fa-road', 'title' => 'Interstate Access', 'desc' => 'Quick Indianapolis commute'],
                        ['icon' => 'fa-solid fa-chart-line', 'title' => 'Rapid Growth', 'desc' => 'Rising home values'],
                        ['icon' => 'fa-solid fa-store', 'title' => 'Strong Retail', 'desc' => 'Major shopping & dining hubs']
                    ];

                    // About section defaults
                    $abEyebrow = $isEdit ? $countyPage->about_eyebrow : 'About [County] County';
                    $abH2 = $isEdit ? $countyPage->about_h2 : 'Indiana’s Premier Suburban Destination';
                    $abLead = $isEdit ? $countyPage->about_lead : '[County] County has transformed into one of the Indianapolis metro’s most desirable places to live.';
                    $abDesc = $isEdit ? $countyPage->about_desc : 'Searching for your dream property in real estate for sale in [County] County, Indiana? Whether you are exploring new homes for sale, homes with land, or planning to sell your house, Sell With Gurvinder offers expert guidance.';

                    // Area Cards defaults
                    $areas = $isEdit && $countyPage->area_cards ? $countyPage->area_cards : [
                        ['icon' => 'fa-solid fa-star', 'title' => 'Primary Suburbs', 'desc' => 'Consistently ranked among Indiana best places to live with outstanding schools and master-planned communities.'],
                        ['icon' => 'fa-solid fa-rocket', 'title' => 'Fast-Growing Towns', 'desc' => 'Rapidly expanding communities with new construction homes and top-rated parks.'],
                        ['icon' => 'fa-solid fa-plane', 'title' => 'Commercial Corridors', 'desc' => 'Strategic hubs near major highways with strong residential and retail growth.']
                    ];

                    // Agent Card defaults
                    $agFocus = $isEdit ? $countyPage->card_focus : 'Residential & New Construction';
                    $agCoverage = $isEdit ? $countyPage->card_coverage : '[County] County, Indiana';
                    $agCities = $isEdit ? $countyPage->card_cities : 'Major Towns & Communities';
                    $agLicense = $isEdit ? $countyPage->agent_license : 'Licensed Statewide — Indiana';
                    $agResponse = $isEdit ? $countyPage->agent_response : 'Within 2 business hours';

                    // Services grid defaults
                    $svcEyebrow = $isEdit ? $countyPage->services_eyebrow : 'Our Services';
                    $svcH2 = $isEdit ? $countyPage->services_h2 : 'How We Help You in [County] County';
                    $svcLead = $isEdit ? $countyPage->services_lead : 'Expert full-service real estate support for buyers, sellers, renters, and investors across all of [County] County.';
                    $services = $isEdit && $countyPage->services_list ? $countyPage->services_list : [
                        ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Navigate competitive market conditions with expert guidance and insider access to listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                        ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Expert pricing, professional marketing, and targeted outreach to maximize sale price.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                        ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Rent-to-Own', 'desc' => 'Find your ideal rental home with flexible lease options across all communities.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                        ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'Identify high-ROI opportunities in one of Indiana’s most in-demand markets.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
                    ];

                    // Why Choose Us defaults
                    $whyEyebrow = $isEdit ? $countyPage->why_eyebrow : 'Why Choose Us';
                    $whyH2 = $isEdit ? $countyPage->why_h2 : 'The Local Advantage in [County] County';
                    $whyLead = $isEdit ? $countyPage->why_lead : 'Gurvinder Singh brings deep county market knowledge and genuine commitment to every client.';
                    $whyBadges = $isEdit && $countyPage->why_badges ? $countyPage->why_badges : ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'];
                    $whyPoints = $isEdit && $countyPage->why_points ? $countyPage->why_points : [
                        ['num' => '01', 'title' => 'Deep Local Knowledge', 'desc' => 'Accurate pricing, neighborhood insight, and strategic advantages.'],
                        ['num' => '02', 'title' => 'Full-Service Representation', 'desc' => 'Every detail managed from first search to final closing.'],
                        ['num' => '03', 'title' => 'Transparent Communication', 'desc' => 'Honest advice and regular updates — your best outcome is the priority.'],
                        ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Spanish, Hindi, and Punjabi.']
                    ];

                    // FAQ & CTA defaults
                    $faqs = $isEdit && $countyPage->faqs_list ? $countyPage->faqs_list : [
                        ['question' => 'Why is [County] County popular with families?', 'answer' => '[County] County consistently ranks among Indiana best counties for education, safety, and community amenities.'],
                        ['question' => 'Are home prices in [County] County rising?', 'answer' => 'Yes — values have grown steadily driven by strong buyer demand and limited inventory.']
                    ];
                    $ctaEyebrow = $isEdit ? $countyPage->cta_eyebrow : 'Ready to Get Started?';
                    $ctaH2 = $isEdit ? $countyPage->cta_h2 : 'Find Your Perfect Home in [County] County';
                    $ctaDesc = $isEdit ? $countyPage->cta_desc : 'Connect with Gurvinder Singh today for a no-obligation consultation. Buying, selling, or investing — we are ready to help.';
                @endphp

                <form action="{{ $actionUrl }}" method="POST" enctype="multipart/form-data">
                    @csrf

                    <!-- TAB NAVIGATION -->
                    <ul class="nav nav-tabs" id="countyTab" role="tablist">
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
                                <i class="bi bi-building me-1"></i> 4. Communities & Cities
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
                    <div class="tab-content" id="countyTabContent">
                        
                        <!-- TAB 1: GENERAL & SEO -->
                        <div class="tab-pane fade show active" id="general" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-info-circle-fill text-warning me-2"></i>County Details & Badge Badge</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">County Name <span class="text-danger">*</span></label>
                                    <input type="text" name="county_name" class="form-control" value="{{ old('county_name', $cName) }}" placeholder="e.g. Johnson County, Marion County, Hendricks County" required>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label font-weight-bold">Badge Number</label>
                                    <input type="text" name="badge_num" class="form-control" value="{{ old('badge_num', $bNum) }}" placeholder="e.g. 01 of 09">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label font-weight-bold">Focus Badge Text</label>
                                    <input type="text" name="badge_text" class="form-control" value="{{ old('badge_text', $bText) }}" placeholder="e.g. Land for Sale, Real Estate Listings">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label font-weight-bold">Badge Emoji / Icon</label>
                                    <input type="text" name="badge_emoji" class="form-control" value="{{ old('badge_emoji', $bEmoji) }}" placeholder="e.g. 🌾, 🏡, 🏠, ✨, 🏢">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Original URL / Slug <span class="text-danger">*</span></label>
                                    <input type="text" name="slug" class="form-control" value="{{ old('slug', $cSlug) }}" placeholder="e.g. johnson" required>
                                    <small class="text-muted">Original domain URL: <code>/{{ ltrim($cSlug ?: 'county-name', '/') }}</code></small>
                                </div>
                                <div class="col-md-5">
                                    <label class="form-label font-weight-bold">Assigned Redirect URL (Target SEO Page)</label>
                                    <input type="text" name="redirect_from" class="form-control" value="{{ old('redirect_from', $cRedirectFrom) }}" placeholder="e.g. johnson/houses-for-sale-in-johnson">
                                    <small class="text-muted">Visits to the original URL (or old link) will automatically 301-redirect to this target page.</small>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label font-weight-bold">Active Status</label>
                                    <div class="form-check form-switch fs-5 mt-1">
                                        <input class="form-check-input" type="checkbox" name="status" value="1" {{ $cStatus ? 'checked' : '' }}>
                                        <label class="form-check-label fs-6 ms-2">Published & Visible</label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-search text-warning me-2"></i>SEO & Search Engine Metadata</div>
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
                                    @if($isEdit && $countyPage->hero_bg_image)
                                        <small class="text-success">Current: {{ $countyPage->hero_bg_image }}</small>
                                    @endif
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Hero H1 Title</label>
                                    <input type="text" name="hero_title" class="form-control" value="{{ old('hero_title', $hTitle) }}">
                                </div>
                                <div class="col-md-12">
                                    <label class="form-label font-weight-bold">Hero Description</label>
                                    <textarea name="hero_desc" class="form-control" rows="3">{{ old('hero_desc', $hDesc) }}</textarea>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-bar-chart-fill text-warning me-2"></i>Hero Glassmorphic Stat Cards (4 Items)</div>
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 1 Value</label>
                                        <input type="text" name="stat1_num" class="form-control mb-2" value="{{ old('stat1_num', $s1Num) }}">
                                        <label class="form-label fw-bold">Stat 1 Label</label>
                                        <input type="text" name="stat1_lbl" class="form-control" value="{{ old('stat1_lbl', $s1Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 2 Value</label>
                                        <input type="text" name="stat2_num" class="form-control mb-2" value="{{ old('stat2_num', $s2Num) }}">
                                        <label class="form-label fw-bold">Stat 2 Label</label>
                                        <input type="text" name="stat2_lbl" class="form-control" value="{{ old('stat2_lbl', $s2Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 3 Value</label>
                                        <input type="text" name="stat3_num" class="form-control mb-2" value="{{ old('stat3_num', $s3Num) }}">
                                        <label class="form-label fw-bold">Stat 3 Label</label>
                                        <input type="text" name="stat3_lbl" class="form-control" value="{{ old('stat3_lbl', $s3Lbl) }}">
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="p-3 bg-light rounded border">
                                        <label class="form-label fw-bold">Stat 4 Value</label>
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
                                            <input type="text" name="strip_items[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $st['icon'] ?? 'fa-solid fa-check' }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="strip_items[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $st['title'] ?? '' }}">
                                            <label class="form-label small">Subtext / Description</label>
                                            <input type="text" name="strip_items[{{ $i }}][desc]" class="form-control form-control-sm" value="{{ $st['desc'] ?? '' }}">
                                        </div>
                                    </div>
                                @endfor
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-file-text-fill text-warning me-2"></i>About & County Overview Section</div>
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
                                    <label class="form-label font-weight-bold">Full County Description</label>
                                    <textarea name="about_desc" class="form-control" rows="3">{{ old('about_desc', $abDesc) }}</textarea>
                                </div>
                            </div>

                            <div class="form-section-title mt-4"><i class="bi bi-person-badge-fill text-warning me-2"></i>Specialist Card (Right Sidebar)</div>
                            <div class="row g-3">
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Area of Focus</label>
                                    <input type="text" name="card_focus" class="form-control" value="{{ old('card_focus', $agFocus) }}">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Coverage Area</label>
                                    <input type="text" name="card_coverage" class="form-control" value="{{ old('card_coverage', $agCoverage) }}">
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label font-weight-bold">Key Cities / Towns</label>
                                    <input type="text" name="card_cities" class="form-control" value="{{ old('card_cities', $agCities) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">License</label>
                                    <input type="text" name="agent_license" class="form-control" value="{{ old('agent_license', $agLicense) }}">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label font-weight-bold">Response Time</label>
                                    <input type="text" name="agent_response" class="form-control" value="{{ old('agent_response', $agResponse) }}">
                                </div>
                            </div>
                        </div>

                        <!-- TAB 4: COMMUNITIES & CITIES -->
                        <div class="tab-pane fade" id="regions" role="tabpanel">
                            <div class="form-section-title"><i class="bi bi-geo-alt-fill text-warning me-2"></i>Featured Area & Community Cards (3 Cards)</div>
                            
                            <div class="row g-3">
                                @for($i = 0; $i < 3; $i++)
                                    @php $area = $areas[$i] ?? ['icon' => 'fa-solid fa-location-dot', 'title' => '', 'desc' => '']; @endphp
                                    <div class="col-md-4">
                                        <div class="repeater-card">
                                            <h6 class="fw-bold mb-2">Area Card #{{ $i + 1 }}</h6>
                                            <label class="form-label small">FontAwesome Icon</label>
                                            <input type="text" name="area_cards[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $area['icon'] ?? 'fa-solid fa-location-dot' }}">
                                            <label class="form-label small">Town / Community Name</label>
                                            <input type="text" name="area_cards[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $area['title'] ?? '' }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="area_cards[{{ $i }}][desc]" class="form-control form-control-sm" rows="3">{{ $area['desc'] ?? '' }}</textarea>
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
                                            <input type="text" name="services_list[{{ $i }}][icon]" class="form-control form-control-sm mb-2" value="{{ $sc['icon'] ?? 'fa-solid fa-house' }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="services_list[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $sc['title'] ?? '' }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="services_list[{{ $i }}][desc]" class="form-control form-control-sm mb-2" rows="3">{{ $sc['desc'] ?? '' }}</textarea>
                                            <label class="form-label small">Link Text</label>
                                            <input type="text" name="services_list[{{ $i }}][link_text]" class="form-control form-control-sm mb-2" value="{{ $sc['link_text'] ?? 'Learn More' }}">
                                            <label class="form-label small">Link URL</label>
                                            <input type="text" name="services_list[{{ $i }}][link_url]" class="form-control form-control-sm" value="{{ $sc['link_url'] ?? '/contact' }}">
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
                                        <div class="col-md-4"><input type="text" name="why_badges[0]" class="form-control" value="{{ $whyBadges[0] ?? 'Licensed in Indiana' }}"></div>
                                        <div class="col-md-4"><input type="text" name="why_badges[1]" class="form-control" value="{{ $whyBadges[1] ?? 'Fast Response' }}"></div>
                                        <div class="col-md-4"><input type="text" name="why_badges[2]" class="form-control" value="{{ $whyBadges[2] ?? 'Bilingual Support' }}"></div>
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
                                            <input type="text" name="why_points[{{ $i }}][num]" class="form-control form-control-sm mb-2" value="{{ $wp['num'] ?? sprintf('%02d', $i+1) }}">
                                            <label class="form-label small">Title</label>
                                            <input type="text" name="why_points[{{ $i }}][title]" class="form-control form-control-sm mb-2" value="{{ $wp['title'] ?? '' }}">
                                            <label class="form-label small">Description</label>
                                            <textarea name="why_points[{{ $i }}][desc]" class="form-control form-control-sm" rows="3">{{ $wp['desc'] ?? '' }}</textarea>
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
                                            <input type="text" name="faqs_list[{{ $index }}][question]" class="form-control" value="{{ $faq['question'] ?? '' }}">
                                        </div>
                                        <div>
                                            <label class="form-label small fw-bold">Answer</label>
                                            <textarea name="faqs_list[{{ $index }}][answer]" class="form-control" rows="2">{{ $faq['answer'] ?? '' }}</textarea>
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
                        <a href="{{ url('admin/county-pages') }}" class="btn btn-light border">Cancel</a>
                        <button type="submit" class="btn btn-warning text-dark font-weight-bold px-4 py-2 fs-6 shadow-sm">
                            <i class="bi bi-save-fill me-1"></i> {{ $isEdit ? 'Save Changes' : 'Create County Landing Page' }}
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
