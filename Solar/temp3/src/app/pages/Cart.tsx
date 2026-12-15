import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-16 h-16 text-gray-600" />
          </div>
          <h2 className="text-3xl font-bold">Your Cart is Empty</h2>
          <p className="text-gray-600 text-lg">
            Start shopping to add products to your cart
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            Browse Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  const gst = totalPrice * 0.18; // 18% GST
  const total = totalPrice + gst;

  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Section - Refined with Solar Flair */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Solar Flares */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1634412115855-46264464c6b0?w=1600&q=80"
            alt="Cart background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950/20 via-gray-950/40 to-gray-950" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
            >
              <ShoppingBag className="w-4 h-4 text-solar-yellow" />
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">{cart.length} Items Selected</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
              Your <span>Selection</span>
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-md shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-6">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-32 h-32 object-cover rounded-lg"
                  />

                  <div className="flex-1 space-y-4">
                    <div>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="text-xl font-bold hover:text-orange-500 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-gray-600 mt-1">
                        {item.product.wattage}W • {item.product.efficiency}% Efficiency
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity Control */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-semibold w-12 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <div className="text-2xl font-bold text-orange-500">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:text-red-600 flex items-center gap-2 mt-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-lg p-6 sticky top-24 space-y-6">
              <h2 className="text-2xl font-bold">Order Summary</h2>

              <div className="space-y-3 py-4 border-t border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span className="font-semibold">₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-orange-500">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/shop"
                className="block text-center text-orange-500 hover:text-orange-600 font-semibold"
              >
                Continue Shopping
              </Link>

              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded p-4">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> Prices include installation and basic accessories.
                  Additional charges may apply based on your location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
