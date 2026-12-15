import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import { useCart } from '../../contexts/CartContext';
import { ArrowLeft, Check, ShoppingCart, MessageSquare, Zap, Target, Shield, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <Link
            to="/shop"
            className="text-orange-500 hover:text-orange-600 font-semibold"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Added to cart!', {
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Header - Refined with Solar Flair */}
      <div className="relative min-h-[50vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Solar Flares */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-gray-950/40 to-gray-950" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-32 lg:pt-48 pb-20">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-16 font-bold uppercase tracking-widest text-[10px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>

          <div className="text-center md:text-left max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
            >
              <Zap className="w-4 h-4 text-solar-yellow" />
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">{product.brand} Industrial Series</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
              {product.name.split(' ').slice(0, -1).join(' ')} <span>{product.name.split(' ').slice(-1)}</span>
            </h1>

            <div className="flex flex-wrap items-center gap-6">
              {product.wattage && (
                <>
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-solar-orange" />
                    <span className="text-xl text-gray-400 font-medium">{product.wattage}W Output</span>
                  </div>
                  <div className="w-px h-6 bg-white/10 hidden md:block" />
                </>
              )}
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-solar-yellow" />
                <span className="text-xl text-gray-400 font-medium">{product.warranty} Year Protection</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Product Image - Refined for Premium Look */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-32 space-y-8"
            >
              <div className="relative rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 p-2 shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-solar-yellow/5 to-solar-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover rounded-[2.5rem] group-hover:scale-105 transition-transform duration-[2000ms]"
                />
                <div className="absolute top-10 right-10">
                  <div className="px-6 py-2 bg-gray-950/80 backdrop-blur-xl text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-white/10">
                    {product.type} Topology
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Product Info */}
            <div className="space-y-12 pt-8">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex gap-3"
                >
                  <div className="px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest">{product.category}</div>
                  <div className="px-4 py-1.5 bg-solar-orange/10 border border-solar-orange/20 rounded-full text-[10px] font-black text-solar-orange uppercase tracking-widest">{product.brand}</div>
                </motion.div>

                <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 text-gray-950 tracking-tighter leading-tight">{product.name}</h2>
                <p className="text-xl text-gray-500 font-medium leading-relaxed">{product.description}</p>
              </div>

              <div className="flex items-baseline gap-4 py-6 border-y border-gray-100">
                <span className="text-5xl font-black text-gray-900 tracking-tighter">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">+ GST (Excl. Commission & Transport)</span>
              </div>

              {/* Quick Specs */}
              {(product.wattage || product.efficiency || product.warranty) && (
                <div className="grid grid-cols-3 gap-6">
                  {product.wattage && (
                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 text-center">
                      <div className="text-3xl font-black text-solar-orange tracking-tighter mb-1">{product.wattage}W</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Power</div>
                    </div>
                  )}
                  {product.efficiency && (
                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 text-center">
                      <div className="text-3xl font-black text-solar-orange tracking-tighter mb-1">{product.efficiency}%</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Efficiency</div>
                    </div>
                  )}
                  {product.warranty && (
                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 text-center">
                      <div className="text-3xl font-black text-solar-orange tracking-tighter mb-1">{product.warranty}Y</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Warranty</div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  className="group relative flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-gray-950 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs overflow-hidden transition-all duration-500 hover:shadow-2xl active:scale-[0.98]"
                >
                  <div className="absolute inset-0 bg-solar-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10 flex items-center gap-3 group-hover:text-gray-950 transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </span>
                </button>
                <Link
                  to="/contact"
                  className="flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-white text-gray-900 border border-gray-200 hover:border-solar-orange rounded-[2rem] font-black uppercase tracking-widest text-xs transition-all hover:bg-gray-50 active:scale-[0.98]"
                >
                  <MessageSquare className="w-5 h-5 text-solar-orange" />
                  Request Quote
                </Link>
              </div>

              {/* Benefits */}
              <div className="pt-8">
                <h3 className="text-2xl font-extrabold mb-8 tracking-tighter text-gray-900">Key Advantages</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                  {product.benefits.map((benefit: string, index: number) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-solar-yellow/20 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-solar-orange font-bold" />
                      </div>
                      <span className="text-gray-600 font-bold">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="mt-24 pt-24 border-t border-gray-100">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-extrabold mb-12 tracking-tighter text-center text-gray-900">Technical Specifications</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(product.specifications || {}).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center p-6 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
                        <span className="font-extrabold text-gray-800 tracking-tight">{key}</span>
                        <span className="text-gray-500 font-bold group-hover:text-solar-orange transition-colors">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
