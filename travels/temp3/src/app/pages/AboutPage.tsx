import { Users, Target, Eye, Award } from 'lucide-react';

export function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">About World Nest Holidays</h1>
          <p className="text-xl">Your Trusted Travel Partner Since 2010</p>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-700 mb-4">
                World Nest Holidays is a premier tour and travel company dedicated to creating
                unforgettable travel experiences for our clients. With over a decade of expertise in
                the travel industry, we have helped thousands of travelers explore the world's most
                beautiful destinations.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                We specialize in both domestic and international tour packages, offering customized
                itineraries that cater to every traveler's needs - whether you're looking for a
                romantic honeymoon, a family vacation, or an adventurous group tour.
              </p>
              <p className="text-lg text-gray-700">
                Our commitment to excellence, attention to detail, and customer-first approach have
                made us one of the most trusted names in the travel industry.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">10+</p>
                <p className="text-gray-700">Years Experience</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">50K+</p>
                <p className="text-gray-700">Happy Customers</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">200+</p>
                <p className="text-gray-700">Destinations</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">100%</p>
                <p className="text-gray-700">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To provide exceptional travel experiences that exceed our customers' expectations by
                offering personalized service, competitive prices, and unforgettable journeys. We
                strive to make every trip a cherished memory that lasts a lifetime.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To become the most trusted and preferred travel partner globally, known for our
                innovation, reliability, and commitment to creating meaningful travel experiences that
                connect people with cultures, nature, and adventure around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Our Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Professional Team</h3>
              <p className="text-gray-600">
                Our team of experienced travel consultants and tour managers ensure smooth and
                hassle-free travel experiences.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Award Winning</h3>
              <p className="text-gray-600">
                Recognized for excellence in service quality and customer satisfaction by leading
                industry bodies.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customized Solutions</h3>
              <p className="text-gray-600">
                Tailored itineraries designed to match your preferences, budget, and travel style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Satisfaction */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Customer Satisfaction is Our Priority</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            We believe that every traveler deserves the best. That's why we go above and beyond to
            ensure your journey is comfortable, safe, and memorable. From the moment you book with us
            until you return home, we're with you every step of the way.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <p className="text-5xl font-bold mb-2">99%</p>
              <p className="text-lg">Customer Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">4.9/5</p>
              <p className="text-lg">Average Customer Rating</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">95%</p>
              <p className="text-lg">Repeat Customers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
