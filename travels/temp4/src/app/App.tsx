import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { PackageCard } from '@/app/components/PackageCard';
import { Testimonials } from '@/app/components/Testimonials';
import { BookingForm } from '@/app/components/BookingForm';
import { Gallery } from '@/app/components/Gallery';
import { Footer } from '@/app/components/Footer';
import { Timeline } from '@/app/components/Timeline';
import { PriceFilter } from '@/app/components/PriceFilter';
import { WhyChooseUs } from '@/app/components/WhyChooseUs';
import { tourPackages, TourPackage } from '@/app/data/tourData';
import { MapPin, Mail, Phone, Globe, Target, Eye, Users } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | undefined>();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showLogo, setShowLogo] = useState(true);

  // Logo animation on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogo(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleBookNow = (pkg?: TourPackage) => {
    setSelectedPackage(pkg);
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredPackages = tourPackages.filter(pkg => {
    const priceMatch = pkg.price >= priceRange[0] && pkg.price <= priceRange[1];
    const categoryMatch = categoryFilter === 'all' || pkg.category === categoryFilter;
    return priceMatch && categoryMatch;
  });

  const categories = [
    { id: 'all', label: 'All Packages' },
    { id: 'domestic', label: 'Domestic' },
    { id: 'international', label: 'International' },
    { id: 'honeymoon', label: 'Honeymoon' },
    { id: 'family', label: 'Family' },
    { id: 'group', label: 'Group' }
  ];

  // Logo Curtain Animation
  if (showLogo) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white text-6xl mb-4"
          >
            ✈️
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">World Nest Holidays</h1>
          <motion.div
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 1.5 }}
            className="h-1 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* HOME PAGE */}
          {currentPage === 'home' && (
            <div className="pt-20">
              <Hero onBookNow={() => handleBookNow()} />

              {/* Company Introduction */}
              <section className="py-20 bg-gradient-to-br from-white to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                    >
                      <h2 className="text-5xl font-bold text-gray-900 mb-6">
                        Welcome to World Nest Holidays
                      </h2>
                      <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                        We are your trusted travel partner, specializing in creating unforgettable journeys
                        across India and around the world. With years of experience and a passion for travel,
                        we craft personalized tour packages that cater to your dreams and budget.
                      </p>
                      <p className="text-lg text-gray-600 mb-8">
                        From exotic international destinations to hidden gems in India, our expert team ensures
                        every trip is seamless, safe, and spectacular.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentPage('about')}
                        className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Learn More About Us
                      </motion.button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1552249352-02a0817a2d95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Travel Experience"
                        className="rounded-2xl shadow-2xl"
                      />
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Popular Packages */}
              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                  >
                    <h2 className="text-5xl font-bold text-gray-900 mb-4">
                      Popular Tour Packages
                    </h2>
                    <p className="text-xl text-gray-600">
                      Handpicked destinations for your next adventure
                    </p>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tourPackages.slice(0, 6).map((pkg, index) => (
                      <PackageCard
                        key={pkg.id}
                        package={pkg}
                        onBookNow={handleBookNow}
                        index={index}
                      />
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentPage('packages')}
                      className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      View All Packages
                    </motion.button>
                  </motion.div>
                </div>
              </section>

              <WhyChooseUs />
              <Testimonials />

              {/* Contact Details */}
              <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                  >
                    <h2 className="text-5xl font-bold text-gray-900 mb-4">
                      Get in Touch
                    </h2>
                    <p className="text-xl text-gray-600">
                      We're here to help plan your perfect journey
                    </p>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { icon: Phone, title: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210' },
                      { icon: Mail, title: 'Email Us', value: 'info@worldnestholidays.com', href: 'mailto:info@worldnestholidays.com' },
                      { icon: MapPin, title: 'Visit Us', value: '123 Travel St, Mumbai', href: '#' }
                    ].map((contact, index) => (
                      <motion.a
                        key={index}
                        href={contact.href}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10, scale: 1.05 }}
                        className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-2xl transition-shadow"
                      >
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <contact.icon className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{contact.title}</h3>
                        <p className="text-gray-600">{contact.value}</p>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ABOUT PAGE */}
          {currentPage === 'about' && (
            <div className="pt-20">
              {/* Hero Section */}
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-bold mb-6"
                  >
                    About World Nest Holidays
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl"
                  >
                    Your Trusted Travel Partner Since 2015
                  </motion.p>
                </div>
              </section>

              {/* Company Overview */}
              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1767328826183-f66fa75398bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3RzJTIwY291cGxlfGVufDF8fHx8MTc2ODgwNzQ4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="About Us"
                        className="rounded-2xl shadow-2xl"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                    >
                      <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                      <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        World Nest Holidays was founded in 2015 with a simple mission: to make travel
                        accessible, affordable, and unforgettable for everyone. What started as a small
                        team of travel enthusiasts has grown into one of India's most trusted travel agencies.
                      </p>
                      <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        With over 50,000 satisfied customers and counting, we've helped thousands of
                        families, couples, and groups explore the world's most beautiful destinations.
                      </p>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        Our expertise spans both domestic and international tours, from the serene
                        backwaters of Kerala to the romantic streets of Paris, from the majestic Himalayas
                        to the pristine beaches of Maldives.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Mission & Vision */}
              <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.03 }}
                      className="bg-white rounded-2xl p-8 shadow-xl"
                    >
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                        <Target className="w-8 h-8 text-blue-600" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        To provide exceptional travel experiences that create lasting memories,
                        while maintaining the highest standards of safety, comfort, and customer satisfaction.
                        We strive to make every journey as smooth and enjoyable as possible.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      whileHover={{ scale: 1.03 }}
                      className="bg-white rounded-2xl p-8 shadow-xl"
                    >
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                        <Eye className="w-8 h-8 text-blue-600" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        To become India's most loved and trusted travel brand, known for personalized
                        service, innovative tour packages, and commitment to responsible tourism.
                        We envision a world where everyone can explore and appreciate diverse cultures.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </section>

              <Timeline />

              {/* Experience & Expertise */}
              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                  >
                    <h2 className="text-5xl font-bold text-gray-900 mb-4">
                      Our Expertise
                    </h2>
                    <p className="text-xl text-gray-600">
                      Numbers that speak for themselves
                    </p>
                  </motion.div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                      { value: '50,000+', label: 'Happy Travelers' },
                      { value: '50+', label: 'Destinations' },
                      { value: '9+', label: 'Years Experience' },
                      { value: '4.8/5', label: 'Customer Rating' }
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: 'spring' }}
                        className="text-center"
                      >
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                          className="text-5xl font-bold text-blue-600 mb-2"
                        >
                          {stat.value}
                        </motion.div>
                        <p className="text-gray-600">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Customer Satisfaction */}
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-8"
                  >
                    <Users className="w-20 h-20 mx-auto mb-6" />
                  </motion.div>
                  <h2 className="text-4xl font-bold mb-6">Customer Satisfaction is Our Priority</h2>
                  <p className="text-xl max-w-3xl mx-auto leading-relaxed">
                    Every journey we curate is designed with your happiness in mind. From the moment
                    you contact us to the day you return home, our dedicated team ensures a seamless
                    and memorable experience. Your smile is our success!
                  </p>
                </div>
              </section>
            </div>
          )}

          {/* PACKAGES PAGE */}
          {currentPage === 'packages' && (
            <div className="pt-20">
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-bold mb-6"
                  >
                    Tour Packages
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl"
                  >
                    Explore our handpicked destinations
                  </motion.p>
                </div>
              </section>

              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                      {/* Category Filter */}
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white rounded-xl shadow-lg p-6"
                      >
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Globe className="w-5 h-5 text-blue-600" />
                          Categories
                        </h3>
                        <div className="space-y-2">
                          {categories.map((category) => (
                            <motion.button
                              key={category.id}
                              whileHover={{ x: 5 }}
                              onClick={() => setCategoryFilter(category.id)}
                              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${categoryFilter === category.id
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                              {category.label}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>

                      {/* Price Filter */}
                      <PriceFilter
                        min={0}
                        max={100000}
                        onFilterChange={setPriceRange}
                      />
                    </div>

                    {/* Packages Grid */}
                    <div className="lg:col-span-3">
                      <div className="mb-6">
                        <p className="text-gray-600">
                          Showing {filteredPackages.length} of {tourPackages.length} packages
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredPackages.map((pkg, index) => (
                          <PackageCard
                            key={pkg.id}
                            package={pkg}
                            onBookNow={handleBookNow}
                            index={index}
                          />
                        ))}
                      </div>

                      {filteredPackages.length === 0 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-20"
                        >
                          <p className="text-2xl text-gray-600 mb-4">No packages found</p>
                          <p className="text-gray-500">Try adjusting your filters</p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* GALLERY PAGE */}
          {currentPage === 'gallery' && (
            <div className="pt-20">
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-bold mb-6"
                  >
                    Travel Gallery
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl"
                  >
                    Moments captured around the globe
                  </motion.p>
                </div>
              </section>

              <Gallery />
            </div>
          )}

          {/* BOOKING PAGE */}
          {currentPage === 'booking' && (
            <div className="pt-20">
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-bold mb-6"
                  >
                    Book Your Dream Tour
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl"
                  >
                    Just a few steps away from your next adventure
                  </motion.p>
                </div>
              </section>

              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <BookingForm selectedPackage={selectedPackage} />
                </div>
              </section>
            </div>
          )}

          {/* CONTACT PAGE */}
          {currentPage === 'contact' && (
            <div className="pt-20">
              <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-400 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-bold mb-6"
                  >
                    Contact Us
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl"
                  >
                    We're here to help plan your perfect journey
                  </motion.p>
                </div>
              </section>

              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-8"
                    >
                      <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">Get In Touch</h2>
                        <p className="text-lg text-gray-600 mb-8">
                          Have questions about our tour packages? Want to customize your trip?
                          Our team is ready to assist you!
                        </p>
                      </div>

                      <div className="space-y-6">
                        <motion.div
                          whileHover={{ x: 10 }}
                          className="flex items-start gap-4"
                        >
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 mb-1">Office Address</h3>
                            <p className="text-gray-600">
                              123 Travel Street, Tourism Plaza,<br />
                              Mumbai, Maharashtra 400001, India
                            </p>
                          </div>
                        </motion.div>

                        <motion.div
                          whileHover={{ x: 10 }}
                          className="flex items-start gap-4"
                        >
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 mb-1">Phone Number</h3>
                            <a href="tel:+919876543210" className="text-gray-600 hover:text-blue-600">
                              +91 98765 43210
                            </a>
                          </div>
                        </motion.div>

                        <motion.div
                          whileHover={{ x: 10 }}
                          className="flex items-start gap-4"
                        >
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Mail className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 mb-1">Email Address</h3>
                            <a href="mailto:info@worldnestholidays.com" className="text-gray-600 hover:text-blue-600">
                              info@worldnestholidays.com
                            </a>
                          </div>
                        </motion.div>
                      </div>

                      {/* Google Map Placeholder */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl overflow-hidden shadow-xl h-64 bg-gray-200"
                      >
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.14571719648!2d72.71637456249998!3d19.08219839999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1642419439180!5m2!1sen!2sin"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          title="Office Location"
                        />
                      </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-xl"
                    >
                      <h3 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent! We will contact you soon.'); }}>
                        <div>
                          <label className="block text-gray-700 mb-2">Your Name *</label>
                          <input
                            type="text"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Enter your name"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Email Address *</label>
                          <input
                            type="email"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="your.email@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="+91 98765 43210"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 mb-2">Message *</label>
                          <textarea
                            required
                            rows={5}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                            placeholder="Tell us about your travel plans..."
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-full px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Send Message
                        </motion.button>
                      </form>
                    </motion.div>
                  </div>
                </div>
              </section>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
