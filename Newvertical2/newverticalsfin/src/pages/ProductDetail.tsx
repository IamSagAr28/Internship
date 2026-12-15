import { useParams, Link, Navigate } from "react-router-dom";
import { productsData, Product } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Ruler, ThumbsUp, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

const ProductDetail = () => {
    const { productId } = useParams<{ productId: string }>();

    // Find the product in all categories
    let product: Product | undefined;
    for (const category in productsData) {
        product = productsData[category].find((p) => p.id === productId);
        if (product) break;
    }

    // If product not found or not uPVC, redirect to products page
    if (!product || !product.isUPVC) {
        return <Navigate to="/products" replace />;
    }

    return (
        <>
            <Helmet>
                <title>{`${product.title} | New Verticals`}</title>
                <meta name="description" content={product.description} />
            </Helmet>

            <div className="min-h-screen bg-background">
                <Header />

                <main className="pt-40 pb-20">
                    {/* Breadcrumbs / Back Link */}
                    <div className="container mx-auto px-4 py-8">
                        <Link
                            to="/products"
                            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
                        </Link>
                    </div>

                    {/* Hero Section */}
                    <section className="container mx-auto px-4 mb-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h1 className="text-4xl md:text-5xl font-bold font-display text-foreground mb-6">
                                    {product.title}
                                </h1>
                                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                                    {product.detailedDescription || product.description}
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <Link to="/contact">
                                        <Button size="lg" className="h-12 px-8">
                                            Get a Free Quote
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                            >
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </div>
                    </section>

                    {/* Technical Specifications & Features */}
                    <section className="py-20 bg-primary/5">
                        <div className="container mx-auto px-4">
                            <div className="grid lg:grid-cols-2 gap-16">
                                {/* Advantages */}
                                <div>
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                            <ThumbsUp className="w-6 h-6" />
                                        </div>
                                        <h2 className="text-3xl font-bold font-display">Key Advantages</h2>
                                    </div>
                                    <div className="grid sm:grid-cols-1 gap-4">
                                        {(product.advantages || product.features).map((advantage, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border/50 shadow-sm"
                                            >
                                                <div className="mt-1 bg-primary/20 p-1 rounded-full">
                                                    <Check className="w-4 h-4 text-primary" />
                                                </div>
                                                <span className="text-foreground/80 font-medium">{advantage}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Technical Specs */}
                                {product.technicalSpecs && (
                                    <div>
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                <Ruler className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-3xl font-bold font-display">Technical Specs</h2>
                                        </div>
                                        <div className="bg-background rounded-2xl border border-border/50 overflow-hidden shadow-sm">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-primary/5">
                                                        <th className="p-4 font-semibold text-foreground border-b border-border/50">Property</th>
                                                        <th className="p-4 font-semibold text-foreground border-b border-border/50">Specification</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {product.technicalSpecs.map((spec, idx) => (
                                                        <tr key={idx} className="hover:bg-primary/5 transition-colors">
                                                            <td className="p-4 text-muted-foreground border-b border-border/50">{spec.label}</td>
                                                            <td className="p-4 font-medium text-foreground border-b border-border/50">{spec.value}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}

                                {/* Configurations */}
                                {product.configurations && (
                                    <div className="lg:col-span-2 mt-8">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                <Layout className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-3xl font-bold font-display">Available Configurations</h2>
                                        </div>
                                        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                                            {product.configurations.map((config, idx) => (
                                                <div key={idx} className="p-6 bg-background rounded-xl border border-border/50 text-center shadow-sm hover:border-primary/50 transition-colors">
                                                    <span className="font-semibold text-foreground">{config}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className="container mx-auto px-4 py-24 text-center">
                        <div className="max-w-3xl mx-auto bg-foreground text-background rounded-3xl p-12 shadow-2xl overflow-hidden relative">
                            <div className="absolute top-0 left-0 w-full h-full bg-primary/10 pointer-events-none" />
                            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 relative z-10">
                                Ready to Upgrade Your Space?
                            </h2>
                            <p className="text-background/80 text-lg mb-10 relative z-10">
                                Get in touch with our experts for a personalized consultation and a free quote for your project.
                            </p>
                            <Link to="/contact">
                                <Button size="lg" variant="secondary" className="h-12 px-10 relative z-10">
                                    Contact Us Now
                                </Button>
                            </Link>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default ProductDetail;
