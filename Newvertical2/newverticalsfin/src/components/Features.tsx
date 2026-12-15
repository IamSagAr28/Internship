import { motion } from "framer-motion";
import {
  Lock,
  Droplets,
  Layers,
  Grip,
  Wind,
  Shield,
  Palette,
  Wrench
} from "lucide-react";

// Finish Images
import blackCherry from "@/assets/finishcolors/Black Cherry.png";
import goldenOak from "@/assets/finishcolors/Golden Oak.png";
import mahagony from "@/assets/finishcolors/Mahagony.png";
import oregonPine from "@/assets/finishcolors/Oregon Pine Natur.png";
import sheffieldOakGrey from "@/assets/finishcolors/Sheffield Oak Grey.png";
import sheffieldOakLight from "@/assets/finishcolors/Sheffield Oak Light.png";
import sipo from "@/assets/finishcolors/Sipo.png";
import staufereicheKolonial from "@/assets/finishcolors/Staufereiche Kolonial.png";
import teakArte from "@/assets/finishcolors/Teak Arte.png";
import teakSilverGrey from "@/assets/finishcolors/Teak Silver Grey.png";
import walnussAmaretto from "@/assets/finishcolors/Walnuss Amaretto.png";
import walnussRehbraun from "@/assets/finishcolors/Walnuss Rehbraun.png";

const Features = () => {
  const features = [
    {
      icon: Lock,
      title: "Multi Point Locking",
      description: "Secure locking at multiple points prevents noise, air, and water leakage.",
    },
    {
      icon: Layers,
      title: "Fusion Welded Joint",
      description: "Fused corners have greater strength compared to screwed and painted joints.",
    },
    {
      icon: Wind,
      title: "Weather Seal",
      description: "EPDM weather seals ensure tight sealing and air-tight packing.",
    },
    {
      icon: Shield,
      title: "Steel Reinforcement",
      description: "1.5mm hot dip galvanized steel adds strength and sturdiness.",
    },
    {
      icon: Layers,
      title: "Multi Chambered",
      description: "Multiple chambers with 2.3mm-2.5mm wall thickness for durability.",
    },
    {
      icon: Droplets,
      title: "Drain Holes",
      description: "Separate drainage chambers to drain out water effectively.",
    },
  ];

  const finishes = [
    { name: "Black Smooth 2", color: "#1a1a1a" },
    { name: "Mahogany", image: mahagony },
    { name: "Anthracite Grey Smooth 2", color: "#383e42" },
    { name: "Dark Oak", image: staufereicheKolonial },
    { name: "Walnut", image: walnussRehbraun },
    { name: "Woodec Oak malt", image: oregonPine },
    { name: "Black Texture", image: blackCherry },
    { name: "Anthracite Grey", image: sheffieldOakGrey },
    { name: "Woodec Oak concrete", image: teakSilverGrey },
    { name: "Golden Oak", image: goldenOak },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-foreground font-medium text-sm mb-4">
            Technical Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Finest in Form & Functionality
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every window is engineered with precision components for superior performance and longevity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Window Finishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 gradient-bg rounded-3xl"
        >
          <h3 className="font-display font-semibold text-xl text-foreground mb-6 text-center">
            Available Finishes
          </h3>
          <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide">
            {finishes.map((finish) => (
              <motion.div
                key={finish.name}
                whileHover={{ scale: 1.15, zIndex: 10 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0 snap-center"
              >
                <div className="w-20 h-20 md:w-16 md:h-16 rounded-xl overflow-hidden shadow-card border-2 border-transparent group-hover:border-primary transition-colors bg-white flex items-center justify-center">
                  {(finish as any).isWhite ? (
                    <div className="w-full h-full bg-white border border-border" />
                  ) : (finish as any).color ? (
                    <div className="w-full h-full border border-border" style={{ backgroundColor: (finish as any).color }} />
                  ) : (
                    <img
                      src={(finish as any).image}
                      alt={finish.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <span className="text-[10px] md:text-[10px] font-bold text-foreground text-center max-w-[80px] leading-tight">
                  {finish.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
