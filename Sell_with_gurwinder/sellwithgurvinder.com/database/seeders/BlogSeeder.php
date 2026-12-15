<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\blog;

class BlogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $posts = [
            [
                'blogtitle' => 'Top 5 Tips for Homebuyers in Greenwood & Central Indiana',
                'blogdiscription' => '<p>Buying a home in Central Indiana is an exciting journey. Whether you are searching for your first single-family house in Greenwood or looking to invest in Marion or Johnson County real estate, these 5 key strategies will set you up for success:</p>
                <h4>1. Get Pre-Approved for a Mortgage</h4>
                <p>Before touring homes, understand your budget by obtaining a solid pre-approval letter from a trusted local lender.</p>
                <h4>2. Define Your Neighborhood & County Priorities</h4>
                <p>Consider school districts, commute times to downtown Indianapolis, and neighborhood amenities across Johnson, Marion, and Hamilton counties.</p>
                <h4>3. Understand Indiana Market Trends</h4>
                <p>Working with a licensed, experienced local realtor like Gurvinder Singh ensures you get accurate market insights and competitive pricing data.</p>
                <h4>4. Conduct Thorough Home Inspections</h4>
                <p>Never skip home inspections. A professional inspection gives you peace of mind regarding structural, electrical, and HVAC components.</p>
                <h4>5. Make a Competitive & Strategic Offer</h4>
                <p>In desirable Central Indiana neighborhoods, well-structured offers backed by strong negotiation win property deals.</p>',
                'coverimage' => 'swg3.jpg',
                'metatitle' => 'Top 5 Tips for Homebuyers in Greenwood & Central Indiana',
                'metadiscription' => 'Learn essential tips for buying a home in Greenwood and Central Indiana with expert insights from Gurvinder Singh.',
                'url' => 'top-5-tips-homebuyers-greenwood-indiana',
                'blogstatus' => '1'
            ],
            [
                'blogtitle' => 'How to Maximize Your Home Value Before Selling in Indiana',
                'blogdiscription' => '<p>Planning to sell your home in Indiana? Preparing your property correctly can maximize your selling price and speed up closing times.</p>
                <h4>Key Staging & Improvement Tips:</h4>
                <ul>
                    <li><strong>Enhance Curb Appeal:</strong> Fresh landscaping, painted front doors, and clean entryways create immediate buyer attraction.</li>
                    <li><strong>Declutter & Depersonalize:</strong> Open up room spaces so potential buyers can visualize themselves living in your home.</li>
                    <li><strong>Professional Real Estate Photography:</strong> High-resolution photos and video tours significantly increase online listing views.</li>
                    <li><strong>Price It Right:</strong> Comparative Market Analysis (CMA) helps align your home listing price with actual neighborhood market value.</li>
                </ul>',
                'coverimage' => 'image_2.jpg',
                'metatitle' => 'How to Maximize Your Home Value Before Selling in Indiana',
                'metadiscription' => 'Discover expert home selling strategies in Indiana to maximize property value and close deals quickly.',
                'url' => 'maximize-home-value-selling-indiana',
                'blogstatus' => '1'
            ],
            [
                'blogtitle' => 'Real Estate Investment Guide: Why Central Indiana is Growing Fast',
                'blogdiscription' => '<p>Central Indiana continues to attract real estate investors due to strong economic growth, steady population migration, and affordable property entry points.</p>
                <p>Key counties like <strong>Johnson, Hamilton, Marion, Howard, Hendricks, and Hancock</strong> offer diverse opportunities ranging from residential single-family rentals to commercial properties and land parcels.</p>
                <p>Partnering with a licensed real estate professional helps identify high-yield investment properties and long-term rental income opportunities.</p>',
                'coverimage' => 'swg1.jpg',
                'metatitle' => 'Real Estate Investment Guide Central Indiana',
                'metadiscription' => 'Explore why Central Indiana real estate is a top choice for residential and commercial property investors.',
                'url' => 'real-estate-investment-guide-central-indiana',
                'blogstatus' => '1'
            ]
        ];

        foreach ($posts as $post) {
            blog::updateOrCreate(
                ['blogtitle' => $post['blogtitle']],
                $post
            );
        }
    }
}
