import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import aboutImage from "@/assets/about-home.jpg";
import prominanceLogo from "@/assets/prominance-logo.png";
import { Link } from "react-router-dom";

const About = () => {
  const highlights = [
    "Modern manufacturing with automated machinery",
    "High-quality, UV & weather resistant products",
    "20 years warranty on uPVC profiles (discoloration)",
    "5 years warranty on hardware & operational",
    "Best-in-class automated machinery",
    "Customizable designs & finishes",
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={aboutImage}
                alt="Beautiful home with uPVC windows"
                className="rounded-3xl shadow-card w-full h-[500px] object-cover"
              />
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -right-8 p-6 bg-card rounded-2xl shadow-hover border border-border"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-foreground">10+</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-xl text-foreground">Years</p>
                    <p className="text-muted-foreground text-sm">of Excellence</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              About New Verticals
            </span>

            <div className="flex flex-wrap items-center gap-6 mb-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Authorized Partner of Prominance uPVC
              </h2>
              <img
                src={prominanceLogo}
                alt="Prominance"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              We started in 2015 with modern manufacturing technology and best-in-class automated machinery. Our vision is to provide customer delight through high-quality, UV resistant and weather resistant uPVC Windows and Doors.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              We are committed to delivering premium quality products with complete 20 years warranty on uPVC Profiles (for discoloration), 5 years warranty on Hardware components, and 5 years operational warranty.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-white flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/about">
              <Button className="gradient-primary text-white font-semibold shadow-soft hover:shadow-hover transition-all group">
                Know More
                <ArrowRight className="ml-2 h-5 w-5 text-white group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
