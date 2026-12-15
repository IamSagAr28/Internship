import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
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
import { productsData, Product } from "@/data/products";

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

const ProductCard = ({ id, title, description, image, features, isUPVC }: Product) => (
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
      <div className="mt-auto">
        <Link to={isUPVC ? `/product/${id}` : "/contact"} className="block w-full">
          <Button variant="outline" className="w-full text-sm h-10 group">
            {isUPVC ? "Know More" : "Learn More"} <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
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

        <main className="pt-40 pb-20">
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
            <section id="windows" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="UPVC Windows"
                description="Our range of UPVC windows offers superior noise reduction, thermal insulation, and weather protection for homes across Bangalore."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {productsData.windows.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Doors Section */}
            <section id="doors" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="UPVC Doors"
                description="Secure and stylish UPVC doors with multi-point locking systems and weather-resistant construction."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsData.doors.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Ventilators Section */}
            <section id="ventilators" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="Ventilators"
                description="Specialized ventilation solutions for bathrooms and utility areas with excellent air flow and water resistance."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {productsData.ventilators.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Baffle Section */}
            <section id="baffle" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="Baffle Systems"
                description="Innovative UPVC waffle and baffle systems for modern facades and ceilings."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {productsData.baffle.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Soffit Section */}
            <section id="soffit" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="Soffit Systems"
                description="Premium UPVC soffit systems for interior and exterior finishing."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {productsData.soffit.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* WPE Section */}
            <section id="wpe" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="WPE Cladding & Decking"
                description="High-quality Wood Polymer Composite (WPE) products for cladding and decking."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {productsData.wpe.map((product, idx) => (
                  <ProductCard key={idx} {...product} />
                ))}
              </div>
            </section>

            {/* Aluminium Section */}
            <section id="aluminium" className="mb-24 scroll-mt-32">
              <SectionHeader
                title="System Aluminium"
                description="Advanced System Aluminium windows and doors for sleek, modern, and high-performance architectural solutions."
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {productsData.aluminium.map((product, idx) => (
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
