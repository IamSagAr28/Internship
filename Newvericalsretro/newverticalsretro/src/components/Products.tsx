import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import slidingWindowImg from "@/assets/product-sliding-window.jpg";
import casementWindowImg from "@/assets/product-casement-window.jpg";
import bayWindowImg from "@/assets/product-bay-window.jpg";
import fixedWindowImg from "@/assets/product-fixed-window.jpg";
import slidingDoorImg from "@/assets/product-sliding-door.jpg";
import casementDoorImg from "@/assets/product-casement-door.jpg";

import { Link } from "react-router-dom";

const Products = () => {
  const products = [
    {
      name: "Sliding Windows",
      description: "Smooth operation with mesh option",
      image: slidingWindowImg,
    },
    {
      name: "Casement Windows",
      description: "Classic design with modern functionality",
      image: casementWindowImg,
    },
    {
      name: "Bay Windows",
      description: "Elegant curves for panoramic views",
      image: bayWindowImg,
    },
    {
      name: "Fixed Windows",
      description: "Maximum light with minimal frame",
      image: fixedWindowImg,
    },
    {
      name: "Sliding Doors",
      description: "Seamless indoor-outdoor living",
      image: slidingDoorImg,
    },
    {
      name: "Casement Doors",
      description: "Secure entry with style",
      image: casementDoorImg,
    },
  ];

  return (
    <section id="products" className="py-20 gradient-bg">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Our Products
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            We are Specialized in
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our wide range of uPVC and Aluminium windows and doors designed for residential and commercial spaces.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                <Link
                  to="/products"
                  className="inline-flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Products List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-card rounded-2xl shadow-card"
        >
          <h3 className="font-display font-semibold text-xl text-foreground mb-6 text-center">
            Also Available
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Balcony Coverings",
              "Toilet Ventilators",
              "Toilet Doors",
              "Office Partitions",
              "Top Hung Windows",
              "Louvers with Exhaust",
              "Aluminium Windows",
              "Aluminium Doors",
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full bg-primary/10 text-foreground text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
