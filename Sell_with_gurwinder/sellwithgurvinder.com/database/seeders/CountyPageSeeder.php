<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\CountyPage;

class CountyPageSeeder extends Seeder
{
    public function run()
    {
        $counties = [
            [
                'county_name' => 'Johnson County',
                'badge_num' => '01 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🌾',
                'slug' => 'johnson',
                'redirect_from' => 'johnson/houses-for-sale-in-johnson',
                'title' => 'Houses & Homes for Sale in Johnson County Indiana | Sell With Gurvinder',
                'meta_title' => 'Houses for Sale in Johnson County Indiana | Sell With Gurvinder',
                'meta_description' => 'Find houses for sale, new homes, and real estate in Johnson County Indiana including Greenwood, Franklin, and Bargersville.',
                'meta_keywords' => 'Houses for sale Johnson County Indiana, Real estate Greenwood Indiana, Franklin homes',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Indiana',
                'hero_title' => 'Houses & Real Estate in Johnson County Indiana',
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
                'card_focus' => 'Houses, Residential & New Builds',
                'card_coverage' => 'Johnson County, Indiana',
                'card_cities' => 'Greenwood · Franklin · Bargersville · Whiteland',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Our Services',
                'services_h2' => 'How We Help You in Johnson County',
                'services_lead' => 'Full-spectrum real estate representation across Central Indiana.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-magnifying-glass-location', 'title' => 'Buyer Representation', 'desc' => 'Curated property searches, off-market acreage deals, and expert contract negotiation.'],
                    ['icon' => 'fa-solid fa-bullhorn', 'title' => 'Listing & Selling', 'desc' => 'High-impact digital marketing, professional HDR media, and competitive pricing strategy.'],
                    ['icon' => 'fa-solid fa-seedling', 'title' => 'Land & Lot Acquisition', 'desc' => 'Zoning review, utility assessments, and development feasibility analysis for builders.'],
                    ['icon' => 'fa-solid fa-chart-pie', 'title' => 'Free Market Valuation', 'desc' => 'Pinpoint CMA reports for homeowners looking to maximize equity in Johnson County.']
                ],
                'why_eyebrow' => 'The Gurvinder Advantage',
                'why_h2' => 'Why Work with Gurvinder Singh in Johnson County',
                'why_lead' => 'Deep local knowledge paired with aggressive marketing and personal attention.',
                'why_badges' => ['White Stag Realty', '5-Star Rated', 'Local Market Specialist', '100% Free Consultation'],
                'why_points' => [
                    ['num' => '01', 'title' => 'Greenwood & Center Grove Insight', 'desc' => 'Years of boots-on-the-ground experience identifying high-value subdivisions and underpriced lots.'],
                    ['num' => '02', 'title' => 'Comprehensive Land Due Diligence', 'desc' => 'Understanding soil conditions, easements, setbacks, and county building codes before you commit.'],
                    ['num' => '03', 'title' => 'Modern Multi-Channel Marketing', 'desc' => 'Every listing gets targeted social ads, professional video, aerial drone media, and MLS syndication.'],
                    ['num' => '04', 'title' => 'Direct One-on-One Communication', 'desc' => 'You work directly with Gurvinder — no hand-offs to assistants or junior agents.']
                ],
                'faqs_list' => [
                    ['question' => 'What are property taxes like in Johnson County?', 'answer' => 'Indiana has a constitutionally capped property tax rate (1% for homesteads, 2% for other residential, 3% for commercial/land), making Johnson County very tax-friendly.'],
                    ['question' => 'How far is Johnson County from Downtown Indianapolis?', 'answer' => 'Most parts of Northern Johnson County (Greenwood/Center Grove) are a 15-20 minute drive along I-65 or US-31 to Downtown Indianapolis.'],
                    ['question' => 'Are there new home subdivisions available in Johnson County?', 'answer' => 'Yes, Bargersville, Greenwood, and Franklin all have active new construction developments by national and custom local builders.']
                ],
                'cta_eyebrow' => 'Start Your Search',
                'cta_h2' => 'Looking to Buy, Sell, or Invest in Johnson County?',
                'cta_desc' => 'Get in touch today for a free confidential consultation or personalized property search.'
            ],
            [
                'county_name' => 'Marion County',
                'badge_num' => '02 of 09',
                'badge_text' => 'Homes for Sale',
                'badge_emoji' => '🏛️',
                'slug' => 'marion',
                'redirect_from' => 'marion/homes-for-sale-in-marion',
                'title' => 'Homes for Sale in Marion County Indiana | Sell With Gurvinder',
                'meta_title' => 'Marion County Indiana Real Estate & Homes for Sale | Sell With Gurvinder',
                'meta_description' => 'Browse homes for sale, historic properties, and investment real estate across Marion County and Indianapolis with Gurvinder Singh.',
                'meta_keywords' => 'Marion County Real Estate, Indianapolis Homes for Sale, Broad Ripple Real Estate',
                'status' => true,
                'hero_tag' => 'Homes for Sale · Marion County',
                'hero_title' => 'Homes for Sale in Marion County, Indiana',
                'hero_desc' => 'Central Indiana’s economic powerhouse — from vibrant downtown lofts to leafy historic districts in Meridian-Kessler and Irvington.',
                'stat1_num' => '975k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '0 min', 'stat2_lbl' => 'To Indianapolis Core',
                'stat3_num' => '$225k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => 'Top 10', 'stat4_lbl' => 'US Job Growth Metro',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-city', 'title' => 'Urban Core & Suburbs', 'desc' => 'Diverse neighborhoods for every lifestyle'],
                    ['icon' => 'fa-solid fa-briefcase', 'title' => 'Top Employment Hub', 'desc' => 'Eli Lilly, Salesforce, IU Health & more'],
                    ['icon' => 'fa-solid fa-masks-theater', 'title' => 'Arts & Culture', 'desc' => 'Mass Ave, Fountain Square & White River State Park'],
                    ['icon' => 'fa-solid fa-trophy', 'title' => 'Sports Capital', 'desc' => 'Colts, Pacers, Indy 500 & NCAA']
                ],
                'about_eyebrow' => 'About Marion County',
                'about_h2' => 'Marion County — The Heart of Central Indiana',
                'about_lead' => 'Home to Indianapolis, Marion County combines urban energy with distinct neighborhood charm.',
                'about_desc' => 'Whether you seek a historic Craftsman in Irvington, a modern condo along the Canal, or a turnkey rental property, Marion County offers unmatched liquidity and diversity.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-building-columns', 'title' => 'Downtown Indianapolis', 'desc' => 'Condos, townhomes, and high-rise living near top dining and cultural attractions.'],
                    ['icon' => 'fa-solid fa-tree', 'title' => 'Meridian-Kessler & Broad Ripple', 'desc' => 'Iconic tree-lined streets, historic architecture, and vibrant local boutiques.'],
                    ['icon' => 'fa-solid fa-palette', 'title' => 'Fountain Square & Garfield Park', 'desc' => 'Creative districts with rapid appreciation and authentic artistic character.']
                ],
                'card_focus' => 'Urban Residential, Historic & Multi-Family',
                'card_coverage' => 'Marion County & Indianapolis',
                'card_cities' => 'Indianapolis · Speedway · Beech Grove · Lawrence',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Marion County Real Estate',
                'services_h2' => 'Specialized Representation for Indianapolis Buyers & Sellers',
                'services_lead' => 'Navigating Marion County’s nuanced micro-markets requires local expertise.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-house-chimney-window', 'title' => 'Single Family Homes', 'desc' => 'Expert guidance across historic districts, renovated bungalows, and modern builds.'],
                    ['icon' => 'fa-solid fa-chart-line', 'title' => 'Investor Portfolio Strategy', 'desc' => 'Cash flow analysis, cap rates, and off-market deal sourcing for BRRRR & buy-and-hold investors.'],
                    ['icon' => 'fa-solid fa-tags', 'title' => 'Listing & Selling', 'desc' => 'Staging recommendations, HDR photography, and targeted digital buyer campaigns.'],
                    ['icon' => 'fa-solid fa-handshake', 'title' => 'Relocation Services', 'desc' => 'Helping medical, tech, and corporate professionals relocate seamlessly to Indianapolis.']
                ],
                'why_eyebrow' => 'Local Expertise',
                'why_h2' => 'Why Choose Gurvinder for Marion County Real Estate',
                'why_lead' => 'Honest advice, responsive service, and a data-driven approach to every transaction.',
                'why_badges' => ['Indianapolis Specialist', 'White Stag Realty', 'Investor Friendly', 'Negotiation Expert'],
                'why_points' => [
                    ['num' => '01', 'title' => 'Micro-Market Knowledge', 'desc' => 'Pricing dynamics change street by street in Marion County; we know where the value lies.'],
                    ['num' => '02', 'title' => 'Aggressive Digital Marketing', 'desc' => 'Maximum exposure through Google Ads, social targeting, MLS, and real estate networks.'],
                    ['num' => '03', 'title' => 'Clear, Honest Communication', 'desc' => 'Transparent updates and direct access throughout the entire buying or selling process.'],
                    ['num' => '04', 'title' => 'Proven Track Record', 'desc' => 'Top-tier client satisfaction and strong negotiation skills that protect your equity.']
                ],
                'faqs_list' => [
                    ['question' => 'Which Marion County neighborhoods have highest appreciation?', 'answer' => 'Areas like Fountain Square, Bates-Hendricks, Near Eastside, and Broad Ripple have shown tremendous sustained appreciation over the last 5 years.'],
                    ['question' => 'Is Marion County good for real estate investors?', 'answer' => 'Yes, Indianapolis is consistently ranked among the top US metros for rental yields, affordability, and population growth.'],
                    ['question' => 'What are the school options in Marion County?', 'answer' => 'Marion County includes Indianapolis Public Schools (IPS), Township school districts (Washington, Pike, Lawrence, Wayne, Perry, Warren, Decatur, Franklin), and top charter/private schools.']
                ],
                'cta_eyebrow' => 'Connect Today',
                'cta_h2' => 'Ready to Explore Marion County Real Estate?',
                'cta_desc' => 'Let’s discuss your buying or selling goals in Central Indiana.'
            ],
            [
                'county_name' => 'Howard County',
                'badge_num' => '03 of 09',
                'badge_text' => 'Homes for Sale',
                'badge_emoji' => '⚙️',
                'slug' => 'howard',
                'redirect_from' => 'howard/homes-for-sale-in-howard',
                'title' => 'Homes for Sale in Howard County Indiana | Kokomo Real Estate',
                'meta_title' => 'Howard County Indiana Real Estate & Homes for Sale | Sell With Gurvinder',
                'meta_description' => 'Discover affordable homes for sale, historic properties, and acreage in Howard County and Kokomo, Indiana with Gurvinder Singh.',
                'meta_keywords' => 'Howard County Real Estate, Kokomo Indiana Homes for Sale, Kokomo Real Estate Agent',
                'status' => true,
                'hero_tag' => 'Homes for Sale · Howard County',
                'hero_title' => 'Homes for Sale in Howard County, Indiana',
                'hero_desc' => 'Affordable Midwest living with booming industrial investment — Kokomo is Central Indiana’s top value market.',
                'stat1_num' => '83k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '$6.5B+', 'stat2_lbl' => 'Recent EV Battery Investments',
                'stat3_num' => '$165k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => '45 min', 'stat4_lbl' => 'North of Indianapolis',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-bolt', 'title' => 'EV & Tech Boom', 'desc' => 'Stellantis & Samsung SDI mega-investments'],
                    ['icon' => 'fa-solid fa-piggy-bank', 'title' => 'High Affordability', 'desc' => 'Significantly lower cost of living'],
                    ['icon' => 'fa-solid fa-tree', 'title' => 'Parks & Trails', 'desc' => 'Walk Heritage Trail & Kokomo Beach'],
                    ['icon' => 'fa-solid fa-school', 'title' => 'Great Schools', 'desc' => 'Northwestern, Western & Kokomo Schools']
                ],
                'about_eyebrow' => 'About Howard County',
                'about_h2' => 'Howard County — Innovation, Affordability & Growth',
                'about_lead' => 'Anchored by Kokomo, Howard County is experiencing an economic renaissance powered by billions in clean tech manufacturing.',
                'about_desc' => 'For home buyers, Howard County delivers incredible value with spacious single-family homes, scenic country properties, and outstanding rental yields for investors.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-city', 'title' => 'Kokomo', 'desc' => 'Dynamic county seat with rich automotive history, vibrant downtown, and established neighborhoods.'],
                    ['icon' => 'fa-solid fa-wheat-awn', 'title' => 'Western Howard & Russiaville', 'desc' => 'Quiet rural-suburban living with top-rated Western School Corporation.'],
                    ['icon' => 'fa-solid fa-house-laptop', 'title' => 'Northwestern & Greentown', 'desc' => 'Spacious country lots, family-centric communities, and tight-knit local spirit.']
                ],
                'card_focus' => 'Residential, Investment Properties & Land',
                'card_coverage' => 'Howard County & Kokomo Metro',
                'card_cities' => 'Kokomo · Russiaville · Greentown',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Real Estate Services',
                'services_h2' => 'Full Service Representation in Howard County',
                'services_lead' => 'Whether you are buying your first home or expanding your rental portfolio in Kokomo, we are here to assist.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-house-chimney-user', 'title' => 'Buyer Representation', 'desc' => 'Finding the right home in Kokomo, Western, or Northwestern districts at the best price.'],
                    ['icon' => 'fa-solid fa-chart-column', 'title' => 'Listing & Marketing', 'desc' => 'Targeted advertising to local buyers and relocating tech/engineering professionals.'],
                    ['icon' => 'fa-solid fa-building-wheat', 'title' => 'Acreage & Country Lots', 'desc' => 'Helping buyers secure quiet rural properties with outbuildings and land.'],
                    ['icon' => 'fa-solid fa-sack-dollar', 'title' => 'Investor Cashflow Analysis', 'desc' => 'Guiding out-of-state and local investors into high cap-rate rental assets.']
                ],
                'why_eyebrow' => 'Why Gurvinder',
                'why_h2' => 'Your Trusted Real Estate Partner in Howard County',
                'why_lead' => 'White Stag Realty brings statewide reach with local market focus.',
                'why_badges' => ['Kokomo Market Expert', 'White Stag Realty', 'Relocation Specialist', 'Affordable Housing Leader'],
                'why_points' => [
                    ['num' => '01', 'title' => 'EV Economic Awareness', 'desc' => 'Understanding how local battery plant developments impact future neighborhood appreciation.'],
                    ['num' => '02', 'title' => 'First-Time Buyer Guidance', 'desc' => 'Connecting buyers with Indiana Housing & Community Development Authority (IHCDA) programs.'],
                    ['num' => '03', 'title' => 'Seamless Digital Process', 'desc' => 'Electronic signatures, virtual walkthroughs, and fast communication for busy clients.'],
                    ['num' => '04', 'title' => 'Skilled Negotiation', 'desc' => 'Getting seller concessions, home inspection repairs, and competitive purchase terms.']
                ],
                'faqs_list' => [
                    ['question' => 'Why are people moving to Kokomo / Howard County?', 'answer' => 'Billion-dollar battery manufacturing plants by Stellantis and Samsung SDI are creating thousands of high-paying jobs, driving strong housing demand.'],
                    ['question' => 'What is the median home price in Howard County?', 'answer' => 'The median home price is around $165,000, making it one of the most affordable markets in Central Indiana.'],
                    ['question' => 'How far is Kokomo from Indianapolis and Westfield?', 'answer' => 'Kokomo is about 35-40 minutes north of Westfield along US-31, providing easy highway access.']
                ],
                'cta_eyebrow' => 'Get Started',
                'cta_h2' => 'Find Your Dream Home in Howard County',
                'cta_desc' => 'Contact Gurvinder Singh today to view available listings or request a property evaluation.'
            ],
            [
                'county_name' => 'Morgan County',
                'badge_num' => '04 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🌲',
                'slug' => 'morgan',
                'redirect_from' => 'morgan/houses-for-sale-in-morgan',
                'title' => 'Houses & Real Estate for Sale in Morgan County Indiana | Sell With Gurvinder',
                'meta_title' => 'Morgan County Indiana Real Estate & Houses for Sale | Sell With Gurvinder',
                'meta_description' => 'Explore houses for sale, wooded acreage, and family homes in Morgan County Indiana including Mooresville and Martinsville.',
                'meta_keywords' => 'Morgan County Real Estate, Mooresville Indiana Homes for Sale, Martinsville Real Estate',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Morgan County',
                'hero_title' => 'Houses & Scenic Properties in Morgan County, Indiana',
                'hero_desc' => 'Rolling hills, premier acreage, and rapid I-69 commuter growth — discover Morgan County living.',
                'stat1_num' => '72k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '20 min', 'stat2_lbl' => 'To Indy Airport & Downtown',
                'stat3_num' => '$265k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => 'I-69', 'stat4_lbl' => 'Completed Highway Corridor',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-mountain-sun', 'title' => 'Scenic Topography', 'desc' => 'Rolling wooded hills & Morgan-Monroe State Forest'],
                    ['icon' => 'fa-solid fa-road-circle-check', 'title' => 'New I-69 Corridor', 'desc' => 'Direct high-speed link to Indianapolis and Bloomington'],
                    ['icon' => 'fa-solid fa-house-flag', 'title' => 'Mooresville & Martinsville', 'desc' => 'Historic towns with vibrant suburban growth'],
                    ['icon' => 'fa-solid fa-tractor', 'title' => 'Acreage & Equestrian', 'desc' => 'Spacious land tracts and country estates']
                ],
                'about_eyebrow' => 'About Morgan County',
                'about_h2' => 'Morgan County — Scenic Country Living Near Indianapolis',
                'about_lead' => 'Located southwest of Indianapolis, Morgan County offers natural beauty, strong community roots, and easy city access.',
                'about_desc' => 'The recently completed I-69 expansion has transformed Morgan County into a top choice for buyers seeking more space, acreage, and tranquility without sacrificing their commute.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-house-chimney', 'title' => 'Mooresville', 'desc' => 'Closest to Indianapolis with excellent schools, vibrant shopping corridors, and new residential subdivisions.'],
                    ['icon' => 'fa-solid fa-monument', 'title' => 'Martinsville', 'desc' => 'Historic county seat with charming town square, mineral springs heritage, and scenic hill country.'],
                    ['icon' => 'fa-solid fa-tree-city', 'title' => 'Monrovia & Paragon', 'desc' => 'Quiet rural communities with spacious custom lots, horse properties, and farm acreage.']
                ],
                'card_focus' => 'Houses, Wooded Lots & Acreage',
                'card_coverage' => 'Morgan County, Indiana',
                'card_cities' => 'Mooresville · Martinsville · Monrovia · Paragon',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Morgan County Real Estate',
                'services_h2' => 'Expert Real Estate Services Across Morgan County',
                'services_lead' => 'Guiding clients through rural and suburban real estate transactions.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-compass', 'title' => 'Home Buyer Guidance', 'desc' => 'Helping families find their ideal property in Mooresville, Martinsville, or Monroe-Gregg schools.'],
                    ['icon' => 'fa-solid fa-camera', 'title' => 'Listing with Aerial Drone Media', 'desc' => 'Highlighting acreage, boundaries, and scenic views with professional 4K drone videography.'],
                    ['icon' => 'fa-solid fa-map-location-dot', 'title' => 'Land & Lot Representation', 'desc' => 'Assisting with septic checks, well inspections, surveys, and topography reviews.'],
                    ['icon' => 'fa-solid fa-calculator', 'title' => 'Free Home Equity Analysis', 'desc' => 'Comprehensive market assessment to price your Morgan County home for maximum return.']
                ],
                'why_eyebrow' => 'Client Benefits',
                'why_h2' => 'Why Partner with Gurvinder Singh',
                'why_lead' => 'Dedicated service, marketing excellence, and deep Central Indiana market reach.',
                'why_badges' => ['Morgan County Specialist', 'White Stag Realty', 'Acreage Expert', 'Top Negotiator'],
                'why_points' => [
                    ['num' => '01', 'title' => 'I-69 Growth Knowledge', 'desc' => 'Understanding future commercial and residential development along the new Interstate 69 interchanges.'],
                    ['num' => '02', 'title' => 'Land & Well/Septic Savvy', 'desc' => 'Navigating rural utilities, soil tests, and easements with confidence.'],
                    ['num' => '03', 'title' => 'Statewide MLS Exposure', 'desc' => 'Your property is seen by thousands of active buyers across Central and Southern Indiana.'],
                    ['num' => '04', 'title' => 'Fast & Reliable Support', 'desc' => 'Always accessible by phone, text, or email throughout your real estate journey.']
                ],
                'faqs_list' => [
                    ['question' => 'How has I-69 impacted Morgan County real estate?', 'answer' => 'The completion of I-69 has cut commute times to Downtown Indianapolis and Bloomington significantly, boosting property values in Mooresville and Martinsville.'],
                    ['question' => 'What school districts are in Morgan County?', 'answer' => 'Morgan County includes Mooresville Consolidated School Corporation, MSD of Martinsville, and Monroe-Gregg School District (Monrovia).'],
                    ['question' => 'Can I find homes with 5+ acres in Morgan County?', 'answer' => 'Yes, Morgan County is one of the best areas near Indy for wooded acreage tracts, equestrian properties, and private retreats.']
                ],
                'cta_eyebrow' => 'Connect Now',
                'cta_h2' => 'Explore Morgan County Properties Today',
                'cta_desc' => 'Get in touch for available listings, acreage properties, or a free home valuation.'
            ],
            [
                'county_name' => 'Hendricks County',
                'badge_num' => '05 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🏡',
                'slug' => 'hendricks',
                'redirect_from' => 'hendricks/houses-for-sale-in-hendricks',
                'title' => 'Houses & Real Estate for Sale in Hendricks County Indiana | Sell With Gurvinder',
                'meta_title' => 'Hendricks County Real Estate & Houses for Sale | Sell With Gurvinder',
                'meta_description' => 'Discover houses for sale and real estate in Hendricks County Indiana including Avon, Brownsburg, Plainfield, and Danville with Gurvinder Singh.',
                'meta_keywords' => 'Hendricks County Real Estate, Avon Indiana Homes, Brownsburg Real Estate, Plainfield Homes for Sale',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Hendricks County',
                'hero_title' => 'Houses & Real Estate in Hendricks County, Indiana',
                'hero_desc' => 'Top-rated schools, award-winning parks, and fast Indianapolis access — Hendricks County is a premier family market.',
                'stat1_num' => '180k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '#1', 'stat2_lbl' => 'Top Rated School Districts',
                'stat3_num' => '$315k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => '15 min', 'stat4_lbl' => 'To Indy Airport & I-70/I-74',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Four 4-Star School Systems', 'desc' => 'Brownsburg, Avon, Plainfield & Danville'],
                    ['icon' => 'fa-solid fa-plane-departure', 'title' => 'Proximity to Airport', 'desc' => 'Minutes from Indianapolis International Airport'],
                    ['icon' => 'fa-solid fa-tree', 'title' => 'Vibrant Parks & Trails', 'desc' => 'Vandalia Trail, Arbuckle Park & Washington Township Park'],
                    ['icon' => 'fa-solid fa-cart-shopping', 'title' => 'Retail & Dining Hub', 'desc' => 'The Shops at Perry Crossing & US-36 corridor']
                ],
                'about_eyebrow' => 'About Hendricks County',
                'about_h2' => 'Hendricks County — Suburban Excellence on Indy’s West Side',
                'about_lead' => 'Directly west of Indianapolis, Hendricks County is recognized as one of Indiana’s fastest-growing and most desirable communities.',
                'about_desc' => 'From the top-ranked schools of Brownsburg to the bustling shopping in Avon, the logistics powerhouse of Plainfield, and the historic courthouse square in Danville, Hendricks County offers unmatched quality of life.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-house-chimney-window', 'title' => 'Brownsburg', 'desc' => 'Nationally ranked school district, vibrant town center, and beautiful modern neighborhoods.'],
                    ['icon' => 'fa-solid fa-store', 'title' => 'Avon', 'desc' => 'Thriving commercial corridor along US-36 with extensive subdivisions and top-tier family amenities.'],
                    ['icon' => 'fa-solid fa-truck-fast', 'title' => 'Plainfield & Danville', 'desc' => 'Plainfield’s trail system & logistics corridor paired with Danville’s classic county-seat charm.']
                ],
                'card_focus' => 'Suburban Residential, Luxury & New Construction',
                'card_coverage' => 'Hendricks County, Indiana',
                'card_cities' => 'Brownsburg · Avon · Plainfield · Danville · Pittsboro',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Hendricks County Representation',
                'services_h2' => 'Helping Buyers & Sellers Excel in Hendricks County',
                'services_lead' => 'Get a competitive edge in one of Indiana’s hottest real estate markets.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-key', 'title' => 'Home Buyer Services', 'desc' => 'Priority access to new listings, competitive offer strategies, and school district matching.'],
                    ['icon' => 'fa-solid fa-chart-line-up', 'title' => 'Maximum Value Listings', 'desc' => 'Strategic staging, premium HDR photography, and targeted digital campaigns for top dollar.'],
                    ['icon' => 'fa-solid fa-building-user', 'title' => 'New Construction Representation', 'desc' => 'Independent buyer advocacy when purchasing from builders in Brownsburg and Avon.'],
                    ['icon' => 'fa-solid fa-file-invoice-dollar', 'title' => 'Free Comparative Market Analysis', 'desc' => 'Accurate valuation report reflecting recent sold data in your specific neighborhood.']
                ],
                'why_eyebrow' => 'The Difference',
                'why_h2' => 'Why Work With Gurvinder in Hendricks County',
                'why_lead' => 'Trusted advice, deep local market knowledge, and client-first commitment.',
                'why_badges' => ['Hendricks County Specialist', 'White Stag Realty', 'New Build Expert', '5-Star Service'],
                'why_points' => [
                    ['num' => '01', 'title' => 'West Side Insight', 'desc' => 'Deep familiarity with school boundaries, tax rates, and neighborhood vibes in Avon and Brownsburg.'],
                    ['num' => '02', 'title' => 'Builder Negotiation Experience', 'desc' => 'Ensuring you get builder incentives, lot premiums discounted, and quality construction inspections.'],
                    ['num' => '03', 'title' => 'Modern Marketing Technology', 'desc' => 'Utilizing AI-driven advertising, social reels, and high-converting listing pages.'],
                    ['num' => '04', 'title' => 'Dedicated Advocacy', 'desc' => 'Protecting your interests at every step from earnest money to closing day.']
                ],
                'faqs_list' => [
                    ['question' => 'How are the schools in Hendricks County?', 'answer' => 'Brownsburg, Avon, Plainfield, and Danville are consistently ranked among the top school corporations in the State of Indiana.'],
                    ['question' => 'What is the commute from Brownsburg or Avon to Downtown Indianapolis?', 'answer' => 'Commute times typically range from 20 to 30 minutes via I-74, I-70, or Rockville Road (US-36).'],
                    ['question' => 'Are there new construction homes available in Hendricks County?', 'answer' => 'Yes, there are numerous active new construction communities across Brownsburg, Avon, and Plainfield across various price points.']
                ],
                'cta_eyebrow' => 'Take the Next Step',
                'cta_h2' => 'Find Your Next Home in Hendricks County',
                'cta_desc' => 'Contact Gurvinder Singh today for a personalized property search or listing consultation.'
            ],
            [
                'county_name' => 'Putnam County',
                'badge_num' => '06 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🎓',
                'slug' => 'putnam',
                'redirect_from' => 'putnam/houses-for-sale-in-putnam',
                'title' => 'Houses for Sale in Putnam County Indiana | Greencastle Real Estate',
                'meta_title' => 'Putnam County Indiana Real Estate & Houses for Sale | Sell With Gurvinder',
                'meta_description' => 'Search houses for sale, historic homes, and land in Putnam County Indiana including Greencastle and DePauw University area.',
                'meta_keywords' => 'Putnam County Real Estate, Greencastle Indiana Homes for Sale, DePauw Real Estate',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Putnam County',
                'hero_title' => 'Houses & Land for Sale in Putnam County, Indiana',
                'hero_desc' => 'Historic college town charm, scenic covered bridges, and affordable country living.',
                'stat1_num' => '37k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => 'DePauw', 'stat2_lbl' => 'Historic University Town',
                'stat3_num' => '$195k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => '40 min', 'stat4_lbl' => 'West of Indianapolis',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'DePauw University', 'desc' => 'Prestigious liberal arts college & cultural center'],
                    ['icon' => 'fa-solid fa-bridge', 'title' => 'Covered Bridges & Heritage', 'desc' => 'Historic charm, Nature Park & Cataract Falls nearby'],
                    ['icon' => 'fa-solid fa-dollar-sign', 'title' => 'High Affordability', 'desc' => 'Great value per square foot and low property taxes'],
                    ['icon' => 'fa-solid fa-road', 'title' => 'I-70 & US-40 Access', 'desc' => 'Easy straight shot east to Indianapolis or west to Terre Haute']
                ],
                'about_eyebrow' => 'About Putnam County',
                'about_h2' => 'Putnam County — Collegiate Culture & Rural Tranquility',
                'about_lead' => 'Putnam County combines the cultural energy of Greencastle with scenic farmland, historic covered bridges, and spacious rural living.',
                'about_desc' => 'Whether you are seeking a Victorian home near DePauw University, a modern home in a peaceful subdivision, or expansive acreage for hunting and farming, Putnam County offers tremendous value.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-landmark-dome', 'title' => 'Greencastle', 'desc' => 'Vibrant university town with restored historic square, independent restaurants, and cultural events.'],
                    ['icon' => 'fa-solid fa-tree', 'title' => 'Cloverdale', 'desc' => 'Conveniently located along I-70 with quick highway access and close proximity to Lieber State Recreation Area.'],
                    ['icon' => 'fa-solid fa-wheat-awn', 'title' => 'Bainbridge & Roachdale', 'desc' => 'Peaceful northern communities offering affordable small-town living and open countryside.']
                ],
                'card_focus' => 'Houses, Historic Homes & Rural Land',
                'card_coverage' => 'Putnam County & Greencastle',
                'card_cities' => 'Greencastle · Cloverdale · Bainbridge · Roachdale',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Putnam County Real Estate',
                'services_h2' => 'Trusted Real Estate Guidance in Putnam County',
                'services_lead' => 'Helping buyers and sellers navigate Greencastle and rural Putnam County real estate.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-magnifying-glass', 'title' => 'Residential Buyer Services', 'desc' => 'Finding quality homes in Greencastle Community, South Putnam, Cloverdale, and North Putnam districts.'],
                    ['icon' => 'fa-solid fa-camera-retro', 'title' => 'Strategic Home Marketing', 'desc' => 'Showcasing your property to buyers across Central and Western Indiana with professional media.'],
                    ['icon' => 'fa-solid fa-tractor', 'title' => 'Land & Recreational Property', 'desc' => 'Assisting with agricultural parcels, hunting land, and private wooded building sites.'],
                    ['icon' => 'fa-solid fa-chart-simple', 'title' => 'Free Property Valuation', 'desc' => 'Get an accurate, no-obligation estimate of your home or land’s current market value.']
                ],
                'why_eyebrow' => 'Why Work With Us',
                'why_h2' => 'Your Putnam County Real Estate Specialist',
                'why_lead' => 'White Stag Realty delivers big-market marketing with attentive, personalized care.',
                'why_badges' => ['Putnam County Expert', 'White Stag Realty', 'Historic Property Savvy', 'Land Specialist'],
                'why_points' => [
                    ['num' => '01', 'title' => 'Greencastle Market Knowledge', 'desc' => 'Understanding university rental demand, historic property considerations, and local subdivisions.'],
                    ['num' => '02', 'title' => 'I-70 Corridor Insights', 'desc' => 'Targeting commuters who want more land and affordable prices within 40 minutes of Indianapolis.'],
                    ['num' => '03', 'title' => 'Hands-On Client Support', 'desc' => 'Direct communication, honest feedback, and skilled negotiation from contract to close.'],
                    ['num' => '04', 'title' => 'Modern Marketing Reach', 'desc' => 'Your listing is promoted across social channels, major portals, and our statewide agent network.']
                ],
                'faqs_list' => [
                    ['question' => 'How far is Greencastle from Indianapolis?', 'answer' => 'Greencastle is approximately 40-45 minutes west of Indianapolis via I-70 or US-40.'],
                    ['question' => 'What school districts are in Putnam County?', 'answer' => 'Putnam County features four school corporations: Greencastle Community, South Putnam, North Putnam, and Cloverdale Community.'],
                    ['question' => 'Is Putnam County good for investment properties?', 'answer' => 'Yes, student housing near DePauw University and single-family rentals in Greencastle offer strong cap rates and consistent tenant demand.']
                ],
                'cta_eyebrow' => 'Get in Touch',
                'cta_h2' => 'Ready to Explore Putnam County Real Estate?',
                'cta_desc' => 'Contact Gurvinder Singh today to schedule a showing or discuss selling your property.'
            ],
            [
                'county_name' => 'Hamilton County',
                'badge_num' => '07 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '💎',
                'slug' => 'hamilton',
                'redirect_from' => 'hamilton/houses-for-sale-in-hamilton',
                'title' => 'Houses & Luxury Homes for Sale in Hamilton County Indiana | Sell With Gurvinder',
                'meta_title' => 'Hamilton County Real Estate | Carmel, Fishers, Noblesville, Westfield Homes',
                'meta_description' => 'Discover luxury homes, new construction, and family houses in Hamilton County Indiana including Carmel, Fishers, Noblesville, and Westfield.',
                'meta_keywords' => 'Hamilton County Real Estate, Carmel Indiana Homes for Sale, Fishers Real Estate, Westfield Homes, Noblesville',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Hamilton County',
                'hero_title' => 'Houses & Luxury Real Estate in Hamilton County, Indiana',
                'hero_desc' => 'Nationally ranked as America’s top places to live — Carmel, Fishers, Noblesville & Westfield.',
                'stat1_num' => '360k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '#1', 'stat2_lbl' => 'Ranked Best Places to Live in US',
                'stat3_num' => '$425k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => 'Top 1%', 'stat4_lbl' => 'Nationally Ranked Schools',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-trophy', 'title' => '#1 Best Places to Live', 'desc' => 'Carmel, Fishers & Westfield consistently top US rankings'],
                    ['icon' => 'fa-solid fa-school-flag', 'title' => 'Premier School Systems', 'desc' => 'Carmel Clay, HSE, Noblesville & Westfield Washington'],
                    ['icon' => 'fa-solid fa-person-biking', 'title' => 'Monon Trail & Grand Park', 'desc' => 'World-class trail networks and youth sports campus'],
                    ['icon' => 'fa-solid fa-utensils', 'title' => 'Dining & Arts Districts', 'desc' => 'Carmel Arts & Design, Fishers District, Noblesville Square']
                ],
                'about_eyebrow' => 'About Hamilton County',
                'about_h2' => 'Hamilton County — Indiana’s Crown Jewel of Real Estate',
                'about_lead' => 'Located directly north of Indianapolis, Hamilton County is celebrated nationwide for exceptional schools, pristine parks, and vibrant downtown centers.',
                'about_desc' => 'Whether you are drawn to the European elegance of Carmel, the tech hub and Nickel Plate District in Fishers, the sports energy and new builds in Westfield, or the historic riverfront charm of Noblesville, Hamilton County offers unmatched prestige and long-term equity growth.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-archway', 'title' => 'Carmel', 'desc' => 'Arts & Design District, City Center, Monon Trail, and world-class luxury custom estates.'],
                    ['icon' => 'fa-solid fa-laptop-code', 'title' => 'Fishers', 'desc' => 'High-tech entrepreneurial hub with Fishers District, Geist Reservoir waterfront, and top HSE schools.'],
                    ['icon' => 'fa-solid fa-futbol', 'title' => 'Westfield & Noblesville', 'desc' => 'Westfield’s booming Grand Park communities paired with Noblesville’s historic square and Morse Reservoir.']
                ],
                'card_focus' => 'Houses, Luxury Estates & New Subdivisions',
                'card_coverage' => 'Hamilton County, Indiana',
                'card_cities' => 'Carmel · Fishers · Noblesville · Westfield · Cicero',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Hamilton County Services',
                'services_h2' => 'Elevated Real Estate Services in Hamilton County',
                'services_lead' => 'Strategic representation in Central Indiana’s most competitive housing market.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-gem', 'title' => 'Luxury Home Representation', 'desc' => 'Discreet, high-touch buyer and seller representation for executive and custom homes.'],
                    ['icon' => 'fa-solid fa-bullhorn', 'title' => 'Premium Listing Marketing', 'desc' => 'High-end HDR photography, 4K cinematic video walkthroughs, and targeted high-net-worth digital ads.'],
                    ['icon' => 'fa-solid fa-building-circle-check', 'title' => 'New Construction Guidance', 'desc' => 'Navigating lot selection, structural upgrades, and builder contracts in Carmel, Westfield, and Fishers.'],
                    ['icon' => 'fa-solid fa-water', 'title' => 'Waterfront Properties', 'desc' => 'Specialized knowledge of Geist and Morse Reservoir dock rights, covenants, and valuations.']
                ],
                'why_eyebrow' => 'Why Gurvinder',
                'why_h2' => 'Your Trusted Hamilton County Real Estate Advisor',
                'why_lead' => 'In-depth market knowledge, innovative digital marketing, and relentless client advocacy.',
                'why_badges' => ['Hamilton County Specialist', 'White Stag Realty', 'Luxury Market Expert', 'Top Negotiator'],
                'why_points' => [
                    ['num' => '01', 'title' => 'Hyper-Local Market Intel', 'desc' => 'Tracking off-market listings, pending builder releases, and neighborhood price trends across the Northside.'],
                    ['num' => '02', 'title' => 'Winning in Multiple Offers', 'desc' => 'Proven escalation strategies and contract terms that get your offer accepted in competitive situations.'],
                    ['num' => '03', 'title' => 'Maximum Equity for Sellers', 'desc' => 'Professional staging advice, price optimization, and wide-reaching marketing that drives top dollar.'],
                    ['num' => '04', 'title' => 'Seamless Executive Relocation', 'desc' => 'Comprehensive neighborhood and school matching for families moving to Central Indiana.']
                ],
                'faqs_list' => [
                    ['question' => 'Why is Hamilton County so popular for families?', 'answer' => 'Carmel, Fishers, Noblesville, and Westfield feature top-rated schools in Indiana, extremely low crime rates, pristine parks, and robust job markets.'],
                    ['question' => 'What is the median home price in Hamilton County?', 'answer' => 'The median price is around $425,000, with luxury homes ranging well over $1M-$3M in premier communities.'],
                    ['question' => 'Are there new home developments in Westfield and Noblesville?', 'answer' => 'Yes, Westfield and Noblesville are two of the most active new construction corridors in Central Indiana with extensive master-planned communities.']
                ],
                'cta_eyebrow' => 'Start Exploring',
                'cta_h2' => 'Experience the Best of Hamilton County Real Estate',
                'cta_desc' => 'Connect with Gurvinder Singh for exclusive access to premier Northside listings.'
            ],
            [
                'county_name' => 'Hancock County',
                'badge_num' => '08 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🏡',
                'slug' => 'hancock',
                'redirect_from' => 'hancock/houses-for-sale-in-hancock',
                'title' => 'Houses for Sale in Hancock County Indiana | Greenfield Real Estate',
                'meta_title' => 'Hancock County Real Estate & Houses for Sale | Sell With Gurvinder',
                'meta_description' => 'Browse houses for sale and real estate in Hancock County Indiana including Greenfield, McCordsville, New Palestine, and Fortville.',
                'meta_keywords' => 'Hancock County Real Estate, Greenfield Indiana Homes, McCordsville Real Estate, New Palestine Homes',
                'status' => true,
                'hero_tag' => 'Houses for Sale · Hancock County',
                'hero_title' => 'Houses & Real Estate in Hancock County, Indiana',
                'hero_desc' => 'Booming Eastside suburbs, top-rated schools, and expansive acreage — discover Hancock County.',
                'stat1_num' => '82k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => 'Top 5', 'stat2_lbl' => 'Fastest Growing IN Counties',
                'stat3_num' => '$285k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => '20 min', 'stat4_lbl' => 'East of Indianapolis via I-70',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-chart-line', 'title' => 'Rapid Growth Corridor', 'desc' => 'McCordsville & Mount Comfort tech & logistics corridor'],
                    ['icon' => 'fa-solid fa-graduation-cap', 'title' => 'Top School Districts', 'desc' => 'Mt. Vernon, New Palestine & Greenfield-Central'],
                    ['icon' => 'fa-solid fa-store', 'title' => 'Historic Downtowns', 'desc' => 'Charming shops in Fortville & historic Greenfield square'],
                    ['icon' => 'fa-solid fa-tractor', 'title' => 'Subdivisions & Land', 'desc' => 'New master-planned neighborhoods & country acreage']
                ],
                'about_eyebrow' => 'About Hancock County',
                'about_h2' => 'Hancock County — Rapid Growth with Small-Town Warmth',
                'about_lead' => 'Situated directly east of Indianapolis, Hancock County is one of Central Indiana’s top growth markets.',
                'about_desc' => 'With the upscale expansion in McCordsville and Fortville, top-rated Southern schools in New Palestine, and the historic charm of Greenfield, Hancock County provides exceptional value, modern amenities, and easy interstate access.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-house-chimney', 'title' => 'McCordsville & Fortville', 'desc' => 'Fast-growing northern corridor near Geist Reservoir with trendy restaurants and new subdivisions.'],
                    ['icon' => 'fa-solid fa-landmark', 'title' => 'Greenfield', 'desc' => 'Historic county seat of James Whitcomb Riley fame, featuring extensive parks, shopping, and diverse housing.'],
                    ['icon' => 'fa-solid fa-tree', 'title' => 'New Palestine', 'desc' => 'Highly sought-after school district with custom home neighborhoods and scenic country properties.']
                ],
                'card_focus' => 'Houses, Subdivisions & Rural Acreage',
                'card_coverage' => 'Hancock County, Indiana',
                'card_cities' => 'Greenfield · McCordsville · New Palestine · Fortville',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Hancock County Services',
                'services_h2' => 'Comprehensive Real Estate Services in Hancock County',
                'services_lead' => 'Your trusted partner for buying, selling, and investing in Hancock County.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-house-user', 'title' => 'Home Buyer Advocacy', 'desc' => 'Guiding you to the best neighborhoods and new construction communities across Hancock County.'],
                    ['icon' => 'fa-solid fa-bullhorn', 'title' => 'Full-Service Listing Representation', 'desc' => 'Professional photography, open house marketing, and targeted digital ads to sell your home fast.'],
                    ['icon' => 'fa-solid fa-building-shield', 'title' => 'New Home Construction', 'desc' => 'Expert representation when building with national and custom builders in McCordsville and Greenfield.'],
                    ['icon' => 'fa-solid fa-file-invoice', 'title' => 'Free Home Evaluation', 'desc' => 'Understand your home’s exact current market value with a detailed comparative market analysis.']
                ],
                'why_eyebrow' => 'The Gurvinder Advantage',
                'why_h2' => 'Why Choose Gurvinder Singh in Hancock County',
                'why_lead' => 'Local insight, aggressive marketing, and transparent client communication.',
                'why_badges' => ['Hancock County Specialist', 'White Stag Realty', 'New Home Expert', '5-Star Client Rating'],
                'why_points' => [
                    ['num' => '01', 'title' => 'Eastside Corridor Knowledge', 'desc' => 'Deep understanding of school corporation lines, new infrastructure, and future town center developments.'],
                    ['num' => '02', 'title' => 'Builder Contract Savvy', 'desc' => 'Ensuring your rights and equity are protected when negotiating with home builders.'],
                    ['num' => '03', 'title' => 'High-Impact Digital Marketing', 'desc' => 'Targeted online ads that reach qualified buyers across the Greater Indianapolis region.'],
                    ['num' => '04', 'title' => 'Personal Attention', 'desc' => 'You work directly with Gurvinder from initial search to closing day.']
                ],
                'faqs_list' => [
                    ['question' => 'How are the school systems in Hancock County?', 'answer' => 'Hancock County features highly regarded school corporations including Mt. Vernon Community, Southern Hancock (New Palestine), Greenfield-Central, and Eastern Hancock.'],
                    ['question' => 'How far is Hancock County from Downtown Indianapolis?', 'answer' => 'Greenfield, McCordsville, and New Palestine are all within a 20-30 minute drive to Downtown Indianapolis via I-70 or US-40.'],
                    ['question' => 'Is McCordsville growing rapidly?', 'answer' => 'Yes, McCordsville is currently developing its new McCord Square Town Center, bringing new retail, dining, and upscale residential communities.']
                ],
                'cta_eyebrow' => 'Connect Today',
                'cta_h2' => 'Find Your Ideal Home in Hancock County',
                'cta_desc' => 'Contact Gurvinder Singh today to view available listings or discuss your real estate plans.'
            ],
            [
                'county_name' => 'Boone County',
                'badge_num' => '09 of 09',
                'badge_text' => 'Houses for Sale',
                'badge_emoji' => '🏢',
                'slug' => 'boone',
                'redirect_from' => 'boone/houses-for-sale-in-boone',
                'title' => 'Houses & Commercial Real Estate in Boone County Indiana | Sell With Gurvinder',
                'meta_title' => 'Boone County Indiana Real Estate | Zionsville, Lebanon, Whitestown Homes',
                'meta_description' => 'Explore houses for sale, luxury estates, and commercial real estate in Boone County Indiana including Zionsville, Whitestown, and Lebanon.',
                'meta_keywords' => 'Boone County Real Estate, Zionsville Indiana Homes, Whitestown Real Estate, Lebanon Indiana Homes for Sale',
                'status' => true,
                'hero_tag' => 'Houses & Real Estate · Boone County',
                'hero_title' => 'Houses & Real Estate in Boone County, Indiana',
                'hero_desc' => 'Zionsville elegance, Whitestown growth, and the LEAP Innovation District in Lebanon.',
                'stat1_num' => '75k+', 'stat1_lbl' => 'County Population',
                'stat2_num' => '$4B+', 'stat2_lbl' => 'Eli Lilly LEAP Mega-Campus',
                'stat3_num' => '$390k', 'stat3_lbl' => 'Median Home Price',
                'stat4_num' => 'Top 3', 'stat4_lbl' => 'Highest Household Income in IN',
                'strip_items' => [
                    ['icon' => 'fa-solid fa-flask-vial', 'title' => 'LEAP Innovation District', 'desc' => 'Multi-billion dollar advanced tech & life sciences hub'],
                    ['icon' => 'fa-solid fa-tree-city', 'title' => 'Zionsville Village & Estates', 'desc' => 'Brick main street, top-rated schools & equestrian estates'],
                    ['icon' => 'fa-solid fa-rocket', 'title' => 'Whitestown Growth', 'desc' => 'Indiana’s fastest growing town over the last decade'],
                    ['icon' => 'fa-solid fa-road', 'title' => 'I-65 Northwest Corridor', 'desc' => 'Direct link between Indianapolis, Purdue & Chicago']
                ],
                'about_eyebrow' => 'About Boone County',
                'about_h2' => 'Boone County — Innovation, Luxury & Explosive Growth',
                'about_lead' => 'Situated northwest of Indianapolis along I-65, Boone County represents Indiana’s premier corridor for high-income living and economic expansion.',
                'about_desc' => 'Featuring the storybook charm and luxury estates of Zionsville, the rapid suburban development of Whitestown, and the transformative LEAP Research and Innovation District in Lebanon, Boone County offers unprecedented opportunity for homebuyers, luxury investors, and commercial enterprises.',
                'area_cards' => [
                    ['icon' => 'fa-solid fa-gem', 'title' => 'Zionsville', 'desc' => 'Charming brick-paved Main Street, top #1 state school rankings, and elite luxury custom subdivisions.'],
                    ['icon' => 'fa-solid fa-house-chimney-medical', 'title' => 'Whitestown', 'desc' => 'Booming modern suburb with new master-planned communities, retail centers, and parks.'],
                    ['icon' => 'fa-solid fa-microchip', 'title' => 'Lebanon & LEAP District', 'desc' => 'Historic county seat surrounded by Eli Lilly’s massive multi-billion dollar biotech campus.']
                ],
                'card_focus' => 'Houses, Luxury Estates & Commercial',
                'card_coverage' => 'Boone County, Indiana',
                'card_cities' => 'Zionsville · Whitestown · Lebanon · Thorntown · Advance',
                'agent_license' => 'Licensed Statewide — Indiana',
                'agent_response' => 'Within 2 business hours',
                'services_eyebrow' => 'Boone County Services',
                'services_h2' => 'Comprehensive Real Estate Representation in Boone County',
                'services_lead' => 'Guiding clients through luxury residential, new construction, and commercial land opportunities.',
                'services_list' => [
                    ['icon' => 'fa-solid fa-crown', 'title' => 'Luxury Home Services', 'desc' => 'Discreet representation for executive residences, equestrian estates, and custom builds in Zionsville.'],
                    ['icon' => 'fa-solid fa-house-circle-check', 'title' => 'Residential Buyer Representation', 'desc' => 'Finding the perfect family home in Zionsville Community, Lebanon, or Western Boone schools.'],
                    ['icon' => 'fa-solid fa-building', 'title' => 'Commercial & Land Acquisition', 'desc' => 'Identifying strategic parcels and investment opportunities along the I-65 and LEAP corridor.'],
                    ['icon' => 'fa-solid fa-chart-pie', 'title' => 'Home Equity & CMA Valuation', 'desc' => 'Accurate, data-driven pricing analysis for homeowners looking to capitalize on high market demand.']
                ],
                'why_eyebrow' => 'The Boone Advantage',
                'why_h2' => 'Why Partner with Gurvinder Singh in Boone County',
                'why_lead' => 'Elite marketing, deep regional understanding, and dedicated client advocacy.',
                'why_badges' => ['Boone County Specialist', 'White Stag Realty', 'Luxury & Land Expert', 'Top Negotiator'],
                'why_points' => [
                    ['num' => '01', 'title' => 'LEAP District Market Awareness', 'desc' => 'Understanding how tech and biotech expansion in Lebanon impacts regional property appreciation.'],
                    ['num' => '02', 'title' => 'Zionsville Luxury Expertise', 'desc' => 'Navigating architectural review boards, conservation easements, and premier custom subdivisions.'],
                    ['num' => '03', 'title' => 'Targeted Digital Campaigns', 'desc' => 'Promoting your property to qualified executive and relocating buyers across the country.'],
                    ['num' => '04', 'title' => 'Full-Service Dedication', 'desc' => 'Hands-on guidance and direct communication through every stage of the transaction.']
                ],
                'faqs_list' => [
                    ['question' => 'How are the schools in Boone County?', 'answer' => 'Zionsville Community Schools consistently rank among the top 1-2 school corporations in the entire State of Indiana. Lebanon and Western Boone also provide strong academic programs.'],
                    ['question' => 'What is the LEAP Innovation District in Lebanon?', 'answer' => 'LEAP is a massive state-led advanced manufacturing and tech park anchored by Eli Lilly’s $9B+ pharmaceutical manufacturing investment.'],
                    ['question' => 'How far is Zionsville and Whitestown from Downtown Indianapolis?', 'answer' => 'Zionsville and Whitestown are approximately 20-25 minutes from Downtown Indianapolis via I-65 or Michigan Road (US-421).']
                ],
                'cta_eyebrow' => 'Get in Touch',
                'cta_h2' => 'Discover Boone County Real Estate Opportunities',
                'cta_desc' => 'Contact Gurvinder Singh today for private showings or a comprehensive property consultation.'
            ]
        ];

        CountyPage::truncate();

        foreach ($counties as $cData) {
            CountyPage::updateOrCreate(['county_name' => $cData['county_name']], $cData);
        }

        $this->command->info('All 9 Central Indiana County Landing Pages Seeded Successfully!');
    }
}
