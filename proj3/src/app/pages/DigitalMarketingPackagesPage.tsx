import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { 
  Check, ArrowRight, Sparkles, PhoneCall, ShieldCheck, 
  BarChart3, Users, Clock, TrendingUp, Award, Send, CreditCard, Lock, ArrowLeft
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FloatingCTA } from '../components/FloatingCTA';
import { ScrollToTop } from '../components/ScrollToTop';
import { PACKAGE_LIST } from '../data/packagesData';

/**
 * Configure your Razorpay Payment Button IDs here (from Razorpay Dashboard -> Payment Buttons -> Embed Code).
 * Example embed code from Razorpay:
 * <form><script src="https://checkout.razorpay.com/v1/payment-button.js" data-payment_button_id="pl_XXXXXXXXXXXXXX" async></script></form>
 * Paste just the `pl_...` ID for each package below.
 */
const RAZORPAY_BUTTON_IDS: Record<string, string> = {
  'Basic — $399/mo': 'pl_U6uTScAjQeupB4',
  'Standard — $699/mo': 'pl_U6uUyQXzgxFyyM',
  'Premium — $1999/3mo': 'pl_U6uVybegGWTDOn'
};

function RazorpayPaymentButton({ paymentButtonId }: { paymentButtonId: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !paymentButtonId) return;

    container.innerHTML = '';
    const form = document.createElement('form');
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    script.setAttribute('data-payment_button_id', paymentButtonId);
    script.async = true;
    form.appendChild(script);
    container.appendChild(form);

    return () => {
      container.innerHTML = '';
    };
  }, [paymentButtonId]);

  if (!paymentButtonId) {
    return (
      <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs sm:text-sm text-center">
        Razorpay Payment Button ID is not configured yet for this package. Add the <code className="font-mono text-amber-100">pl_...</code> ID in <code className="font-mono text-amber-100">RAZORPAY_BUTTON_IDS</code> inside <code className="font-mono text-amber-100">DigitalMarketingPackagesPage.tsx</code>.
      </div>
    );
  }

  return <div ref={containerRef} className="flex justify-center min-h-[48px]" />;
}

export function DigitalMarketingPackagesPage() {
  const location = useLocation();
  const { countrySlug } = useParams<{ countrySlug?: string }>();
  const navigate = useNavigate();
  const [selectedPkg, setSelectedPkg] = useState('Basic — $399/mo');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    package: 'Basic — $399/mo'
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.title = 'Digital Marketing Packages | Li-Mat Soft Solutions';
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Choose from our Basic, Standard, or Premium digital marketing packages — Website Development, SEO, SMO, Graphic Design and more.'
    );
  }, []);

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPkg(pkgName);
    setFormData(prev => ({ ...prev, package: pkgName }));
    setSubmitted(false);
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMsg('Please fill in all required fields (Name, Email, Phone).');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('company', formData.company || '');
      payload.append('service', `Digital Marketing Package: ${formData.package}`);
      payload.append(
        'project_details',
        `Package: ${formData.package}\nCompany: ${formData.company || 'N/A'}\nPayment Status: Proceeded to Razorpay Checkout`
      );

      const endpoints = [
        '/Admin/free_consultant.php',
        '/free_consultant.php',
        'https://limatsoftsolutions.com/Admin/free_consultant.php'
      ];

      for (const endpoint of endpoints) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            body: payload
          });
          const json = await res.json().catch(() => null);
          if (json && (json.rc === '1' || json.success === true)) {
            break;
          }
        } catch {
          // Try next endpoint
        }
      }

      // Directly show Razorpay payment step (no redirect to /thank-you.html)
      setSubmitted(true);
    } catch {
      setErrorMsg('Failed to submit. Please call us directly or try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-fuchsia-500 selection:text-white">
      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-24 text-center bg-gradient-to-b from-[#faf5ff] via-white to-white border-b border-slate-100">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-purple-400/15 via-fuchsia-400/15 to-pink-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 tracking-widest uppercase mb-5 bg-purple-50 border border-purple-200/80 px-4 py-1.5 rounded-full shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Pricing Plans
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6"
          >
            Digital Marketing{' '}
            <span className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
              Packages
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-9 leading-relaxed"
          >
            Data-driven marketing and high-performance web development. Choose a plan built for your growth stage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#packages"
              className="px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 shadow-lg shadow-fuchsia-500/25 hover:shadow-fuchsia-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Digital Marketing Packages ↓
            </a>
            <a
              href="#contact-form"
              className="px-8 py-3.5 rounded-xl font-bold text-slate-700 bg-white border border-slate-200 hover:bg-purple-50/50 hover:text-purple-700 hover:border-purple-300 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get a Free Demo
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          STATS SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {[
            { num: '200+', text: 'Clients Served' },
            { num: '98%', text: 'Satisfaction Rate' },
            { num: '5+', text: 'Years Experience' },
            { num: '3x', text: 'Avg Traffic Growth' },
          ].map((stat, i) => (
            <div key={i} className="py-6 px-4 text-center">
              <span className="block text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent mb-1">
                {stat.num}
              </span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {stat.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          PACKAGES CARDS SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="packages" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50 to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Choose Your Plan
            </h2>
            <p className="text-slate-600 text-base">
              All packages include dedicated account support and regular performance reviews.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {PACKAGE_LIST.map((plan) => {
              const detailPath = countrySlug
                ? `/${countrySlug}/packages/${plan.slug}`
                : `/packages/${plan.slug}`;

              return (
                <Link
                  key={plan.slug}
                  to={detailPath}
                  className={`group relative flex flex-col justify-between rounded-3xl bg-white overflow-hidden transition-all duration-300 hover:-translate-y-2 no-underline ${
                    plan.popular
                      ? 'border-2 border-fuchsia-500 shadow-2xl shadow-fuchsia-500/15 hover:shadow-fuchsia-500/30'
                      : 'border border-slate-200 shadow-lg hover:shadow-2xl hover:border-fuchsia-400'
                  }`}
                >
                  {/* Top Accent Strip */}
                  <div className={`h-2 bg-gradient-to-r ${plan.accentGradient}`} />

                  {plan.popular && (
                    <div className="absolute top-6 right-6 z-10 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white text-[10px] font-extrabold tracking-widest uppercase px-3.5 py-1.5 rounded-full shadow-md shadow-fuchsia-500/30">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="text-xs font-extrabold text-purple-600 tracking-widest uppercase">
                          {plan.packageNumber}
                        </span>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          plan.popular
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {plan.audience}
                        </span>
                      </div>

                      <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2 group-hover:text-purple-700 transition-colors">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-8">
                        {plan.tagline}
                      </p>

                      {/* Attractive Hero Price Card */}
                      <div className={`relative rounded-2xl p-6 mb-8 border transition-all ${
                        plan.popular
                          ? 'bg-gradient-to-br from-purple-50 via-fuchsia-50 to-pink-50 border-fuchsia-200'
                          : 'bg-gradient-to-br from-slate-50 to-purple-50/40 border-slate-200 group-hover:border-fuchsia-200'
                      }`}>
                        <div className="flex items-baseline gap-1.5 mb-1">
                          <span className="text-2xl font-extrabold text-slate-800">$</span>
                          <span className={`text-5xl sm:text-6xl font-black tracking-tight bg-gradient-to-r ${plan.accentGradient} bg-clip-text text-transparent`}>
                            {plan.price}
                          </span>
                          <span className="text-base font-bold text-slate-500 ml-1">
                            {plan.billingPeriod}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          {plan.billingNote} • USD
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`w-full py-4 px-5 rounded-xl font-bold text-white text-center bg-gradient-to-r ${plan.accentGradient} shadow-lg shadow-fuchsia-500/20 group-hover:shadow-fuchsia-500/40 transition-all flex items-center justify-center gap-2`}>
                        <span>View Package Details</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRUST BAR
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 border-y border-slate-800">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-around gap-6 text-sm font-semibold text-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400">✓</span> No hidden fees
          </div>
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-purple-400" /> Dedicated account manager
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-pink-400" /> Monthly performance reviews
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> Cancel anytime
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CONTACT FORM / REQUEST A FREE DEMO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="contact-form" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-[#13111c] to-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-extrabold text-fuchsia-400 tracking-widest uppercase mb-2">
              {submitted ? 'Step 2 of 2 — Complete Payment' : 'Ready to Accelerate Growth?'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              {submitted ? 'Complete Your Package Payment' : 'Get Started With Your Package'}
            </h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              {submitted
                ? 'Your details have been saved. Click Pay Now below to complete your international payment securely via Razorpay.'
                : 'Fill in your details below and proceed directly to secure payment.'}
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CreditCard className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Proceed to Direct Payment</h3>
                  <p className="text-slate-300 text-sm">
                    Package Selected: <span className="font-bold text-fuchsia-400">{formData.package}</span>
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left text-xs sm:text-sm text-slate-300 max-w-md mx-auto space-y-1.5">
                  <div><span className="text-slate-400">Name:</span> <span className="text-white font-medium">{formData.name}</span></div>
                  <div><span className="text-slate-400">Email:</span> <span className="text-white font-medium">{formData.email}</span></div>
                  <div><span className="text-slate-400">Phone:</span> <span className="text-white font-medium">{formData.phone}</span></div>
                  {formData.company && (
                    <div><span className="text-slate-400">Company:</span> <span className="text-white font-medium">{formData.company}</span></div>
                  )}
                </div>

                <div className="pt-2">
                  <RazorpayPaymentButton paymentButtonId={RAZORPAY_BUTTON_IDS[formData.package] || ''} />
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>International Cards (Visa / Mastercard) &amp; PayPal supported via Razorpay</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Edit Details or Change Package
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (800) 000-0000"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Corp"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Selected Package
                  </label>
                  <select
                    value={formData.package}
                    onChange={e => {
                      setFormData({ ...formData, package: e.target.value });
                      setSelectedPkg(e.target.value);
                    }}
                    className="w-full px-4 py-3 bg-slate-800 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 transition-all"
                  >
                    <option value="Basic — $399/mo">Basic — $399/mo</option>
                    <option value="Standard — $699/mo">Standard — $699/mo</option>
                    <option value="Premium — $1999/3mo">Premium — $1999/3mo (Most Popular)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:shadow-xl hover:shadow-fuchsia-500/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  {loading ? 'Saving Details...' : 'Send Request & Proceed to Payment →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Official Footer matching current website */}
      <Footer />
      <FloatingCTA />
      <ScrollToTop />
    </div>
  );
}

export default DigitalMarketingPackagesPage;
