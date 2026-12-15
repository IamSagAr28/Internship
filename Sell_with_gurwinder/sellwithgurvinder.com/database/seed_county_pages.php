<?php

use App\Models\CountyPage;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;

function setupAndSeedCounties() {
    if (!Schema::hasTable('county_pages')) {
        Schema::create('county_pages', function (Blueprint $table) {
            $table->id();
            $table->string('county_name');
            $table->string('badge_num', 20)->nullable();
            $table->string('badge_text')->nullable();
            $table->string('badge_emoji', 20)->nullable();
            $table->string('slug')->unique();
            
            $table->string('title')->nullable();
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->text('meta_keywords')->nullable();
            $table->boolean('status')->default(true);

            $table->string('hero_tag')->nullable();
            $table->string('hero_title')->nullable();
            $table->text('hero_desc')->nullable();
            $table->string('hero_bg_image')->nullable();
            $table->string('stat1_num', 50)->nullable();
            $table->string('stat1_lbl', 100)->nullable();
            $table->string('stat2_num', 50)->nullable();
            $table->string('stat2_lbl', 100)->nullable();
            $table->string('stat3_num', 50)->nullable();
            $table->string('stat3_lbl', 100)->nullable();
            $table->string('stat4_num', 50)->nullable();
            $table->string('stat4_lbl', 100)->nullable();

            $table->text('strip_items')->nullable();

            $table->string('about_eyebrow')->nullable();
            $table->string('about_h2')->nullable();
            $table->text('about_lead')->nullable();
            $table->text('about_desc')->nullable();
            $table->text('area_cards')->nullable();

            $table->string('card_focus')->nullable();
            $table->string('card_coverage')->nullable();
            $table->string('card_cities')->nullable();
            $table->string('agent_license')->nullable();
            $table->string('agent_response')->nullable();

            $table->string('services_eyebrow')->nullable();
            $table->string('services_h2')->nullable();
            $table->text('services_lead')->nullable();
            $table->text('services_list')->nullable();

            $table->string('why_eyebrow')->nullable();
            $table->string('why_h2')->nullable();
            $table->text('why_lead')->nullable();
            $table->text('why_badges')->nullable();
            $table->text('why_points')->nullable();

            $table->text('faqs_list')->nullable();
            $table->string('cta_eyebrow')->nullable();
            $table->string('cta_h2')->nullable();
            $table->text('cta_desc')->nullable();

            $table->timestamps();
        });
    }

    $counties = [
        [
            'county_name' => 'Johnson County',
            'badge_num' => '01 of 09',
            'badge_text' => 'Land for Sale',
            'badge_emoji' => '🌾',
            'slug' => 'johnson',
            'title' => 'Land & Homes for Sale in Johnson County Indiana | Sell With Gurvinder',
            'meta_title' => 'Land & Real Estate for Sale in Johnson County Indiana | Sell With Gurvinder',
            'meta_description' => 'Find land for sale, new homes, and real estate in Johnson County Indiana including Greenwood, Franklin, and Bargersville.',
            'meta_keywords' => 'Land for sale Johnson County Indiana, Real estate Greenwood Indiana, Franklin homes',
            'status' => true,
            'hero_tag' => 'Land for Sale · Indiana',
            'hero_title' => 'Land & Homes for Sale in Johnson County Indiana',
            'hero_desc' => 'Explore premier acreage, new construction subdivisions, and family homes in Johnson County, Indiana. Gurvinder Singh delivers trusted local real estate guidance.',
            'stat1_num' => '160k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '15 min', 'stat2_lbl' => 'Drive to Indianapolis',
            'stat3_num' => '$290k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'A+', 'stat4_lbl' => 'School Rating',
            'strip_items' => [
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top School Districts', 'desc' => 'Center Grove & Franklin Community'],
                ['icon' => 'fa-solid fa-road', 'title' => 'I-69 & US-31', 'desc' => 'Direct Indianapolis commuter access'],
                ['icon' => 'fa-solid fa-chart-line', 'title' => 'High Appreciation', 'desc' => 'One of IN fastest growing markets'],
                ['icon' => 'fa-solid fa-house-chimney', 'title' => 'Subdivisions & Land', 'desc' => 'New builds & spacious acreage']
            ],
            'about_eyebrow' => 'About Johnson County',
            'about_h2' => 'Johnson County — Suburban Living with Rural Roots',
            'about_lead' => 'Johnson County sits directly south of Indianapolis and represents one of Central Indiana’s top residential markets.',
            'about_desc' => 'From bustling retail corridors in Greenwood to historic charm in Franklin and expansive acreage tracts in Bargersville, Johnson County offers dynamic opportunities for buyers, sellers, and land investors.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-building', 'title' => 'Greenwood', 'desc' => 'Thriving suburban community with top-tier retail, restaurants, and master-planned neighborhoods.'],
                ['icon' => 'fa-solid fa-landmark', 'title' => 'Franklin', 'desc' => 'Historic county seat with Franklin College, vibrant downtown square, and charming homes.'],
                ['icon' => 'fa-solid fa-tree', 'title' => 'Bargersville & Center Grove', 'desc' => 'Highly sought-after school district with luxury custom builds and scenic acreage.']
            ],
            'card_focus' => 'Land, Residential & New Builds',
            'card_coverage' => 'Johnson County, Indiana',
            'card_cities' => 'Greenwood · Franklin · Bargersville · Whiteland',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Johnson County',
            'services_lead' => 'Full-service real estate guidance for buying land, residential homes, and investment properties in Johnson County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying Property', 'desc' => 'Expert guidance across Greenwood, Center Grove, and Franklin listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Data-driven pricing and professional marketing for maximum sale value.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Lease Options', 'desc' => 'Find verified rental homes across top Johnson County school districts.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Land & Acreage Investment', 'desc' => 'Identify high-potential development land and agricultural tracts.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Local Advantage in Johnson County',
            'why_lead' => 'Gurvinder Singh brings specialized Johnson County knowledge and dedication to every client.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Deep Local Expertise', 'desc' => 'Accurate neighborhood valuations and school district insights.'],
                ['num' => '02', 'title' => 'Full-Service Representation', 'desc' => 'Managing every detail from search to closing table.'],
                ['num' => '03', 'title' => 'Transparent Advice', 'desc' => 'Honest guidance focused on your long-term success.'],
                ['num' => '04', 'title' => 'Multilingual Service', 'desc' => 'Assisting clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Why is Johnson County popular for homebuyers?', 'answer' => 'Johnson County offers top-ranked Center Grove schools, fast access to downtown Indy via US-31 and I-69, and competitive property values.'],
                ['question' => 'Can Gurvinder help find land for sale in Johnson County?', 'answer' => 'Yes — Gurvinder works with buyers seeking building lots, farm acreage, and residential development parcels.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Ideal Property in Johnson County',
            'cta_desc' => 'Connect with Gurvinder Singh today for a personalized real estate consultation.'
        ],
        [
            'county_name' => 'Marion County',
            'badge_num' => '02 of 09',
            'badge_text' => 'Real Estate & Historic Listings',
            'badge_emoji' => '🏛️',
            'slug' => 'marion',
            'title' => 'Real Estate in Marion County Indiana | Sell With Gurvinder',
            'meta_title' => 'Real Estate & Historic Homes in Marion County Indiana | Sell With Gurvinder',
            'meta_description' => 'Explore homes for sale in Marion County Indiana. Find downtown Indy condos, historic Meridian-Kessler homes, and suburban listings.',
            'meta_keywords' => 'Real estate Marion County Indiana, Homes for sale Indianapolis, Historic homes Indy',
            'status' => true,
            'hero_tag' => 'Real Estate & Historic Listings · Indiana',
            'hero_title' => 'Real Estate & Homes for Sale in Marion County Indiana',
            'hero_desc' => 'Discover urban condos, historic neighborhood homes, and suburban communities across Marion County and Indianapolis with Gurvinder Singh.',
            'stat1_num' => '970k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '#1', 'stat2_lbl' => 'Economic Hub of IN',
            'stat3_num' => '$225k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'High', 'stat4_lbl' => 'Rental Demand',
            'strip_items' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Downtown Indy', 'desc' => 'Vibrant urban center & condo living'],
                ['icon' => 'fa-solid fa-monument', 'title' => 'Historic Districts', 'desc' => 'Broad Ripple & Meridian-Kessler'],
                ['icon' => 'fa-solid fa-briefcase', 'title' => 'Major Job Center', 'desc' => 'Salesforce, Eli Lilly, IU Health'],
                ['icon' => 'fa-solid fa-masks-theater', 'title' => 'Arts & Culture', 'desc' => 'Museums, sports & entertainment']
            ],
            'about_eyebrow' => 'About Marion County',
            'about_h2' => 'Marion County — The Heart of Central Indiana',
            'about_lead' => 'Marion County encompasses Indianapolis — Indiana’s capital city and the economic center of the region.',
            'about_desc' => 'Whether you desire a luxury downtown penthouse, a classic craftsman bungalow in Broad Ripple, or a suburban single-family home in Pike or Perry township, Marion County offers unmatched variety.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-building', 'title' => 'Downtown & Mass Ave', 'desc' => 'Walkable urban living with high-rise condos, cultural dining, and nightlife.'],
                ['icon' => 'fa-solid fa-tree', 'title' => 'Broad Ripple & Meridian-Kessler', 'desc' => 'Historic charm, tree-lined streets, craftsman homes, and local boutiques.'],
                ['icon' => 'fa-solid fa-house-user', 'title' => 'Suburban Townships', 'desc' => 'Family neighborhoods across Perry, Franklin, Pike, and Lawrence townships.']
            ],
            'card_focus' => 'Urban, Historic & Suburban Real Estate',
            'card_coverage' => 'Marion County, Indiana',
            'card_cities' => 'Indianapolis · Broad Ripple · Speedway · Beech Grove',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Marion County',
            'services_lead' => 'Expert real estate guidance for buying, selling, and investing across all Indianapolis townships.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Access verified listings across downtown and historic Indy neighborhoods.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Property', 'desc' => 'Professional marketing and precise valuation for quick home sales.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Rentals', 'desc' => 'Find verified rental properties and tenant placement services.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'High cash-flow rental portfolios and fix-and-flip opportunities.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Marion County Advantage',
            'why_lead' => 'Gurvinder Singh brings deep Indianapolis market experience to protect your equity.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Deep City Knowledge', 'desc' => 'Understanding block-by-block dynamics in Indianapolis.'],
                ['num' => '02', 'title' => 'Full Representation', 'desc' => 'Dedicated guidance for first-time buyers and seasoned investors.'],
                ['num' => '03', 'title' => 'Strong Negotiation', 'desc' => 'Winning terms in competitive multi-offer situations.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Is Marion County good for real estate investment?', 'answer' => 'Yes — Indianapolis consistently ranks among the best US markets for rental cash flow and equity growth.'],
                ['question' => 'What are the top neighborhoods in Marion County?', 'answer' => 'Popular areas include Meridian-Kessler, Broad Ripple, Fountain Square, Downtown, and Irvington.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Ideal Home in Marion County',
            'cta_desc' => 'Connect with Gurvinder Singh today for expert real estate representation.'
        ],
        [
            'county_name' => 'Howard County',
            'badge_num' => '06 of 09',
            'badge_text' => 'Homes for Sale',
            'badge_emoji' => '🏘️',
            'slug' => 'howard',
            'title' => 'Homes for Sale in Howard County Indiana | Sell With Gurvinder',
            'meta_title' => 'Homes & Real Estate for Sale in Howard County Indiana | Sell With Gurvinder',
            'meta_description' => 'Find homes for sale in Howard County Indiana. Browse Kokomo, Russiaville, and Greentown real estate.',
            'meta_keywords' => 'Homes for sale Howard County Indiana, Kokomo real estate, Russiaville homes',
            'status' => true,
            'hero_tag' => 'Homes for Sale · Indiana',
            'hero_title' => 'Homes for Sale in Howard County Indiana',
            'hero_desc' => 'Find exceptional residential homes and investment properties in Howard County, Indiana — from Kokomo to Russiaville with Gurvinder Singh.',
            'stat1_num' => '83k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '1 hr', 'stat2_lbl' => 'Drive to Indianapolis',
            'stat3_num' => '$155k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'High', 'stat4_lbl' => 'Affordability Index',
            'strip_items' => [
                ['icon' => 'fa-solid fa-industry', 'title' => 'Major Employers', 'desc' => 'Stellantis, Haynes International'],
                ['icon' => 'fa-solid fa-sack-dollar', 'title' => 'Very Affordable', 'desc' => 'Below state average home prices'],
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Solid Education', 'desc' => 'Howard County schools & IU Kokomo'],
                ['icon' => 'fa-solid fa-road', 'title' => 'US-31 Corridor', 'desc' => 'Direct highway to Indianapolis']
            ],
            'about_eyebrow' => 'About Howard County',
            'about_h2' => 'Howard County — Affordable Living with Strong Community Roots',
            'about_lead' => 'Howard County sits in north-central Indiana and offers exceptional affordability relative to home size and quality.',
            'about_desc' => 'Kokomo anchors the county as a revitalized commercial city with manufacturing strength, regional healthcare hubs, and attractive housing options.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Kokomo', 'desc' => 'County seat with historic bungalows, new construction, and revitalized downtown.'],
                ['icon' => 'fa-solid fa-house', 'title' => 'Russiaville', 'desc' => 'Quiet community with small-town feel and close proximity to employment centers.'],
                ['icon' => 'fa-solid fa-leaf', 'title' => 'Greentown', 'desc' => 'Charming rural town with affordable residential lots and friendly community spirit.']
            ],
            'card_focus' => 'Residential Homes & Investment',
            'card_coverage' => 'Howard County, Indiana',
            'card_cities' => 'Kokomo · Russiaville · Greentown · Galveston',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Howard County',
            'services_lead' => 'Full real estate support for buyers, sellers, and value-focused property investors in Howard County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Find affordable starter homes and custom residences in Kokomo.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Price competitively and attract active buyers in Howard County.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Leasing', 'desc' => 'Locate verified rental units across Kokomo and Russiaville.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'High cash-flow rental acquisitions with low purchase prices.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Howard County Advantage',
            'why_lead' => 'Gurvinder Singh provides local market guidance tailored to your financial goals.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Market Knowledge', 'desc' => 'Understanding Kokomo price trends and workforce housing demand.'],
                ['num' => '02', 'title' => 'End-to-End Service', 'desc' => 'Managing paperwork, inspections, and closing steps.'],
                ['num' => '03', 'title' => 'Honest Advice', 'desc' => 'Transparent recommendations for buyers and investors.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Is Kokomo a good place to buy a home?', 'answer' => 'Yes — Kokomo offers low cost of living, solid manufacturing jobs, and affordable real estate.'],
                ['question' => 'Is Howard County attractive for real estate investors?', 'answer' => 'Yes — low purchase prices paired with stable workforce tenant demand yield strong cash flow.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Perfect Home in Howard County',
            'cta_desc' => 'Contact Gurvinder Singh today for expert real estate representation.'
        ],
        [
            'county_name' => 'Morgan County',
            'badge_num' => '04 of 09',
            'badge_text' => 'Properties for Sale',
            'badge_emoji' => '🌾',
            'slug' => 'morgan',
            'title' => 'Property for Sale in Morgan County Indiana | Sell With Gurvinder',
            'meta_title' => 'Property for Sale in Morgan County Indiana | Sell With Gurvinder',
            'meta_description' => 'Browse properties for sale in Morgan County Indiana. Find homes and land in Martinsville and Mooresville.',
            'meta_keywords' => 'Property for sale Morgan County Indiana, Real estate Martinsville Indiana',
            'status' => true,
            'hero_tag' => 'Properties for Sale · Indiana',
            'hero_title' => 'Property for Sale in Morgan County Indiana',
            'hero_desc' => 'Find countryside acreage, residential properties, and real estate listings in Morgan County, Indiana with Gurvinder Singh.',
            'stat1_num' => '70k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '30 min', 'stat2_lbl' => 'Drive to Indianapolis',
            'stat3_num' => '$230k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'Low', 'stat4_lbl' => 'Cost of Living',
            'strip_items' => [
                ['icon' => 'fa-solid fa-tree', 'title' => 'Rural Charm', 'desc' => 'Wide open spaces & acreage'],
                ['icon' => 'fa-solid fa-road', 'title' => 'SR-67 Corridor', 'desc' => 'Easy Indianapolis commute'],
                ['icon' => 'fa-solid fa-house-chimney', 'title' => 'Affordable Homes', 'desc' => 'Below state average prices'],
                ['icon' => 'fa-solid fa-fish', 'title' => 'Outdoor Living', 'desc' => 'Parks & nature recreation']
            ],
            'about_eyebrow' => 'About Morgan County',
            'about_h2' => 'Morgan County — Affordable Land with Rural Character',
            'about_lead' => 'Morgan County offers a rare blend of rural beauty and suburban affordability just southwest of Indianapolis.',
            'about_desc' => 'It draws buyers seeking spacious lots, country homes, and farm properties at prices well below metro averages. Martinsville and Mooresville anchor growing communities.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Martinsville', 'desc' => 'County seat with affordable homes, local services, and easy SR-37 access.'],
                ['icon' => 'fa-solid fa-house-user', 'title' => 'Mooresville', 'desc' => 'Fast-growing community near the I-70 corridor with family subdivisions.'],
                ['icon' => 'fa-solid fa-water', 'title' => 'Monrovia & Brooklyn', 'desc' => 'Quiet rural communities with acreage tracts and peaceful living.']
            ],
            'card_focus' => 'Residential & Rural Properties',
            'card_coverage' => 'Morgan County, Indiana',
            'card_cities' => 'Martinsville · Mooresville · Monrovia · Brooklyn',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Morgan County',
            'services_lead' => 'Full real estate brokerage services for buying homes, land, and country properties in Morgan County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying Property', 'desc' => 'Locate country homes and land in Martinsville and Mooresville.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Highlight rural charm and property value to attract top buyers.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Rental Support', 'desc' => 'Find verified rentals and lease options in Morgan County.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Acreage & Farm Land', 'desc' => 'Identify land parcels suitable for personal estates or farming.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Morgan County Advantage',
            'why_lead' => 'Gurvinder Singh delivers dedicated guidance for every Morgan County transaction.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Local Insight', 'desc' => 'Understanding land boundaries, zoning, and rural pricing.'],
                ['num' => '02', 'title' => 'Complete Service', 'desc' => 'Assisting buyers and sellers through every paperwork detail.'],
                ['num' => '03', 'title' => 'Honest Advice', 'desc' => 'Genuine guidance prioritizing your goals.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Is Morgan County a good place to buy land?', 'answer' => 'Yes — Morgan County offers competitive land prices with convenient access to Indianapolis via SR-67 and I-70.'],
                ['question' => 'What communities are in Morgan County?', 'answer' => 'Key areas include Martinsville, Mooresville, Monrovia, Brooklyn, and Centerton.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Dream Property in Morgan County',
            'cta_desc' => 'Contact Gurvinder Singh today for a personalized real estate consultation.'
        ],
        [
            'county_name' => 'Hendricks County',
            'badge_num' => '05 of 09',
            'badge_text' => 'Real Estate Listings',
            'badge_emoji' => '🏠',
            'slug' => 'hendricks',
            'title' => 'Real Estate for Sale in Hendricks County Indiana | Sell With Gurvinder',
            'meta_title' => 'Real Estate for Sale in Hendricks County Indiana | Sell With Gurvinder',
            'meta_description' => 'Find real estate for sale in Hendricks County Indiana. Browse homes in Plainfield, Avon, and Brownsburg.',
            'meta_keywords' => 'Real estate Hendricks County Indiana, Homes for sale Avon Indiana, Brownsburg homes',
            'status' => true,
            'hero_tag' => 'Real Estate Listings · Indiana',
            'hero_title' => 'Real Estate for Sale in Hendricks County Indiana',
            'hero_desc' => 'Explore premium family communities, fast-growing suburbs, and top-rated school districts in Hendricks County, Indiana with Gurvinder Singh.',
            'stat1_num' => '175k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => 'Top 5', 'stat2_lbl' => 'Fastest Growing IN County',
            'stat3_num' => '$320k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'A+', 'stat4_lbl' => 'School Rating',
            'strip_items' => [
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top School Districts', 'desc' => 'Avon, Brownsburg, Plainfield'],
                ['icon' => 'fa-solid fa-road', 'title' => 'I-70 & US-36 Access', 'desc' => 'Quick Indianapolis commute'],
                ['icon' => 'fa-solid fa-chart-line', 'title' => 'Rapid Growth', 'desc' => 'Steadily rising home values'],
                ['icon' => 'fa-solid fa-store', 'title' => 'Strong Retail', 'desc' => 'Major shopping & dining hubs']
            ],
            'about_eyebrow' => 'About Hendricks County',
            'about_h2' => 'Hendricks County — Indiana’s Premier Family Suburb',
            'about_lead' => 'Hendricks County is one of Indiana’s fastest-growing counties, combining top-ranked school districts, premium planned communities, and excellent highway access.',
            'about_desc' => 'Avon, Brownsburg, and Plainfield have become synonymous with quality family living — and the market reflects it with steady appreciation and strong buyer demand.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-star', 'title' => 'Avon', 'desc' => 'Consistently ranked among Indiana best places to live with outstanding schools and master-planned subdivisions.'],
                ['icon' => 'fa-solid fa-rocket', 'title' => 'Brownsburg', 'desc' => 'Sports, parks, and top schools define this growing community with strong family appeal.'],
                ['icon' => 'fa-solid fa-plane', 'title' => 'Plainfield', 'desc' => 'Strategic hub near Indianapolis Airport with excellent infrastructure and residential growth.']
            ],
            'card_focus' => 'Premium Residential & New Construction',
            'card_coverage' => 'Hendricks County, Indiana',
            'card_cities' => 'Avon · Brownsburg · Plainfield · Danville',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Hendricks County',
            'services_lead' => 'Expert full-service real estate support for buyers, sellers, renters, and investors across Hendricks County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Navigate Hendricks County competitive market with insider access to listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Expert pricing and targeted marketing to maximize sale price.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Renting & Rent-to-Own', 'desc' => 'Find your ideal rental with flexible lease options.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'Identify high-ROI opportunities in an in-demand market.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Local Advantage in Hendricks County',
            'why_lead' => 'Gurvinder Singh brings deep Hendricks County market knowledge and genuine commitment to every client.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Deep Local Knowledge', 'desc' => 'Accurate pricing and neighborhood insights on every transaction.'],
                ['num' => '02', 'title' => 'Full Representation', 'desc' => 'Every detail managed from first search to final signatures.'],
                ['num' => '03', 'title' => 'Transparent Advice', 'desc' => 'Honest advice and regular updates.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Spanish, Hindi, and Punjabi.']
            ],
            'faqs_list' => [
                ['question' => 'Why is Hendricks County popular with families?', 'answer' => 'Hendricks County consistently ranks among Indiana best counties for education, safety, and community amenities.'],
                ['question' => 'Are home prices in Hendricks County rising?', 'answer' => 'Yes — values have grown steadily year-over-year driven by strong buyer demand.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Perfect Home in Hendricks County',
            'cta_desc' => 'Connect with Gurvinder Singh today for a no-obligation consultation.'
        ],
        [
            'county_name' => 'Putnam County',
            'badge_num' => '03 of 09',
            'badge_text' => 'Houses for Sale',
            'badge_emoji' => '🏡',
            'slug' => 'putnam',
            'title' => 'Houses for Sale in Putnam County Indiana | Sell With Gurvinder',
            'meta_title' => 'Houses for Sale in Putnam County Indiana | Sell With Gurvinder',
            'meta_description' => 'Find houses for sale in Putnam County Indiana. Browse homes in Greencastle and surrounding communities.',
            'meta_keywords' => 'Houses for sale Putnam County Indiana, Real estate Greencastle Indiana',
            'status' => true,
            'hero_tag' => 'Houses for Sale · Indiana',
            'hero_title' => 'Houses for Sale in Putnam County Indiana',
            'hero_desc' => 'Discover charming homes, country estates, and affordable residential listings in Putnam County, Indiana with Gurvinder Singh.',
            'stat1_num' => '38k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '45 min', 'stat2_lbl' => 'Drive to Indianapolis',
            'stat3_num' => '$195k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'A', 'stat4_lbl' => 'Natural Beauty Rating',
            'strip_items' => [
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'DePauw University', 'desc' => 'Vibrant college community'],
                ['icon' => 'fa-solid fa-mountain', 'title' => 'Scenic Landscapes', 'desc' => 'Rolling hills & state forests'],
                ['icon' => 'fa-solid fa-dollar-sign', 'title' => 'Affordable Prices', 'desc' => 'Below state median'],
                ['icon' => 'fa-solid fa-road', 'title' => 'I-70 Access', 'desc' => 'Easy interstate access']
            ],
            'about_eyebrow' => 'About Putnam County',
            'about_h2' => 'Putnam County — Scenic Living at an Affordable Price',
            'about_lead' => 'Putnam County sits in west-central Indiana and offers some of the most scenic residential landscapes in the state.',
            'about_desc' => 'With DePauw University anchoring Greencastle and large state forests providing outdoor recreation, the county draws buyers seeking quality of life without urban price tags.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-university', 'title' => 'Greencastle', 'desc' => 'County seat and home to DePauw University with charming downtown and solid schools.'],
                ['icon' => 'fa-solid fa-road', 'title' => 'Cloverdale', 'desc' => 'Located on I-70 with affordable homes and strong commuter appeal for Indy workers.'],
                ['icon' => 'fa-solid fa-tree', 'title' => 'Bainbridge & Roachdale', 'desc' => 'Small rural communities with country homes and open land for tranquil living.']
            ],
            'card_focus' => 'Residential Homes & Land',
            'card_coverage' => 'Putnam County, Indiana',
            'card_cities' => 'Greencastle · Cloverdale · Bainbridge · Roachdale',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Putnam County',
            'services_lead' => 'Full real estate services for buying, selling, and investing in Putnam County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying Property', 'desc' => 'Find affordable homes in Greencastle and Cloverdale.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Target active buyers seeking affordable scenic properties.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Rental Support', 'desc' => 'Locate student and family rentals near DePauw University.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Land & Farm Acreage', 'desc' => 'Find land parcels suitable for personal estates or investment.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Putnam County Advantage',
            'why_lead' => 'Gurvinder Singh brings expert guidance to every Putnam County transaction.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Local Insight', 'desc' => 'Understanding Greencastle and Cloverdale market trends.'],
                ['num' => '02', 'title' => 'Complete Service', 'desc' => 'Handling paperwork, inspections, and closing details.'],
                ['num' => '03', 'title' => 'Transparent Advice', 'desc' => 'Honest guidance focused on value.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Is Putnam County affordable for homebuyers?', 'answer' => 'Yes — median home prices in Putnam County are well below the state average.'],
                ['question' => 'Is Greencastle a good place to live?', 'answer' => 'Yes — Greencastle offers a vibrant college-town atmosphere with DePauw University and easy I-70 commute.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Perfect Home in Putnam County',
            'cta_desc' => 'Connect with Gurvinder Singh today for a personalized real estate consultation.'
        ],
        [
            'county_name' => 'Hamilton County',
            'badge_num' => '07 of 09',
            'badge_text' => 'Premium Residential',
            'badge_emoji' => '✨',
            'slug' => 'hamilton',
            'title' => 'Real Estate in Hamilton County Indiana | Sell With Gurvinder',
            'meta_title' => 'Real Estate & Luxury Homes in Hamilton County Indiana | Sell With Gurvinder',
            'meta_description' => 'Explore premium real estate in Hamilton County Indiana. Find luxury homes in Carmel, Fishers, Noblesville, and Westfield.',
            'meta_keywords' => 'Real estate Hamilton County Indiana, Homes for sale Carmel Indiana, Fishers real estate',
            'status' => true,
            'hero_tag' => 'Premium Residential · Indiana',
            'hero_title' => 'Real Estate in Hamilton County Indiana',
            'hero_desc' => 'Hamilton County is Indiana’s premier residential destination — home to Carmel, Fishers, and Noblesville. Discover luxury estates with Gurvinder Singh.',
            'stat1_num' => '340k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '#1', 'stat2_lbl' => 'Wealthiest County in IN',
            'stat3_num' => '$425k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'A+', 'stat4_lbl' => 'School Rating',
            'strip_items' => [
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top-Ranked Schools', 'desc' => 'Carmel, Fishers, Westfield HSDs'],
                ['icon' => 'fa-solid fa-masks-theater', 'title' => 'Arts & Culture', 'desc' => 'Carmel Arts & Design District'],
                ['icon' => 'fa-solid fa-utensils', 'title' => 'Premier Dining', 'desc' => 'Restaurant row & local scene'],
                ['icon' => 'fa-solid fa-flag-checkered', 'title' => 'World-Class Amenities', 'desc' => 'Golf, trails & parks']
            ],
            'about_eyebrow' => 'About Hamilton County',
            'about_h2' => 'Hamilton County — Indiana’s Most Prestigious Address',
            'about_lead' => 'Hamilton County is the benchmark for luxury living in Indiana.',
            'about_desc' => 'Carmel consistently ranks among the best cities in America to live; Fishers attracts young professionals and tech workers; Noblesville offers historic charm with modern amenities.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Carmel', 'desc' => 'Nationally ranked best place to live with luxury estates, Arts District, and top schools.'],
                ['icon' => 'fa-solid fa-briefcase', 'title' => 'Fishers', 'desc' => 'Tech hub and young professional destination with new construction and thriving community.'],
                ['icon' => 'fa-solid fa-landmark', 'title' => 'Noblesville & Westfield', 'desc' => 'Historic charm meets modern growth with Grand Park sports campus and family living.']
            ],
            'card_focus' => 'Luxury & Premium Residential',
            'card_coverage' => 'Hamilton County, Indiana',
            'card_cities' => 'Carmel · Fishers · Noblesville · Westfield',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Hamilton County',
            'services_lead' => 'Premier brokerage representation for luxury buyers, sellers, and investors in Hamilton County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying Luxury Homes', 'desc' => 'Exclusive access to Carmel, Fishers, and Westfield luxury listings.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'High-end photography, drone media, and targeted luxury marketing.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Executive Rentals', 'desc' => 'Luxury lease homes and executive corporate rental placements.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Investment Properties', 'desc' => 'High-value residential acquisitions in top appreciation corridors.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Hamilton County Advantage',
            'why_lead' => 'Gurvinder Singh brings insider access and strategic guidance to Hamilton County real estate.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Luxury Market Expertise', 'desc' => 'Understanding custom build pricing and premium neighborhood dynamics.'],
                ['num' => '02', 'title' => 'High-Touch Service', 'desc' => 'White-glove representation from first tour to final closing.'],
                ['num' => '03', 'title' => 'Strategic Negotiation', 'desc' => 'Winning terms in competitive multiple-offer scenarios.'],
                ['num' => '04', 'title' => 'Multilingual Advisory', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Is the Hamilton County real estate market competitive?', 'answer' => 'Yes — Hamilton County is consistently one of Indiana’s most competitive markets with low days-on-market.'],
                ['question' => 'What is the average home price in Carmel Indiana?', 'answer' => 'Median prices in Carmel typically range from $400K–$600K+, with luxury estates exceeding $1M+.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Luxury Home in Hamilton County',
            'cta_desc' => 'Connect with Gurvinder Singh today for a private real estate consultation.'
        ],
        [
            'county_name' => 'Hancock County',
            'badge_num' => '08 of 09',
            'badge_text' => 'Houses for Sale',
            'badge_emoji' => '🏡',
            'slug' => 'hancock',
            'title' => 'Houses for Sale in Hancock County Indiana | Sell With Gurvinder',
            'meta_title' => 'Houses & Real Estate for Sale in Hancock County Indiana | Sell With Gurvinder',
            'meta_description' => 'Find houses for sale in Hancock County Indiana. Browse Greenfield, McCordsville, and New Palestine homes.',
            'meta_keywords' => 'Houses for sale Hancock County Indiana, Real estate Greenfield Indiana',
            'status' => true,
            'hero_tag' => 'Houses for Sale · Indiana',
            'hero_title' => 'Houses for Sale in Hancock County Indiana',
            'hero_desc' => 'Discover charming small-town living, residential homes, and growing communities in Hancock County, Indiana with Gurvinder Singh.',
            'stat1_num' => '82k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '25 min', 'stat2_lbl' => 'Drive to Indianapolis',
            'stat3_num' => '$285k', 'stat3_lbl' => 'Median Home Price',
            'stat4_num' => 'Low', 'stat4_lbl' => 'Traffic Congestion',
            'strip_items' => [
                ['icon' => 'fa-solid fa-road', 'title' => 'I-70 East Corridor', 'desc' => 'Direct Indianapolis access'],
                ['icon' => 'fa-solid fa-tree', 'title' => 'Small-Town Feel', 'desc' => 'Community-focused living'],
                ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Mt. Vernon Schools', 'desc' => 'Strong local education'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Great Value', 'desc' => 'Affordable east-side living']
            ],
            'about_eyebrow' => 'About Hancock County',
            'about_h2' => 'Hancock County — Small-Town Charm, Big-City Access',
            'about_lead' => 'Hancock County sits just east of Indianapolis along the I-70 corridor, offering small-town peace with convenient city access.',
            'about_desc' => 'Greenfield anchors the county with historic character and solid home values, while McCordsville is one of Indiana’s fastest-growing residential towns.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Greenfield', 'desc' => 'Charming county seat with historic downtown, growing commercial options, and family homes.'],
                ['icon' => 'fa-solid fa-house-chimney', 'title' => 'McCordsville', 'desc' => 'Fast-growing suburb with new construction subdivisions close to I-70 and Geist.'],
                ['icon' => 'fa-solid fa-leaf', 'title' => 'New Palestine', 'desc' => 'Quiet community with spacious lots, farm tracts, and top local schools.']
            ],
            'card_focus' => 'Residential Homes & Lots',
            'card_coverage' => 'Hancock County, Indiana',
            'card_cities' => 'Greenfield · McCordsville · New Palestine · Fortville',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Hancock County',
            'services_lead' => 'Full real estate guidance for buyers, sellers, and land investors in Hancock County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buying a Home', 'desc' => 'Explore new builds and established homes in Greenfield and McCordsville.', 'link_text' => 'Explore Buying', 'link_url' => '/buy1'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Selling Your Home', 'desc' => 'Professional marketing highlighting small-town appeal and city commute access.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Rental Properties', 'desc' => 'Find verified rental homes across Hancock County towns.', 'link_text' => 'View Rentals', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Land & Building Lots', 'desc' => 'Identify residential lots and agricultural parcels.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Hancock County Advantage',
            'why_lead' => 'Gurvinder Singh delivers trusted real estate guidance across Hancock County.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Bilingual Support'],
            'why_points' => [
                ['num' => '01', 'title' => 'Local Knowledge', 'desc' => 'Understanding east-side neighborhood values and I-70 growth.'],
                ['num' => '02', 'title' => 'Full-Service', 'desc' => 'Managing paperwork, inspections, and closing.'],
                ['num' => '03', 'title' => 'Honest Advice', 'desc' => 'Straightforward guidance focused on your success.'],
                ['num' => '04', 'title' => 'Multilingual Support', 'desc' => 'Serving clients in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'Why is Hancock County popular for homebuyers?', 'answer' => 'Hancock County offers affordable pricing, top Mt. Vernon schools, easy I-70 access, and a friendly community feel.'],
                ['question' => 'Is McCordsville a good place to buy a home?', 'answer' => 'Yes — McCordsville is one of Indiana’s fastest-growing suburbs with strong property appreciation.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Perfect Home in Hancock County',
            'cta_desc' => 'Connect with Gurvinder Singh today for a personalized real estate consultation.'
        ],
        [
            'county_name' => 'Boone County',
            'badge_num' => '09 of 09',
            'badge_text' => 'Commercial Real Estate',
            'badge_emoji' => '🏢',
            'slug' => 'boone',
            'title' => 'Commercial Real Estate in Boone County Indiana | Sell With Gurvinder',
            'meta_title' => 'Commercial Real Estate & Homes in Boone County Indiana | Sell With Gurvinder',
            'meta_description' => 'Explore commercial real estate in Boone County Indiana. Find office space and retail properties in Zionsville and Lebanon.',
            'meta_keywords' => 'Commercial real estate Boone County Indiana, Office space Zionsville Indiana',
            'status' => true,
            'hero_tag' => 'Commercial Real Estate · Indiana',
            'hero_title' => 'Commercial Real Estate in Boone County Indiana',
            'hero_desc' => 'Boone County is a thriving commercial hub with excellent transportation corridors, growing business communities, and prime development opportunities with Gurvinder Singh.',
            'stat1_num' => '80k+', 'stat1_lbl' => 'County Population',
            'stat2_num' => '20 min', 'stat2_lbl' => 'Drive to Downtown Indy',
            'stat3_num' => 'I-65', 'stat3_lbl' => 'Major Interstate Access',
            'stat4_num' => 'High', 'stat4_lbl' => 'Business Growth Rate',
            'strip_items' => [
                ['icon' => 'fa-solid fa-road', 'title' => 'I-65 & I-74 Access', 'desc' => 'Prime logistics location'],
                ['icon' => 'fa-solid fa-store', 'title' => 'Retail Growth', 'desc' => 'Lebanon commercial corridor'],
                ['icon' => 'fa-solid fa-plane', 'title' => 'Near Airport', 'desc' => '30 min to Indy Airport'],
                ['icon' => 'fa-solid fa-warehouse', 'title' => 'Industrial Parks', 'desc' => 'Distribution & warehousing hubs']
            ],
            'about_eyebrow' => 'About Boone County',
            'about_h2' => 'Boone County — A Commercial Powerhouse in Central Indiana',
            'about_lead' => 'Boone County offers one of the strongest commercial real estate environments in Indiana.',
            'about_desc' => 'Combining interstate access on both I-65 and I-74 with a growing residential population, Lebanon and Whitestown feature expanding commercial corridors while Zionsville provides affluent retail and office demand.',
            'area_cards' => [
                ['icon' => 'fa-solid fa-city', 'title' => 'Lebanon', 'desc' => 'County seat with major commercial development along I-65 corridor, industrial parks, and retail plazas.'],
                ['icon' => 'fa-solid fa-gem', 'title' => 'Zionsville', 'desc' => 'Upscale community with premium retail, dining, and professional office space serving affluent clients.'],
                ['icon' => 'fa-solid fa-hammer', 'title' => 'Whitestown', 'desc' => 'Indiana fastest-growing municipality with explosive commercial and industrial expansion.']
            ],
            'card_focus' => 'Commercial & Industrial Real Estate',
            'card_coverage' => 'Boone County, Indiana',
            'card_cities' => 'Lebanon · Zionsville · Whitestown · Thorntown',
            'agent_license' => 'Licensed Statewide — Indiana',
            'agent_response' => 'Within 2 business hours',
            'services_eyebrow' => 'Our Services',
            'services_h2' => 'How We Help You in Boone County',
            'services_lead' => 'Commercial real estate advisory for business owners, investors, and developers in Boone County.',
            'services_list' => [
                ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Commercial Site Selection', 'desc' => 'Identify retail, office, and industrial properties in Whitestown and Lebanon.', 'link_text' => 'Explore Commercial', 'link_url' => '/commercial'],
                ['icon' => 'fa-solid fa-tag', 'title' => 'Listing Commercial Assets', 'desc' => 'Target business buyers and national tenants with specialized marketing.', 'link_text' => 'Start Selling', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-key', 'title' => 'Commercial Leasing', 'desc' => 'Negotiate competitive retail and office space leases.', 'link_text' => 'View Properties', 'link_url' => '/contact'],
                ['icon' => 'fa-solid fa-building-columns', 'title' => 'Development Land', 'desc' => 'Acquire high-cap-rate commercial land along major interstates.', 'link_text' => 'Invest Smarter', 'link_url' => '/contact']
            ],
            'why_eyebrow' => 'Why Choose Us',
            'why_h2' => 'The Boone County Advantage',
            'why_lead' => 'Gurvinder Singh provides commercial real estate strategy to maximize your business potential.',
            'why_badges' => ['Licensed in Indiana', 'Fast Response', 'Commercial Specialist'],
            'why_points' => [
                ['num' => '01', 'title' => 'Commercial Insight', 'desc' => 'Understanding traffic counts, zoning laws, and I-65 developments.'],
                ['num' => '02', 'title' => 'Deal Structuring', 'desc' => 'Expert negotiation for commercial acquisition and lease contracts.'],
                ['num' => '03', 'title' => 'Client Focused', 'desc' => 'Dedicated representation tailored to business growth.'],
                ['num' => '04', 'title' => 'Multilingual Advisory', 'desc' => 'Serving investors in English, Punjabi, Hindi, and Spanish.']
            ],
            'faqs_list' => [
                ['question' => 'What types of commercial properties are available in Boone County?', 'answer' => 'Boone County offers retail storefronts, office suites, industrial warehouses, and development land.'],
                ['question' => 'Is Whitestown a good area for commercial investment?', 'answer' => 'Yes — Whitestown is one of Indiana fastest growing areas with massive industrial and retail development.']
            ],
            'cta_eyebrow' => 'Ready to Get Started?',
            'cta_h2' => 'Find Your Commercial Property in Boone County',
            'cta_desc' => 'Connect with Gurvinder Singh today for expert commercial real estate advisory.'
        ]
    ];

    foreach ($counties as $cData) {
        CountyPage::updateOrCreate(['slug' => $cData['slug']], $cData);
    }

    echo "All 9 Central Indiana County Landing Pages Seeded Successfully!\n";
}

try {
    setupAndSeedCounties();
} catch (\Exception $e) {
    echo "Primary DB Error, switching to SQLite...\n";
    config(['database.default' => 'sqlite']);
    config(['database.connections.sqlite.database' => database_path('database.sqlite')]);
    setupAndSeedCounties();
}
