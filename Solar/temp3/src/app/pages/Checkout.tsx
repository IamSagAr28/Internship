import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useForm } from 'react-hook-form';
import { CheckCircle2, CreditCard, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  installationAddress: string;
  paymentMethod: 'cod' | 'online' | 'emi';
}

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>();

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  const gst = totalPrice * 0.18;
  const total = totalPrice + gst;

  const onSubmit = (data: CheckoutForm) => {
    console.log('Order details:', data);
    setOrderPlaced(true);
    clearCart();
    toast.success('Order Placed Successfully!', {
      description: 'You will receive a confirmation email shortly.',
    });
  };

  if (orderPlaced) {
    return (
      <div className="pt-0 min-h-screen bg-white">
        <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80"
              alt="Success background"
              className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-950/20 via-gray-950/40 to-gray-950" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-20 pt-20">
            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-20 h-20 bg-solar-yellow rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-solar-yellow/20"
              >
                <CheckCircle2 className="w-10 h-10 text-gray-950" />
              </motion.div>

              <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
                Order <span>Confirmed</span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed font-medium max-w-2xl mx-auto">
                Your transition to clean energy has officially begun. Check your email for the next steps in your solar journey.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 -mt-20">
          <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-12 text-center">
            <h3 className="text-2xl font-extrabold text-gray-950 mb-10 tracking-tighter">What Happens Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-12">
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="font-bold text-gray-950 mb-2">01. Site Survey</div>
                <p className="text-sm text-gray-500">Our engineers will visit your location to assess roof viability and shading profiles.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="font-bold text-gray-950 mb-2">02. Design Approval</div>
                <p className="text-sm text-gray-500">You'll receive a custom technical layout and generation projection for approval.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="font-bold text-gray-950 mb-2">03. Installation</div>
                <p className="text-sm text-gray-500">Seamless setup by our certified technicians, typically completed in 48-72 hours.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="font-bold text-gray-950 mb-2">04. Monitoring</div>
                <p className="text-sm text-gray-500">System commissioning with live performance tracking enabled on your dashboard.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-12 py-5 bg-gray-950 text-white font-extrabold uppercase tracking-widest text-xs rounded-2xl hover:bg-solar-orange transition-all"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-0 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] solar-flare animate-pulse-slow" />
          <img
            src="https://images.unsplash.com/photo-1559302995-f0957b120c04?w=1600&q=80"
            alt="Checkout background"
            className="absolute inset-0 w-full h-full object-cover opacity-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950/20 via-gray-950/40 to-gray-950" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-10 backdrop-blur-3xl"
            >
              <CreditCard className="w-4 h-4 text-solar-yellow" />
              <span className="text-[11px] font-bold text-white/70 uppercase tracking-[0.3em]">Finalizing Your Order</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-[0.9] tracking-tighter mb-10 italic-accents">
              Secured <span>Checkout</span>
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">

        <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Details */}
            <div className="bg-white rounded-md shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Customer Details</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    {...register('fullName', { required: 'Full name is required' })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                    })}
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone *</label>
                  <input
                    {...register('phone', {
                      required: 'Phone is required',
                      pattern: { value: /^[0-9]{10}$/, message: 'Invalid phone number' },
                    })}
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="8240272815"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Address Details */}
            <div className="bg-white rounded-md shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Address Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Street Address *</label>
                  <input
                    {...register('address', { required: 'Address is required' })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="House no, Street name"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">City *</label>
                    <input
                      {...register('city', { required: 'City is required' })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      placeholder="City"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">State *</label>
                    <input
                      {...register('state', { required: 'State is required' })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      placeholder="State"
                    />
                    {errors.state && (
                      <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Pincode *</label>
                    <input
                      {...register('pincode', {
                        required: 'Pincode is required',
                        pattern: { value: /^[0-9]{6}$/, message: 'Invalid pincode' },
                      })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      placeholder="400001"
                    />
                    {errors.pincode && (
                      <p className="text-red-500 text-sm mt-1">{errors.pincode.message}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Installation Address (if different)
                  </label>
                  <textarea
                    {...register('installationAddress')}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                    placeholder="Leave blank if same as above"
                  />
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="bg-white rounded-md shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Payment Options</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value="cod"
                    className="w-5 h-5 accent-orange-500"
                    defaultChecked
                  />
                  <div>
                    <div className="font-semibold">Cash on Delivery</div>
                    <div className="text-sm text-gray-600">Pay after installation</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value="online"
                    className="w-5 h-5 accent-orange-500"
                  />
                  <div>
                    <div className="font-semibold">Online Payment</div>
                    <div className="text-sm text-gray-600">UPI, Card, Net Banking</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value="emi"
                    className="w-5 h-5 accent-orange-500"
                  />
                  <div>
                    <div className="font-semibold">EMI Options</div>
                    <div className="text-sm text-gray-600">0% interest available</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-lg p-6 sticky top-24 space-y-6">
              <h2 className="text-2xl font-bold">Order Summary</h2>

              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.product.name} x{item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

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

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Place Order
              </button>

              <p className="text-sm text-gray-600 text-center">
                By placing this order, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
