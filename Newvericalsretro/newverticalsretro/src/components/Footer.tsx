import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";
import prominanceLogo from "@/assets/prominance-logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Features", href: "/#features" },
    { label: "Contact", href: "/contact" },
  ];

  const products = [
    "Sliding Windows",
    "Casement Windows",
    "Bay Windows",
    "Fixed Windows",
    "Sliding Doors",
    "Casement Doors",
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
                <img src={logo} alt="New Verticals" className="h-16 w-auto" />
              </Link>
              <div className="flex items-center gap-2 px-1">
                <img src={prominanceLogo} alt="Prominance" className="h-5 w-auto" />
                <span className="text-[10px] text-primary font-bold tracking-tight uppercase">
                  Auth. Fabricator
                </span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Premium quality uPVC windows and doors with modern manufacturing technology. Serving Bangalore since 2015.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  BTM Layout, 1st Phase, Bangalore - 560 068
                </span>
              </li>
              <li>
                <a href="tel:+919742375544" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm">
                  <Phone className="h-5 w-5 text-white" />
                  +91 97423 75544
                </a>
              </li>
              <li>
                <a href="mailto:newverticals45@gmail.com" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm">
                  <Mail className="h-5 w-5 text-white" />
                  newverticals45@gmail.com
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
              © 2024 New Verticals. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
