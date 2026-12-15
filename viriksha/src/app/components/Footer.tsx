import { Facebook, Instagram, Twitter, Youtube, TreePine, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-10 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300">
                <TreePine className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold tracking-tight">Vriksa</span>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Import & Export | Products & Services. Connecting India with global business through quality and excellence.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="mailto:info@vriksa.company" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group">
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>info@vriksa.company</span>
              </a>
              <a href="tel:+919632992999" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group">
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>+91-9632992999</span>
              </a>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5" />
                <span>Bangalore, Karnataka</span>
              </div>
            </div>

            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/Vriksa.company', color: 'hover:bg-blue-600' },
                { Icon: Instagram, href: 'https://www.instagram.com/vriksa.company/', color: 'hover:bg-pink-600' },
                { Icon: Twitter, href: 'https://twitter.com/vriksacompany', color: 'hover:bg-sky-600' },
                { Icon: Youtube, href: 'https://www.youtube.com/channel/UCjXHira8q6QFxANWQMm4taA/featured', color: 'hover:bg-red-600' },
              ].map(({ Icon, href, color }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 bg-white/10 backdrop-blur-sm ${color} rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-600 rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Products', 'Our Story', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Divisions */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-600 rounded-full" />
              Our Divisions
            </h3>
            <ul className="space-y-3">
              {[
                'Agricultural Products',
                'Textile & Apparels',
                'Engineering & Consulting',
                'Rice Varieties',
                'Khadi Fabrics'
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-600 rounded-full" />
              Stay Updated
            </h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Subscribe to our newsletter for latest updates and offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 font-semibold hover:scale-105">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2021 Vriksa & Co. | All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm">
              {['Privacy', 'Terms', 'Cookies'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Indicator */}
      <div className="absolute bottom-4 right-4">
        <button className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-110">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
