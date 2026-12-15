import { ArrowRight, Leaf, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-32">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80"
          alt="Agricultural fields"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-emerald-900/85 to-green-900/70" />

        {/* Additional pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.15),transparent_50%)]" />
      </div>

      {/* Floating Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="max-w-3xl">
            {/* Badge with shimmer effect */}
            <div className="inline-flex items-center gap-2 mb-8 px-5 py-3 glass backdrop-blur-md rounded-full border border-emerald-300/30 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <Leaf className="w-5 h-5 text-emerald-400 animate-pulse" />
              <span className="text-white font-semibold">100% Organic | Chemical-Free | Certified</span>
            </div>

            <h1 className="text-6xl md:text-8xl mb-8 tracking-tight font-bold leading-[1.05]">
              <span className="block text-white mb-3" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
                Pure & Natural
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400" style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}>
                Organic Foods
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed" style={{ animation: 'fadeInUp 0.8s ease-out 0.4s backwards' }}>
              From farm to table, experience the goodness of 100% organic rice, millets, flours, pulses, and cold-pressed oils.
              <span className="block mt-2 text-emerald-300">A story in every grain.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-6" style={{ animation: 'fadeInUp 0.8s ease-out 0.6s backwards' }}>
              <Link to="/shop" className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-3 font-semibold text-lg hover:scale-105">
                <ShoppingBag className="w-6 h-6" />
                <span>Shop Now</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>

              <Link to="/about" className="group px-8 py-4 glass backdrop-blur-md border-2 border-white/30 text-white rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 font-semibold text-lg hover:scale-105">
                <span>Why Organic?</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 mt-16" style={{ animation: 'fadeInUp 0.8s ease-out 0.8s backwards' }}>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">100%</div>
                <div className="text-sm text-gray-300">Organic</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">50K+</div>
                <div className="text-sm text-gray-300">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">Free</div>
                <div className="text-sm text-gray-300">Delivery</div>
              </div>
            </div>
          </div>

          {/* Right Column - Product Grid */}
          <div className="relative hidden lg:block" style={{ animation: 'fadeInUp 0.8s ease-out 0.8s backwards' }}>
            <div className="grid grid-cols-2 gap-6">
              {/* Top Left - Rice */}
              <div className="relative h-56 rounded-3xl overflow-hidden group shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"
                  alt="Organic rice"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="font-bold text-xl mb-1">Premium Rice</div>
                  <div className="text-emerald-200 text-sm">Rajamudi, Navara & More</div>
                </div>
              </div>

              {/* Top Right - Millets */}
              <div className="relative h-56 rounded-3xl overflow-hidden group mt-6 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=600&q=80"
                  alt="Organic millets"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/90 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="font-bold text-xl mb-1">Super Millets</div>
                  <div className="text-amber-200 text-sm">Ragi, Foxtail, Barnyard</div>
                </div>
              </div>

              {/* Bottom Left - Oils */}
              <div className="relative h-56 rounded-3xl overflow-hidden group shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80"
                  alt="Cold pressed oils"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/90 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="font-bold text-xl mb-1">Cold-Pressed Oils</div>
                  <div className="text-yellow-200 text-sm">Coconut, Groundnut, Sesame</div>
                </div>
              </div>

              {/* Bottom Right - Pulses */}
              <div className="relative h-56 rounded-3xl overflow-hidden group mt-6 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80"
                  alt="Organic pulses"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/90 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="font-bold text-xl mb-1">Dal & Pulses</div>
                  <div className="text-orange-200 text-sm">Toor, Moong, Chana</div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
