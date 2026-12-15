import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckCircle2, ArrowLeft, Sparkles, Clock, Phone, Mail, ShieldCheck } from 'lucide-react';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function ThankYouPage() {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  let backUrl = '/';
  if (path.includes('indiana')) {
    backUrl = '/indiana/digital-marketing-services-in-indiana';
  } else if (path.includes('thailand')) {
    backUrl = '/thailand/digital-marketing-services-in-thailand';
  } else if (path.includes('malaysia')) {
    backUrl = '/malaysia/digital-marketing-services-in-malaysia';
  }

  useEffect(() => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-10900439414/x6FXCJ-KgPMbEPaC3s0o'
      });
    }
  }, []);

  const steps = [
    { title: 'Our team will review your enquiry.', desc: 'Our technical & digital marketing specialists evaluate your request details.' },
    { title: 'A Digital Marketing Consultant will contact you within 24 hours.', desc: 'Direct outreach via phone, email, or WhatsApp.' },
    { title: "We'll understand your business requirements.", desc: 'In-depth consultation to map out your goals and target market.' },
    { title: "You'll receive a customized digital marketing strategy.", desc: 'Tailored roadmap designed to maximize your online growth and ROI.' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-50 flex flex-col justify-between overflow-hidden">
      <Header />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-300/30 to-purple-300/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-6xl mx-auto">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 border border-emerald-500/30 text-emerald-700 text-sm font-semibold shadow-sm backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Enquiry Received Successfully</span>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Image & Feature Highlights */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col items-center text-center lg:text-left"
            >
              <div className="relative group w-full max-w-md">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-white/60 shadow-2xl overflow-hidden">
                  <img
                    src="/images/thank_you_illustration.png"
                    alt="Thank You for contacting Li-Mat Soft Solutions"
                    className="w-full h-auto object-cover rounded-2xl shadow-md hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Quick Contact Info Pill */}
              <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0 text-blue-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-500 font-medium">Response Time</div>
                    <div className="text-sm font-bold text-gray-900">&lt; 24 Hours</div>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center shrink-0 text-purple-600">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-500 font-medium">Privacy Guaranteed</div>
                    <div className="text-sm font-bold text-gray-900">100% Confidential</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Thank You Details & Next Steps */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100"
            >
              <h1 className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-3">
                Thank You!
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                Your Request Has Been Submitted Successfully
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Thank you for contacting <strong className="text-gray-900 font-bold">Li-Mat Soft Solutions</strong>.
              </p>

              <p className="text-gray-600 text-base leading-relaxed mb-8">
                We have successfully received your enquiry. Our Digital Marketing team will review your request and contact you shortly to discuss your business requirements and recommend the best digital marketing solutions.
              </p>

              {/* What Happens Next Card */}
              <div className="bg-gradient-to-br from-blue-50/80 via-indigo-50/40 to-slate-50 rounded-2xl p-6 sm:p-8 mb-8 border border-blue-100/80 shadow-inner">
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    What Happens Next?
                  </h3>
                </div>

                <div className="space-y-4">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 bg-white/80 p-4 rounded-xl border border-gray-100 shadow-sm">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-md shadow-emerald-500/20">
                        ✓
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-base">{step.title}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button & Direct Contact */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
                <a
                  href={backUrl}
                  className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-base rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Website</span>
                </a>

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <a href="tel:+918799488096" className="hover:text-blue-600 transition-colors font-medium">+91 87994 88096</a>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-purple-600" />
                    <a href="mailto:info@limatsoftsolutions.com" className="hover:text-purple-600 transition-colors font-medium">info@limatsoftsolutions.com</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ThankYouPage;
