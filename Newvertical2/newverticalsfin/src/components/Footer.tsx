import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";
import prominanceLogo from "@/assets/prominance-logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ];

  const products = [
    { label: "Sliding Windows", href: "/products#windows" },
    { label: "Casement Windows", href: "/products#windows" },
    { label: "Bay Windows", href: "/products#windows" },
    { label: "Fixed Windows", href: "/products#windows" },
    { label: "Sliding Doors", href: "/products#doors" },
    { label: "Casement Doors", href: "/products#doors" },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col mb-6">
              <Link to="/" className="flex items-center mb-1">
                <img src={logo} alt="New Verticals" className="h-20 w-auto" />
              </Link>

            </div>
            <p className="text-gray-100 text-base leading-relaxed mb-6">
              Premium quality uPVC windows and doors with modern manufacturing technology. Serving Bangalore since 2015.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/p/New-verticals-100084287798484/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a href="https://www.instagram.com/p/DM9o8h7NE_o/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-200 hover:text-primary transition-colors text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.label}>
                  <Link
                    to={product.href}
                    className="text-gray-200 hover:text-primary transition-colors text-base"
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-gray-200 text-base">
                  BTM Layout 1st Stage, Bengaluru - 560068
                </span>
              </li>
              <li>
                <a href="tel:+919742375544" className="flex items-center gap-3 text-gray-200 hover:text-primary transition-colors text-base">
                  <Phone className="h-5 w-5 text-primary" />
                  +91 97423 75544
                </a>
              </li>
              <li>
                <a href="mailto:info@nvupvcwindows.com" className="flex items-center gap-3 text-gray-200 hover:text-primary transition-colors text-base">
                  <Mail className="h-5 w-5 text-primary" />
                  info@nvupvcwindows.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} New Verticals. All rights reserved.
            </p>
            <p className="text-background/50 text-sm">
              Designed and Developed by <a href="https://www.limatsoftsolutions.co.in/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LI-MAT SOFT SOLUTIONS PVT LTD</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
