import { useState } from 'react';
import { MapPin, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback.tsx';

const tourPackages = [
  // Domestic Tours
  {
    id: 1,
    title: 'Goa Beach Paradise',
    location: 'Goa, India',
    duration: '4 Days / 3 Nights',
    price: '₹12,999',
    category: 'domestic',
    image: 'https://images.unsplash.com/photo-1721908919568-4003760b6c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'Sightseeing', 'Transfers'],
    exclusions: ['Airfare', 'Lunch & Dinner', 'Personal Expenses'],
  },
  {
    id: 2,
    title: 'Shimla Manali Adventure',
    location: 'Himachal Pradesh',
    duration: '5 Days / 4 Nights',
    price: '₹15,999',
    category: 'domestic',
    image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg3ODU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'All Meals', 'Sightseeing', 'Transfers'],
    exclusions: ['Airfare', 'Adventure Activities', 'Personal Expenses'],
  },
  {
    id: 3,
    title: 'Kerala Backwaters',
    location: 'Kerala, India',
    duration: '6 Days / 5 Nights',
    price: '₹18,999',
    category: 'domestic',
    image: 'https://images.unsplash.com/photo-1721908919568-4003760b6c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Houseboat Stay', 'All Meals', 'Sightseeing', 'Transfers'],
    exclusions: ['Airfare', 'Shopping', 'Personal Expenses'],
  },
  {
    id: 4,
    title: 'Rajasthan Heritage Tour',
    location: 'Rajasthan, India',
    duration: '7 Days / 6 Nights',
    price: '₹24,999',
    category: 'domestic',
    image: 'https://images.unsplash.com/photo-1605602292018-137d27dca370?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRhaiUyMG1haGFsfGVufDF8fHx8MTc2ODgwNTU4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'Sightseeing', 'Guide'],
    exclusions: ['Airfare', 'Lunch & Dinner', 'Monument Fees'],
  },
  // International Tours
  {
    id: 5,
    title: 'Paris Romance',
    location: 'Paris, France',
    duration: '7 Days / 6 Nights',
    price: '₹89,999',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'City Tours', 'Visa Assistance'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Travel Insurance'],
  },
  {
    id: 6,
    title: 'Dubai Shopping Extravaganza',
    location: 'Dubai, UAE',
    duration: '5 Days / 4 Nights',
    price: '₹45,999',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg3ODU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'Desert Safari', 'City Tour'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Shopping'],
  },
  // Honeymoon Packages
  {
    id: 7,
    title: 'Maldives Honeymoon',
    location: 'Maldives',
    duration: '5 Days / 4 Nights',
    price: '₹75,999',
    category: 'honeymoon',
    image: 'https://images.unsplash.com/photo-1768467928774-0c369d85659c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob25leW1vb24lMjByb21hbnRpY3xlbnwxfHx8fDE3Njg4MDU1ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Beach Resort Stay', 'All Meals', 'Water Activities', 'Candle Light Dinner'],
    exclusions: ['Flights', 'Spa Services', 'Travel Insurance'],
  },
  {
    id: 8,
    title: 'Swiss Alps Honeymoon',
    location: 'Switzerland',
    duration: '8 Days / 7 Nights',
    price: '₹1,25,999',
    category: 'honeymoon',
    image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg3ODU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'Train Passes', 'Cable Car Rides'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Shopping'],
  },
  // Family Packages
  {
    id: 9,
    title: 'Singapore Family Fun',
    location: 'Singapore',
    duration: '5 Days / 4 Nights',
    price: '₹55,999',
    category: 'family',
    image: 'https://images.unsplash.com/photo-1628676306092-1238ef1dc851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGhhcHB5fGVufDF8fHx8MTc2ODc0ODc4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Universal Studios Tickets', 'City Tour', 'Breakfast'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Shopping'],
  },
  {
    id: 10,
    title: 'Andaman Family Paradise',
    location: 'Andaman Islands',
    duration: '6 Days / 5 Nights',
    price: '₹35,999',
    category: 'family',
    image: 'https://images.unsplash.com/photo-1721908919568-4003760b6c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'All Meals', 'Water Sports', 'Island Hopping'],
    exclusions: ['Flights', 'Scuba Diving', 'Personal Expenses'],
  },
  // Group Tours
  {
    id: 11,
    title: 'Europe Group Tour',
    location: 'Europe (Multi-City)',
    duration: '12 Days / 11 Nights',
    price: '₹1,45,999',
    category: 'group',
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'Inter-city Transfers', 'Tour Manager'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Entry Fees'],
  },
  {
    id: 12,
    title: 'Golden Triangle Group Tour',
    location: 'Delhi-Agra-Jaipur',
    duration: '6 Days / 5 Nights',
    price: '₹19,999',
    category: 'group',
    image: 'https://images.unsplash.com/photo-1605602292018-137d27dca370?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRhaiUyMG1haGFsfGVufDF8fHx8MTc2ODgwNTU4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    inclusions: ['Hotel Accommodation', 'Breakfast', 'All Transfers', 'Monument Tickets'],
    exclusions: ['Trains', 'Lunch & Dinner', 'Shopping'],
  },
];

const categories = [
  { id: 'all', label: 'All Packages', count: tourPackages.length },
  { id: 'domestic', label: 'Domestic Tours', count: tourPackages.filter(p => p.category === 'domestic').length },
  { id: 'international', label: 'International Tours', count: tourPackages.filter(p => p.category === 'international').length },
  { id: 'honeymoon', label: 'Honeymoon Packages', count: tourPackages.filter(p => p.category === 'honeymoon').length },
  { id: 'family', label: 'Family Packages', count: tourPackages.filter(p => p.category === 'family').length },
  { id: 'group', label: 'Group Tours', count: tourPackages.filter(p => p.category === 'group').length },
];

export function PackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPackages =
    selectedCategory === 'all'
      ? tourPackages
      : tourPackages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Tour Packages</h1>
          <p className="text-xl">Explore Our Amazing Destinations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="relative h-56">
                <ImageWithFallback
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold capitalize">
                  {pkg.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{pkg.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                    <span>{pkg.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-2 text-blue-600" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Inclusions:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {pkg.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Exclusions:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {pkg.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-red-500 mr-2">✗</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Starting from</p>
                      <p className="text-3xl font-bold text-blue-600">{pkg.price}</p>
                      <p className="text-xs text-gray-500">per person</p>
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    state={{ packageName: pkg.title }}
                    className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
