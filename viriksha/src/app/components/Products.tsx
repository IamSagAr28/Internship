import { ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router';
import { getBestSellers } from '../../data/products';

export function Products() {
  const bestSellers = getBestSellers().slice(0, 8);

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span>Best Sellers</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 tracking-tight font-bold">
            Our <span className="gradient-text">Best Selling</span> Products
          </h2>
          <p className="text-xl text-gray-600">
            Hand-picked premium organic products loved by thousands of customers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{ animation: `fadeInUp 0.6s ease-out ${(index % 4) * 0.1}s backwards` }}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-emerald-50 to-green-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Best Seller
                  </span>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-emerald-700 font-bold">₹{product.price}</span>
                  <span className="text-gray-500 text-sm">/{product.weight}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-emerald-700 transition-colors duration-300 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.features.slice(0, 2).map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <button className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-2 font-semibold group/btn">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/shop"
            className="group px-10 py-5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg inline-flex items-center gap-3 hover:scale-105"
          >
            <span>Browse All Products</span>
            <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

