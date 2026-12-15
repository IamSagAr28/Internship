import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { BookOpen, FileText, Download, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const Brochures = () => {
    const handleAction = (brochure: { fileName: string; title: string }, action: "view" | "download") => {
        const link = document.createElement("a");
        // Check if it's an imported asset or a public file
        // Based on your folder structure, large brochures are in src/assets
        // But for web access, we usually serve them from public or via build imports
        // Since Certifications.tsx uses "/filename", I'll follow that pattern
        link.href = `/${brochure.fileName}`;

        if (action === "download") {
            link.download = brochure.fileName;
        } else {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const brochures = [
        {
            title: "Main Product Brochure",
            subtitle: "Complete uPVC Collection",
            description: "Our comprehensive guide featuring the full range of uPVC windows, doors, finishes, and technical specifications.",
            icon: BookOpen,
            fileName: "brochure.pdf",
            category: "General",
            size: "90 MB"
        },
        {
            title: "Uniframe Brochure",
            subtitle: "Premium Series",
            description: "Explore the Uniframe series - our elite range of windows designed for maximum performance and superior architectural aesthetics.",
            icon: ShieldCheck,
            fileName: "Uniframe Brochure - Final Version Updated (1).pdf",
            category: "Premium",
            size: "16 MB"
        },
        {
            title: "Soffit Mini Brochure",
            subtitle: "Finishing Solutions",
            description: "Detailed information on our uPVC Soffit systems for both interior and exterior architectural finishing.",
            icon: FileText,
            fileName: "SOFFIT_Mini Brochure.pdf",
            category: "Technical",
            size: "3 MB"
        }
    ];

    return (
        <>
            <Helmet>
                <title>Download Brochures | New Verticals</title>
                <meta name="description" content="Download New Verticals product brochures. Explore our premium uPVC and Aluminium window and door collections." />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Header />

                <main className="pt-40 pb-20">
                    <section className="container mx-auto px-4 mb-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-3xl mx-auto"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                                Digital Catalogues
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Product Brochures
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Explore our full range of products and technical details. Our brochures provide in-depth information to help you choose the best solutions for your space.
                            </p>
                        </motion.div>
                    </section>

                    <section className="container mx-auto px-4">
                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {brochures.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-card p-8 rounded-3xl shadow-card border border-border group hover:shadow-hover transition-all flex flex-col h-full"
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <item.icon className="h-7 w-7 text-primary" />
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full mb-1">
                                                {item.category}
                                            </span>
                                            <span className="text-[10px] text-muted-foreground font-medium">
                                                PDF • {item.size}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold mb-1 text-foreground">{item.title}</h3>
                                    <p className="text-primary font-medium text-sm mb-4">{item.subtitle}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-col gap-3 mt-auto">
                                        <Button
                                            variant="outline"
                                            className="w-full rounded-xl border-primary/20 hover:bg-primary/5"
                                            onClick={() => handleAction(item, "view")}
                                        >
                                            <ExternalLink className="mr-2 h-4 w-4" />
                                            View Online
                                        </Button>
                                        <Button
                                            className="w-full gradient-primary text-white rounded-xl shadow-soft"
                                            onClick={() => handleAction(item, "download")}
                                        >
                                            <Download className="mr-2 h-4 w-4" />
                                            Download
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default Brochures;
