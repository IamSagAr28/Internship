import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Check, ArrowLeft, ArrowRight, Sparkles, ShieldCheck,
  CreditCard, Lock, PhoneCall, BarChart3, CheckCircle2, Layers
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FloatingCTA } from '../components/FloatingCTA';
import { ScrollToTop } from '../components/ScrollToTop';
import { PACKAGE_PLANS, PACKAGE_LIST } from '../data/packagesData';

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

  return <div ref={containerRef} className="flex justify-center min-h-[48px]" />;
}

export default function PackageDetailPage() {
  const { planSlug, countrySlug } = useParams<{ planSlug?: string; countrySlug?: string }>();
  const navigate = useNavigate();

  const normalizedSlug = (planSlug || 'basic').toLowerCase().trim();
  const plan = PACKAGE_PLANS[normalizedSlug] || PACKAGE_PLANS.basic;
  const basePackagesPath = countrySlug ? `/${countrySlug}/packages` : '/packages';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setErrorMsg('');

    const canonicalUrl = `https://www.limatsoftsolutions.com/packages/${plan.slug}`;
    document.title = plan.seo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', plan.seo.description);

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);
  }, [plan]);

  const scrollToCheckout = () => {
    const el = document.getElementById('package-checkout');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
      payload.append('service', `Digital Marketing Package: ${plan.fullName}`);
      payload.append(
        'project_details',
        `Package: ${plan.fullName}\nCompany: ${formData.company || 'N/A'}\nPayment Status: Proceeded to Razorpay Checkout`
      );

      const endpoints = [
        '/Admin/free_consultant.php',
        '/free_consultant.php',
        'https://limatsoftsolutions.com/Admin/free_consultant.php'
      ];

      for (const endpoint of endpoints) {
        try {
          const res = await fetch(endpoint, { method: 'POST', body: payload });
          const json = await res.json().catch(() => null);
          if (json && (json.rc === '1' || json.success === true)) break;
        } catch {
          // fallback to next endpoint
        }
      }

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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0a14] via-[#171126] to-[#090910] text-white pt-32 sm:pt-36 pb-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 left-1/4 w-[550px] h-[550px] bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 mb-8 flex-wrap">
            <Link to="/" className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Home</Link>
            <span>/</span>
            <Link to={basePackagesPath} className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Packages</Link>
            <span>/</span>
            <span className="text-white font-semibold">{plan.name} Package</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="px-3.5 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-300 text-xs font-extrabold uppercase tracking-wider">
                  {plan.packageNumber}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold">
                  {plan.audience}
                </span>
                {plan.popular && (
                  <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg">
                    Most Popular
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-5">
                {plan.name}{' '}
                <span className={`bg-gradient-to-r ${plan.accentGradient} bg-clip-text text-transparent`}>
                  Growth Package
                </span>
              </h1>

              <div className="inline-flex items-baseline gap-2 px-6 py-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md mb-6">
                <span className="text-2xl font-bold text-fuchsia-300">$</span>
                <span className="text-5xl font-black text-white tracking-tight">{plan.price}</span>
                <span className="text-lg font-semibold text-slate-300">{plan.billingPeriod}</span>
                <span className="ml-3 pl-3 border-l border-white/20 text-xs text-slate-300 font-medium">
                  {plan.billingNote}
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
                {plan.heroSummary}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={scrollToCheckout}
                  className={`px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r ${plan.accentGradient} shadow-lg shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Get Started &amp; Pay Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <Link
                  to={basePackagesPath}
                  className="px-6 py-4 rounded-xl font-semibold text-slate-200 bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Compare All Plans</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                <div className={`absolute -inset-1 bg-gradient-to-r ${plan.accentGradient} rounded-3xl blur-lg opacity-45 group-hover:opacity-65 transition duration-500`} />
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                  <img
                    src={plan.heroImage}
                    alt={`${plan.name} Digital Marketing & Website Package`}
                    className="w-full h-[360px] sm:h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090910]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold text-sm">{plan.fullName}</div>
                      <div className="text-fuchsia-300 text-xs">Dedicated Account Manager Included</div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DETAILED DELIVERABLES BREAKDOWN (WITH IMAGES)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Complete Package Breakdown</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Everything Included in the {plan.name} Package
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {plan.tagline}
            </p>
          </div>

          <div className="space-y-12">
            {plan.deliverables.map((category, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid lg:grid-cols-12 items-center"
                >
                  <div className={`lg:col-span-5 h-64 sm:h-80 lg:h-full ${isReversed ? 'lg:order-2' : ''}`}>
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`lg:col-span-7 p-8 sm:p-10 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-extrabold uppercase tracking-wider mb-4">
                      <span>{category.emoji}</span>
                      <span>{category.title}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                      {category.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                      {category.subtitle}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {category.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.accentGradient} text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5`}>
                            ✓
                          </span>
                          <span className="text-sm font-medium text-slate-800">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHO IS THIS PACKAGE IDEAL FOR?
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              Who Is the {plan.name} Package Built For?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Recommended for <span className="font-semibold text-purple-700">{plan.audience}</span> looking for measurable digital ROI.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {plan.idealFor.map((point, idx) => (
              <div key={idx} className="flex items-center gap-3 p-5 rounded-2xl bg-purple-50/50 border border-purple-100">
                <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0" />
                <span className="text-sm sm:text-base font-medium text-slate-800">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DIRECT CHECKOUT & LEAD CAPTURE FORM
      ═══════════════════════════════════════════════════════════════ */}
      <section id="package-checkout" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-[#13111c] to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-extrabold text-fuchsia-400 tracking-widest uppercase mb-2">
              {submitted ? 'Step 2 of 2 — Complete Payment' : 'Step 1 of 2 — Confirm Details'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              {submitted ? `Pay for ${plan.name} Package` : `Start Your ${plan.name} Package`}
            </h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              {submitted
                ? 'Your details are saved. Click Pay Now below to complete your secure international payment via Razorpay.'
                : `Enter your contact details below to proceed directly to checkout for ${plan.fullName}.`}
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
                    Selected Plan: <span className="font-bold text-fuchsia-400">{plan.fullName}</span>
                  </p>
                </div>
                <div className="pt-2">
                  <RazorpayPaymentButton paymentButtonId={plan.razorpayButtonId} />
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
                  Edit Contact Details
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-fuchsia-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:shadow-xl hover:shadow-fuchsia-500/30 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  {loading ? 'Saving Details...' : `Send Request & Pay $${plan.price} →`}
                </button>
              </form>
            )}
          </div>

          {/* Switch between plans */}
          <div className="mt-10 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-4">Explore Other Plans</p>
            <div className="flex flex-wrap justify-center gap-3">
              {PACKAGE_LIST.map(other => (
                <button
                  key={other.slug}
                  onClick={() => {
                    navigate(countrySlug ? `/${countrySlug}/packages/${other.slug}` : `/packages/${other.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    other.slug === plan.slug
                      ? 'bg-fuchsia-600 border-fuchsia-500 text-white'
                      : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {other.fullName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
      <ScrollToTop />
    </div>
  );
}
