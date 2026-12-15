import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import slidingWindowImg from "@/assets/product-sliding-window.jpg";
import casementWindowImg from "@/assets/product-casement-window.jpg";
import fixedWindowImg from "@/assets/product-fixed-window.jpg";
import bayWindowImg from "@/assets/product-bay-window.jpg";
import slidingDoorImg from "@/assets/product-sliding-door.jpg";
import casementDoorImg from "@/assets/product-casement-door.jpg";

// For missing images, I'll use placeholders that look professional
const toiletDoorImg = "https://images.unsplash.com/photo-1541233349642-6e425fe6190e?w=800&auto=format&fit=crop&q=60";
const ventilatorImg = "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=60";

const products = {
  windows: [
    {
      title: "UPVC Sliding Windows",
      description: "Space-saving sliding mechanism perfect for balconies and modern interiors.",
      image: slidingWindowImg,
      features: ["Smooth sliding operation", "Space-efficient design", "Mosquito mesh available", "Multi-point locking system"],
    },
    {
      title: "UPVC Casement Windows",
      description: "Traditional outward-opening design with maximum ventilation and easy cleaning.",
      image: casementWindowImg,
      features: ["180° opening capability", "Superior air circulation", "Easy to clean from inside", "Friction stay mechanism"],
    },
    {
      title: "UPVC Fixed Windows",
      description: "Non-opening windows ideal for areas requiring only natural light.",
      image: fixedWindowImg,
      features: ["Maximum glass area", "Excellent thermal insulation", "No moving parts to maintain", "Perfect for high-rise buildings"],
    },
    {
      title: "UPVC Bay Windows",
      description: "Elegant projecting windows that add architectural interest and space.",
      image: bayWindowImg,
      features: ["Panoramic views", "Increases room space", "Multiple configuration options", "Premium aesthetic appeal"],
    },
  ],
  doors: [
    {
      title: "UPVC Sliding Doors",
      description: "Contemporary sliding doors perfect for patios and balcony access.",
      image: slidingDoorImg,
      features: ["Smooth gliding mechanism", "Heavy-duty rollers", "Multiple track options", "Weather-sealed construction"],
    },
    {
      title: "UPVC Casement Doors",
      description: "Sturdy hinged doors suitable for main entrances and room partitions.",
      image: casementDoorImg,
      features: ["Multi-point locking", "Steel reinforced frame", "Wide opening access", "Premium handle options"],
    },
    {
      title: "UPVC Toilet Doors",
      description: "Water-resistant doors designed specifically for bathroom applications.",
      image: toiletDoorImg,
      features: ["100% water resistant", "Privacy glass options", "Ventilator integration", "Compact design"],
    },
  ],
  ventilators: [
    {
      title: "UPVC Toilet Ventilators",
      description: "Louver-style ventilators for bathrooms and utility areas.",
      image: ventilatorImg,
      features: ["Adjustable louvers", "Water ingress prevention", "Continuous air flow", "Exhaust fan provision"],
    },
  ],
};

const faqs = [
  {
    question: "Which UPVC window type is best for Indian weather?",
    answer: "Casement and sliding windows are highly recommended for Indian weather. Casement windows provide an airtight seal that prevents dust and rain from entering, while sliding windows are great for space-saving in urban apartments. Both offer excellent heat insulation.",
  },
  {
    question: "Can I get customized sizes for my windows?",
    answer: "Yes, absolutely! All our UPVC windows and doors are custom-made to your specific dimensions. We conduct site measurements to ensure a perfect fit for your home or office.",
  },
  {
    question: "Do you offer colored UPVC windows?",
    answer: "Yes, we offer various wood-grain finishes like Golden Oak, Walnut, and Mahogany, as well as solid colors like Grey and Black, in addition to the classic white profiles.",
  },
];

const ProductCard = ({ title, description, image, features }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full border border-border/50"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="font-display font-semibold text-xl text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{description}</p>
      <ul className="space-y-2 mb-8 flex-grow">
        {features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
            <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="flex gap-3 mt-auto">
        <Button variant="outline" className="flex-1 text-sm h-10 group">
          Learn More <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button className="flex-1 text-sm h-10 gradient-primary text-foreground shadow-soft">
          Get Quote
        </Button>
      </div>
    </div>
  </motion.div>
);

const SectionHeader = ({ title, description }: any) => (
  <div className="mb-12">
    <h2 className="text-3xl font-bold font-display text-foreground mb-4">{title}</h2>
    <p className="text-muted-foreground max-w-2xl">{description}</p>
  </div>
);

const Products = () => {
  return (
    <>
      <Helmet>
        <title>Our UPVC Products | New Verticals</title>
        <meta name="description" content="Explore our complete range of premium UPVC windows, doors, and ventilators designed for durability, efficiency, and style." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-32 pb-20">
          {/* Hero Section */}
          <section className="bg-primary/5 py-16 mb-16">
            <div className="container mx-auto px-4 text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold font-display text-foreground mb-6"
              >
                Our UPVC Products
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground max-w-2xl mx-auto text-lg"
              >
                Explore our complete range of premium UPVC windows, doors, and ventilators designed for durability, efficiency, and style.
              </motion.p>
            </div>
          </section>

          <div className="container mx-auto px-4">
            {/* Windows Section */}
            <section className="mb-24">
              <SectionHeader 
                title="UPVC Windows" 
                description="Our range of UPVC windows offers superior noise reduction, thermal insulation, and weather protection for homes across Bangalore."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.windows.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Doors Section */}
            <section className="mb-24">
              <SectionHeader 
                title="UPVC Doors" 
                description="Secure and stylish UPVC doors with multi-point locking systems and weather-resistant construction."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.doors.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Ventilators Section */}
            <section className="mb-24">
              <SectionHeader 
                title="Ventilators" 
                description="Specialized ventilation solutions for bathrooms and utility areas with excellent air flow and water resistance."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.ventilators.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-display text-foreground mb-4">Frequently Asked Questions</h2>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-border/50">
                    <AccordionTrigger className="text-left font-medium hover:no-underline hover:text-primary transition-colors py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Products;
