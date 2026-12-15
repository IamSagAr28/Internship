<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\CountryPage;

function seedData() {
    $pages = [
        [
            'country_name' => 'United States',
            'country_code' => 'US',
            'flag_emoji' => '🇺🇸',
            'slug' => 'united-states',
            'title' => 'Real Estate & Property for Sale in United States | Sell With Gurvinder',
            'meta_title' => 'Real Estate & Property for Sale in United States | Sell With Gurvinder',
            'meta_description' => 'Browse premier real estate listings, homes for sale, commercial investments, and acreage in the United States with expert broker Gurvinder Singh.',
            'meta_keywords' => 'Real Estate United States, Homes for sale USA, Property investment US, Buy house in United States',
            'status' => true,
            'hero_tag' => 'Real Estate Listings · United States',
            'hero_title' => 'Real Estate & Homes for Sale in United States',
            'hero_desc' => 'Explore luxury residences, suburban family homes, and prime commercial real estate across top US metro markets with Gurvinder Singh.',
            'stat1_num' => '330M+', 'stat1_lbl' => 'Population Market',
            'stat2_num' => '#1', 'stat2_lbl' => 'Global Real Estate Hub',
            'stat3_num' => '$380K', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'A+', 'stat4_lbl' => 'Investment Rating',
            'strip_items' => [
                ['icon' => 'fa-solid fa-chart-line', 'title' => 'Robust Appreciation', 'desc' => 'Proven long-term property value growth'],
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top School Districts', 'desc' => 'Highly ranked public & private schools'],
                ['icon' => 'fa-solid fa-road', 'title' => 'Interstate Corridors', 'desc' => 'Excellent transit & highway access'],
                ['icon' => 'fa-solid fa-house-chimney', 'title' => 'New Construction', 'desc' => 'Active master-planned communities']
            ],
            'about_eyebrow' => 'About US Real Estate',
            'about_h2' => 'America’s Leading Property Market',
            'about_lead' => 'The United States property market offers unprecedented diversity, strong financial stability, and continuous value growth across suburban, urban, and luxury estate sectors.',
            'about_desc' => 'Gurvinder Singh delivers dedicated brokerage services for buyers, sellers, and global investors seeking premium US properties with full legal and financial clarity.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-star', 'title' => 'Central Indiana & Midwest', 'desc' => 'High-growth residential markets featuring top school districts, low cost of living, and thriving family communities.'],
                ['icon' => 'fa-solid fa-rocket', 'title' => 'Metropolitan Tech Corridors', 'desc' => 'Fast-growing urban centers with tech innovation hubs and high rental yields.'],
                ['icon' => 'fa-solid fa-plane', 'title' => 'Commercial & Industrial Parks', 'desc' => 'Strategic logistics and commercial properties for high-cap-rate investment portfolios.']
            ],
            'agent_focus' => 'Residential & Commercial Real Estate',
            'agent_coverage' => 'Statewide Indiana & US Partner Network',
            'agent_cities' => 'Indianapolis · Carmel · Fishers · Avon',
            'agent_license' => 'Licensed Real Estate Brokerage',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in the United States',
            'services_lead' => 'Comprehensive real estate brokerage services for residential buyers, sellers, tenants, and commercial investors.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Navigate competitive US property markets with expert negotiation and off-market listing access.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Property', 'desc' => 'Maximize your home sale price with targeted digital marketing and professional staging guidance.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Leasing & Rental Support', 'desc' => 'Find top-tier residential rentals or lease out your investment portfolio with complete tenant verification.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'Identify high-yield residential and commercial real estate backed by real market analytics.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The US Real Estate Advantage',
            'why_lead' => 'Gurvinder Singh brings unmatched market expertise, personalized client dedication, and proven negotiation strategies.',
            'why_badges' => ['Licensed Broker', 'Fast Response', 'Multilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Deep Local Expertise', 'desc' => 'Precise neighborhood valuations and strategic deal structure.'],
                ['num' => '02', 'title' => 'Turnkey Service', 'desc' => 'Every transaction detail handled seamlessly from search to closing.'],
                ['num' => '03', 'title' => 'Client First Commitment', 'desc' => 'Honest advice and transparent communication at every step.'],
                ['num' => '04', 'title' => 'Multilingual Advisory', 'desc' => 'Serving clients fluently in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'How do I start buying a home in the United States?', 'answer' => 'Call Gurvinder Singh at 317-832-6775 to discuss your budget, preferred area, and property requirements.'],
                ['question' => 'Is buying US real estate a good investment for non-citizens?', 'answer' => 'Yes! The US real estate market provides strong legal protections, steady capital appreciation, and reliable rental income for international buyers.'],
                ['question' => 'What is the average timeline to close a home sale?', 'answer' => 'Most US residential home purchases close within 30 to 45 days from contract acceptance.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Ideal Property in the United States',
            'cta_desc' => 'Contact Gurvinder Singh today for a personalized real estate consultation.'
        ],
        [
            'country_name' => 'Canada',
            'country_code' => 'CA',
            'flag_emoji' => '🇨🇦',
            'slug' => 'canada',
            'title' => 'Real Estate & Properties for Sale in Canada | Sell With Gurvinder',
            'meta_title' => 'Real Estate & Properties for Sale in Canada | Sell With Gurvinder',
            'meta_description' => 'Explore luxury real estate, residential homes, land parcels, and investment opportunities in Canada with expert guide Gurvinder Singh.',
            'meta_keywords' => 'Real Estate Canada, Homes for sale Canada, Property investment Canada',
            'status' => true,
            'hero_tag' => 'Real Estate Listings · Canada',
            'hero_title' => 'Real Estate & Homes for Sale in Canada',
            'hero_desc' => 'Discover exceptional homes, luxury estates, and high-yield real estate investments across Canada.',
            'stat1_num' => '40M+', 'stat1_lbl' => 'Population',
            'stat2_num' => 'High', 'stat2_lbl' => 'Property Value Growth',
            'stat3_num' => 'A+', 'stat3_lbl' => 'Quality of Life',
            'stat4_num' => 'Stable', 'stat4_lbl' => 'Banking System',
            'strip_items' => [
                ['icon' => 'fa-solid fa-chart-line', 'title' => 'Strong Demand', 'desc' => 'High population growth'],
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'World-Class Schools', 'desc' => 'Top education hubs'],
                ['icon' => 'fa-solid fa-tree', 'title' => 'Scenic Living', 'desc' => 'Clean air & natural parks'],
                ['icon' => 'fa-solid fa-shield-halved', 'title' => 'Safe Communities', 'desc' => 'Top-ranked safety']
            ],
            'about_eyebrow' => 'About Canadian Real Estate',
            'about_h2' => 'Quality Living & Prime Investments',
            'about_lead' => 'Canada continues to draw homebuyers and investors worldwide with its robust economy, exceptional healthcare, and high standard of living.',
            'about_desc' => 'Whether you are seeking a luxury home or looking to diversify into cross-border property investments, Gurvinder Singh provides complete guidance.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-star', 'title' => 'Suburban Neighborhoods', 'desc' => 'Spacious family homes near top schools and transit lines.'],
                ['icon' => 'fa-solid fa-rocket', 'title' => 'Urban High-Rises', 'desc' => 'Modern condo residences in bustling commercial districts.'],
                ['icon' => 'fa-solid fa-plane', 'title' => 'Investment Properties', 'desc' => 'High-demand rental assets with steady annual returns.']
            ],
            'agent_focus' => 'Cross-Border Real Estate Advisory',
            'agent_coverage' => 'Canada & International Network',
            'agent_cities' => 'Toronto · Vancouver · Calgary',
            'agent_license' => 'Licensed Brokerage Partner',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Canada',
            'services_lead' => 'Expert real estate consulting and acquisition support for Canadian buyers and international investors.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying Property', 'desc' => 'Find your ideal home or investment property with verified market valuation.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Maximize your home sale price with professional marketing and buyer targeting.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Leasing Options', 'desc' => 'Flexible lease-to-own and luxury rental search assistance.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Advisory', 'desc' => 'Data-driven insights to maximize your Canadian real estate ROI.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Canadian Real Estate Advantage',
            'why_lead' => 'Dedicated service, market insight, and cross-border real estate expertise.',
            'why_badges' => ['Licensed Partner', 'Fast Response', 'Multilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Market Insight', 'desc' => 'Clear understanding of regional price trends and growth corridors.'],
                ['num' => '02', 'title' => 'Seamless Process', 'desc' => 'Complete assistance from listing search to legal closing.'],
                ['num' => '03', 'title' => 'Personalized Guidance', 'desc' => 'Tailored strategy aligned with your budget and lifestyle goals.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'How can I buy real estate in Canada?', 'answer' => 'Contact Gurvinder Singh to discuss your criteria. We will provide verified listings and step-by-step guidance.'],
                ['question' => 'Are Canadian properties good for long-term growth?', 'answer' => 'Yes! Canadian real estate has historically delivered steady capital appreciation and strong rental demand.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Dream Home in Canada Today',
            'cta_desc' => 'Connect with Gurvinder Singh for expert property consultation.'
        ]
    ];

    foreach ($pages as $pData) {
        CountryPage::updateOrCreate(['slug' => $pData['slug']], $pData);
    }
    echo "Default Country Landing Pages Seeded Successfully!\n";
}

try {
    seedData();
} catch (\Exception $e) {
    echo "Primary DB Connection Error. Switching to SQLite...\n";
    config(['database.default' => 'sqlite']);
    config(['database.connections.sqlite.database' => database_path('database.sqlite')]);
    seedData();
}
