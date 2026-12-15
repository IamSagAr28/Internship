import { motion } from "framer-motion";
import { ArrowRight, Shield, Award, Truck, Users } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-living-room.jpg";
import prominanceLogo from "@/assets/prominance-logo.png";
import { Link } from "react-router-dom";

const Hero = () => {
  const badges = [
    { icon: Shield, label: "100% Guarantee" },
    { icon: Award, label: "Best Quality" },
    { icon: Truck, label: "On-Time Delivery" },
    { icon: Users, label: "Expert Team" },
  ];

  return (
    <section id="home" className="relative min-h-screen gradient-hero pt-44 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm flex items-center gap-3">
                <img src={prominanceLogo} alt="Prominance" className="h-7 w-auto" />
                <span className="h-6 w-px bg-primary/20" />
                Authorised Premium Partner
              </div>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Upgrade Your{" "}
              <span className="text-gradient">Windows</span>
              <br />
              Transform Your Home
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Experience the perfect blend of style, durability, and energy efficiency with our premium uPVC windows and doors. Designed for modern Indian homes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/contact">
                <Button size="lg" className="gradient-primary text-white font-semibold shadow-soft hover:shadow-hover transition-all group w-full sm:w-auto [&_svg]:text-white">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-5 w-5 text-white group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="border-2 border-primary text-foreground hover:bg-primary/10 w-full sm:w-auto">
                  View Products
                </Button>
              </Link>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-card rounded-xl shadow-card"
                >
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                    <badge.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-foreground">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Modern living room with large uPVC windows letting in natural light"
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-background/95 backdrop-blur-md rounded-2xl shadow-card">
                <div className="flex items-start justify-between">
                  <div className="text-center flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1 min-h-[3rem] flex items-end justify-center">Serving Bangalore<br />Since</p>
                    <p className="text-xl sm:text-2xl font-display font-bold text-foreground transition-all">2015</p>
                  </div>
                  <div className="h-12 w-px bg-border mx-1 self-center" />
                  <div className="text-center flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1 min-h-[3rem] flex items-end justify-center">Warranty on<br />Profiles</p>
                    <p className="text-xl sm:text-2xl font-display font-bold text-primary leading-tight transition-all">
                      20<br />
                      <span className="text-base sm:text-lg">Years</span>
                    </p>
                  </div>
                  <div className="h-12 w-px bg-border mx-1 self-center" />
                  <div className="text-center flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1 min-h-[3rem] flex items-end justify-center">Hardware  Operational<br />Warranty</p>
                    <p className="text-xl sm:text-2xl font-display font-bold text-secondary leading-tight transition-all">
                      5<br />
                      <span className="text-base sm:text-lg">Years</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
