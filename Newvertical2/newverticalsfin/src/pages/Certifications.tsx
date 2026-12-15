import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Award, Shield, FileCheck, Download, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DownloadAuthModal from "@/components/DownloadAuthModal";

const Certifications = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCert, setSelectedCert] = useState<{ fileName: string; title: string } | null>(null);
    const [pendingAction, setPendingAction] = useState<"view" | "download" | null>(null);

    const handleAction = (cert: { fileName: string; title: string }, action: "view" | "download") => {
        setSelectedCert(cert);
        setPendingAction(action);
        setIsModalOpen(true);
    };

    const handleSuccess = () => {
        setIsModalOpen(false);
        if (selectedCert && pendingAction) {
            const link = document.createElement("a");
            link.href = `/${selectedCert.fileName}`;
            if (pendingAction === "download") {
                link.download = selectedCert.fileName;
            } else {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
        setPendingAction(null);
    };

    const certs = [
        {
            title: "Weathering Test Results",
            subtitle: "22000 Hours Tested",
            description: "Official report detailing the 22,000 hours weathering test result, proving extreme UV resistance and profile stability.",
            icon: Award,
            fileName: "22000 Hours Weathering result.pdf",
            category: "Technical"
        },
        {
            title: "Warranty Certificate",
            subtitle: "New Verticals Protection",
            description: "Official warranty document covering uPVC profile performance, discoloration protection, and hardware operational life.",
            icon: Shield,
            fileName: "Osaka warranty certificate.pdf",
            category: "Warranty"
        },
        {
            title: "PWD Approval",
            subtitle: "Product Approval Certificate",
            description: "Official Prominance PWD Product Approval Certificate, certifying our products for government and high-quality projects.",
            icon: FileCheck,
            fileName: "Prominance - PWD Product  Approval Certificate.pdf",
            category: "Accreditation"
        },
        {
            title: "Quality Accreditations",
            subtitle: "Global Standards",
            description: "Comprehensive document detailing our quality standards, warranty terms, and national/international accreditations.",
            icon: CheckCircle,
            fileName: "Warranty & Accreditations.pdf",
            category: "Corporate"
        },
        {
            title: "New Verticals - Warranty",
            subtitle: "Extended Protection",
            description: "Detailed warranty certificate from New Verticals, providing comprehensive coverage for our premium uPVC installations.",
            icon: Shield,
            fileName: "new verticals  - Warranty certificate.pdf",
            category: "Warranty"
        },
        {
            title: "Authorized Partner",
            subtitle: "Verification Certificate",
            description: "Official authorized certificate for New Verticals, validating our status as a trusted and certified premium partner.",
            icon: Award,
            fileName: "new verticals  - authorized certificate.pdf",
            category: "Corporate"
        }
    ];

    return (
        <>
            <Helmet>
                <title>Certifications & Warranty | New Verticals</title>
                <meta name="description" content="View and download New Verticals official certifications, warranty documents, and accreditations. Our commitment to quality and transparency." />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Header />

                <main className="pt-40 pb-20">
                    {/* Hero Section */}
                    <section className="container mx-auto px-4 mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center max-w-3xl mx-auto"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                                Quality Assurance
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                                Certifications & Accreditations
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                At New Verticals, we believe in complete transparency. Our products undergo rigorous testing and meet the highest global standards for durability, safety, and performance.
                            </p>
                        </motion.div>
                    </section>

                    {/* Grid Section */}
                    <section className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {certs.map((cert, idx) => (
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
                                            <cert.icon className="h-7 w-7 text-primary" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                                            {cert.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-1 text-foreground">{cert.title}</h3>
                                    <p className="text-primary font-medium text-sm mb-4">{cert.subtitle}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                                        {cert.description}
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                                        <Button
                                            variant="outline"
                                            className="flex-1 rounded-xl border-primary/20 hover:bg-primary/5 group/btn overflow-hidden"
                                            onClick={() => handleAction(cert, "view")}
                                        >
                                            <ExternalLink className="mr-2 h-4 w-4" />
                                            View PDF
                                        </Button>
                                        <Button
                                            className="flex-1 gradient-primary text-white rounded-xl shadow-soft hover:opacity-90 transition-opacity [&_svg]:text-white"
                                            onClick={() => handleAction(cert, "download")}
                                        >
                                            <Download className="mr-2 h-4 w-4" />
                                            Download
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Trust Banner */}
                    <section className="container mx-auto px-4 mt-24">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="gradient-bg rounded-3xl p-10 md:p-16 text-center text-foreground border border-border/50"
                        >
                            <h2 className="text-3xl font-display font-bold mb-4">Committed to Excellence</h2>
                            <p className="max-w-2xl mx-auto mb-8 text-muted-foreground">
                                All our uPVC profiles are powered by Prominance, ensuring that you receive the highest ultraviolet stabilization and weather resistance in the market.
                            </p>
                            <div className="flex justify-center flex-wrap gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                                <p className="font-bold text-xl italic uppercase tracking-widest">ISO 9001:2015</p>
                                <p className="font-bold text-xl italic uppercase tracking-widest">SKZ Germany</p>
                                <p className="font-bold text-xl italic uppercase tracking-widest">BSI UK</p>
                            </div>
                        </motion.div>
                    </section>
                </main>

                <DownloadAuthModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={handleSuccess}
                    fileName={selectedCert?.title || ""}
                />

                <Footer />
            </div>
        </>
    );
};

export default Certifications;
