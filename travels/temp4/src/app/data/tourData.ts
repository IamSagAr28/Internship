export interface TourPackage {
  id: string;
  name: string;
  category: 'domestic' | 'international' | 'honeymoon' | 'family' | 'group';
  duration: string;
  price: number;
  image: string;
  location: string;
  inclusions: string[];
  exclusions: string[];
  description: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
  tour: string;
}

export const tourPackages: TourPackage[] = [
  {
    id: '1',
    name: 'Tropical Paradise',
    category: 'international',
    duration: '5 Days / 4 Nights',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1602455891364-31034e19a826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY4NzkyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Bali, Indonesia',
    inclusions: ['Flight', 'Hotel', 'Meals', 'Sightseeing', 'Tour Guide'],
    exclusions: ['Travel Insurance', 'Personal Expenses', 'Adventure Activities'],
    description: 'Experience the tropical paradise of Bali with beautiful beaches, temples, and culture.',
    rating: 4.8
  },
  {
    id: '2',
    name: 'Maldives Luxury Resort',
    category: 'honeymoon',
    duration: '6 Days / 5 Nights',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeXxlbnwxfHx8fDE3Njg3NDk2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Maldives',
    inclusions: ['Flight', 'Luxury Villa', 'All Meals', 'Water Sports', 'Spa'],
    exclusions: ['International Flights', 'Alcohol', 'Shopping'],
    description: 'Romantic honeymoon package with overwater villas and pristine beaches.',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Swiss Alps Adventure',
    category: 'international',
    duration: '7 Days / 6 Nights',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1646764065835-917bed6cc0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2l0emVybGFuZCUyMG1vdW50YWlucyUyMHNub3d8ZW58MXx8fHwxNzY4ODA3NDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Switzerland',
    inclusions: ['Flight', 'Hotel', 'Breakfast', 'Mountain Excursions', 'Swiss Pass'],
    exclusions: ['Lunch & Dinner', 'Ski Equipment', 'Cable Car Rides'],
    description: 'Explore the stunning Swiss Alps with breathtaking mountain views and adventures.',
    rating: 4.7
  },
  {
    id: '4',
    name: 'Paris Romance',
    category: 'honeymoon',
    duration: '5 Days / 4 Nights',
    price: 72000,
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Paris, France',
    inclusions: ['Flight', 'Hotel', 'Breakfast', 'City Tour', 'Seine River Cruise'],
    exclusions: ['Lunch & Dinner', 'Museum Tickets', 'Shopping'],
    description: 'Fall in love again in the city of lights with romantic experiences.',
    rating: 4.8
  },
  {
    id: '5',
    name: 'Dubai Extravaganza',
    category: 'family',
    duration: '5 Days / 4 Nights',
    price: 58000,
    image: 'https://images.unsplash.com/photo-1718789967298-09132d1404bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGNpdHklMjBza3lsaW5lfGVufDF8fHx8MTc2ODcyMzUzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Dubai, UAE',
    inclusions: ['Flight', 'Hotel', 'Breakfast', 'Desert Safari', 'Burj Khalifa'],
    exclusions: ['Lunch & Dinner', 'Shopping', 'Additional Activities'],
    description: 'Experience the luxury and adventure of Dubai with your family.',
    rating: 4.6
  },
  {
    id: '6',
    name: 'Golden Triangle Tour',
    category: 'domestic',
    duration: '6 Days / 5 Nights',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODgwMTg0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Delhi-Agra-Jaipur',
    inclusions: ['Transport', 'Hotel', 'Breakfast', 'Sightseeing', 'Guide'],
    exclusions: ['Lunch & Dinner', 'Monument Entry Fees', 'Personal Expenses'],
    description: 'Explore Indias rich heritage with Delhi, Agra Taj Mahal, and Jaipur.',
    rating: 4.7
  },
  {
    id: '7',
    name: 'Goa Beach Getaway',
    category: 'group',
    duration: '4 Days / 3 Nights',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1602455891364-31034e19a826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY4NzkyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Goa, India',
    inclusions: ['Transport', 'Beach Resort', 'Breakfast', 'Water Sports', 'DJ Party'],
    exclusions: ['Lunch & Dinner', 'Alcohol', 'Shopping'],
    description: 'Perfect beach party destination for groups with sun, sand, and fun.',
    rating: 4.5
  },
  {
    id: '8',
    name: 'Kerala Backwaters',
    category: 'family',
    duration: '5 Days / 4 Nights',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg4MDc0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    location: 'Kerala, India',
    inclusions: ['Transport', 'Houseboat', 'All Meals', 'Ayurvedic Spa', 'Sightseeing'],
    exclusions: ['Flight', 'Shopping', 'Additional Activities'],
    description: 'Relax in Gods Own Country with serene backwaters and lush greenery.',
    rating: 4.8
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh & Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    comment: 'Our Maldives honeymoon was absolutely magical! World Nest Holidays arranged everything perfectly. The resort was stunning and the service was exceptional.',
    image: 'https://images.unsplash.com/photo-1767328826183-f66fa75398bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3RzJTIwY291cGxlfGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tour: 'Maldives Luxury Resort'
  },
  {
    id: '2',
    name: 'Amit Patel Family',
    location: 'Delhi, India',
    rating: 5,
    comment: 'Dubai trip with World Nest was fantastic! Kids loved the desert safari and we all enjoyed the Burj Khalifa. Great organization and friendly staff.',
    image: 'https://images.unsplash.com/photo-1552249352-02a0817a2d95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tour: 'Dubai Extravaganza'
  },
  {
    id: '3',
    name: 'Sneha & Vikram',
    location: 'Bangalore, India',
    rating: 5,
    comment: 'Switzerland was a dream come true! The mountains, the chocolate, the scenic trains - everything was perfect. Thank you World Nest Holidays!',
    image: 'https://images.unsplash.com/photo-1767328826183-f66fa75398bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3RzJTIwY291cGxlfGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tour: 'Swiss Alps Adventure'
  },
  {
    id: '4',
    name: 'Kumar Family',
    location: 'Chennai, India',
    rating: 5,
    comment: 'Kerala backwaters experience was so peaceful and rejuvenating. The houseboat was beautiful and food was delicious. Highly recommend!',
    image: 'https://images.unsplash.com/photo-1552249352-02a0817a2d95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tour: 'Kerala Backwaters'
  }
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1602455891364-31034e19a826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY4NzkyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeXxlbnwxfHx8fDE3Njg3NDk2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1646764065835-917bed6cc0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2l0emVybGFuZCUyMG1vdW50YWlucyUyMHNub3d8ZW58MXx8fHwxNzY4ODA3NDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1718789967298-09132d1404bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGNpdHklMjBza3lsaW5lfGVufDF8fHx8MTc2ODcyMzUzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1745311069169-28192965b671?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwdGVtcGxlJTIwY3VsdHVyZXxlbnwxfHx8fDE3Njg4MDc0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODgwMTg0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg4MDc0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
];

export const companyMilestones = [
  { year: '2015', title: 'Company Founded', description: 'Started with a vision to make travel accessible' },
  { year: '2017', title: '10,000+ Happy Travelers', description: 'Reached our first major milestone' },
  { year: '2019', title: 'International Expansion', description: 'Launched international tour packages' },
  { year: '2021', title: 'Award Winner', description: 'Best Travel Agency of the Year' },
  { year: '2024', title: '50,000+ Satisfied Customers', description: 'Continuing to spread joy through travel' }
];
