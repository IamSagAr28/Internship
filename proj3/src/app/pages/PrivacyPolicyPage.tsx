import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Eye, FileText, Database, Share2, Cookie, UserCheck, Mail, Phone, Globe, ArrowLeft, CheckCircle2 } from 'lucide-react';

export function PrivacyPolicyPage() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: '100% Data Protection',
      desc: 'We never sell or trade your personal information to third parties.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'SSL Encrypted',
      desc: 'All form submissions and lead details are processed over secure SSL encryption.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Eye,
      title: 'Full Transparency',
      desc: 'Clear policies on how your data is used for requested consultations.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: UserCheck,
      title: 'Control Your Data',
      desc: 'Request updates or deletion of your information anytime by emailing us.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const sections = [
    {
      id: 'collection',
      icon: Database,
      title: '1. Information We Collect',
      content: (
        <>
          <p>We collect personal information that you voluntarily provide when submitting lead forms, contact forms, or requesting consultations on our website or through digital ad campaigns (such as Google Ads Lead Forms). This information may include:</p>
          <ul className="grid sm:grid-cols-2 gap-3 mt-4">
            <li className="flex items-center gap-2.5 bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-sm font-medium text-gray-800">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              Full Name
            </li>
            <li className="flex items-center gap-2.5 bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-sm font-medium text-gray-800">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              Email Address
            </li>
            <li className="flex items-center gap-2.5 bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-sm font-medium text-gray-800">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              Phone / Mobile Number
            </li>
            <li className="flex items-center gap-2.5 bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-sm font-medium text-gray-800">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              Service Interest (Digital Marketing, Web Dev, SEO)
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'usage',
      icon: FileText,
      title: '2. How We Use Your Information',
      content: (
        <>
          <p>We strictly utilize collected details for legitimate business communication and requested service delivery:</p>
          <ul className="space-y-2 mt-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>To evaluate your project requirements and provide customized consultation.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>To contact you via phone, email, or WhatsApp within 24-48 hours.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>To prepare strategic digital marketing proposals tailored to your region.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>To maintain website safety, prevent fraudulent inquiries, and comply with legal requirements.</span>
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'tracking',
      icon: Share2,
      title: '3. Lead Form & Ad Conversion Tracking (Google Ads)',
      content: (
        <p>
          When you submit a consultation request or interact with our digital ad campaigns (including Google Ads Lead Forms and Meta Ads), conversion tracking scripts and Google Tag Manager tags process basic interaction events to help us measure campaign performance and ad relevance. Your response data is never shared with external third-party advertisers.
        </p>
      )
    },
    {
      id: 'security',
      icon: Lock,
      title: '4. Protection of Your Information',
      content: (
        <p>
          Li-Mat Soft Solutions employs robust organizational, administrative, and technical safety standards (including SSL encryption and access-restricted servers) to protect your personal details against unauthorized access, loss, misuse, or alteration.
        </p>
      )
    },
    {
      id: 'sharing',
      icon: ShieldCheck,
      title: '5. Sharing of Information',
      content: (
        <p>
          We strictly respect your privacy. We do not sell, rent, trade, or lease your personal information to third parties under any circumstances. Information is shared only with internal team consultants responsible for assisting your request.
        </p>
      )
    },
    {
      id: 'cookies',
      icon: Cookie,
      title: '6. Cookies and Analytics',
      content: (
        <p>
          Our website uses standard browser cookies and web analytics tools (such as Google Analytics) to improve website navigation and page load speeds. You can choose to disable cookies directly in your browser settings at any time.
        </p>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex flex-col justify-between overflow-hidden">
      <Header />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative">
        {/* Background Ambient Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-300/20 via-blue-300/20 to-purple-300/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-5xl mx-auto">
          {/* Header Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-sm font-semibold mb-4 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Legal & Transparency</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Privacy <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Policy</span>
            </h1>

            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              At Li-Mat Soft Solutions, your privacy and data security are fundamental. This document details how we handle and protect your personal information.
            </p>
            <p className="text-xs text-gray-400 mt-2">Last Updated: August 3, 2026</p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Sections Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8"
          >
            {sections.map((sec) => (
              <div key={sec.id} className="pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <sec.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{sec.title}</h2>
                </div>
                <div className="text-gray-600 text-base leading-relaxed pl-13">
                  {sec.content}
                </div>
              </div>
            ))}

            {/* Contact Box */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                <Mail className="w-6 h-6" />
                7. Contact Us & Data Requests
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                If you have questions regarding this Privacy Policy or wish to request data updates/deletion, contact our privacy team directly:
              </p>

              <div className="grid sm:grid-cols-3 gap-4 text-sm font-semibold">
                <a href="mailto:info@limatsoftsolutions.com" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 p-3 rounded-xl backdrop-blur-sm transition-colors">
                  <Mail className="w-4 h-4 text-cyan-300" />
                  <span>info@limatsoftsolutions.com</span>
                </a>
                <a href="tel:+918799488096" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 p-3 rounded-xl backdrop-blur-sm transition-colors">
                  <Phone className="w-4 h-4 text-cyan-300" />
                  <span>India: +91 87994 88096</span>
                </a>
                <a href="tel:+13178326775" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 p-3 rounded-xl backdrop-blur-sm transition-colors">
                  <Phone className="w-4 h-4 text-cyan-300" />
                  <span>USA: +1 317-832-6775</span>
                </a>
              </div>
            </div>

            {/* Back Button */}
            <div className="pt-4 flex justify-center">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-md"
              >
                <ArrowLeft className="w-5 h-5" />
                Return to Home
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PrivacyPolicyPage;
