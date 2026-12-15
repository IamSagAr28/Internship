import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Shield, Award, Settings, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-home.jpg";
import prominanceLogo from "@/assets/prominance-logo.png";
import { Link } from "react-router-dom";

const AboutPage = () => {
    const highlights = [
        "Modern manufacturing with automated machinery",
        "High-quality, UV & weather resistant products",
        "20 years warranty on uPVC profiles (discoloration)",
        "5 years warranty on hardware & operational",
        "Best-in-class automated machinery",
        "Customizable designs & finishes",
    ];

    const values = [
        {
            title: "Quality First",
            description: "We use only the best materials and automated machinery to ensure each product meets the highest standards.",
            icon: Award,
        },
        {
            title: "Customer Delight",
            description: "Our vision is to provide customer delight with high-quality, UV and weather resistant uPVC solutions.",
            icon: Users,
        },
        {
            title: "Modern Manufacturing",
            description: "Best-in-class automated machinery ensures precision and consistency in every window we produce.",
            icon: Settings,
        },
        {
            title: "Long-term Warranty",
            description: "20 years warranty on profiles for discoloration, 5 years hardware & operational warranty.",
            icon: Shield,
        },
    ];

    const journey = [
        {
            year: "2015",
            title: "Company Founded",
            description: "Started with modern manufacturing technology.",
        },
        {
            year: "2017",
            title: "1000+ Installations",
            description: "Expanded across Bangalore.",
        },
        {
            year: "2020",
            title: "State-of-the-Art Factory",
            description: "New facility at Anekal.",
        },
    ];

    const whyChooseUs = [
        "20 years warranty on UPVC profiles for discoloration",
        "5 years warranty on all hardware & operational components",
        "State-of-the-art manufacturing facility",
        "Professional installation by trained technicians",
        "Custom sizes and designs available",
        "After-sales service and support",
        "Competitive pricing with premium quality",
        "Serving Bangalore and all of Karnataka",
    ];

    return (
        <>
            <Helmet>
                <title>About Us | New Verticals</title>
                <meta name="description" content="Learn about New Verticals, our journey since 2015, our values, and why we are the preferred choice for uPVC windows and doors in Bangalore." />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Header />

                <main className="pt-32 pb-20">
                    {/* Hero Section / Initial About */}
                    <section className="container mx-auto px-4 mb-24">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            {/* Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="relative">
                                    <img
                                        src={aboutImage}
                                        alt="Beautiful home with uPVC windows"
                                        className="rounded-3xl shadow-card w-full h-[500px] object-cover"
                                    />
                                    <div className="absolute -bottom-8 -right-8 p-6 bg-card rounded-2xl shadow-hover border border-border hidden md:block">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center">
                                                <span className="text-2xl font-display font-bold text-foreground">10+</span>
                                            </div>
                                            <div>
                                                <p className="font-display font-bold text-xl text-foreground">Years</p>
                                                <p className="text-muted-foreground text-sm">of Excellence</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Content */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                                    About New Verticals
                                </span>
                                <div className="flex flex-wrap items-center gap-6 mb-6">
                                    <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                                        Auth. Fabricator of Prominance uPVC
                                    </h1>
                                    <img
                                        src={prominanceLogo}
                                        alt="Prominance"
                                        className="h-12 md:h-16 w-auto object-contain"
                                    />
                                </div>
                                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                                    We started in 2015 with modern manufacturing technology and best-in-class automated machinery. Our vision is to provide customer delight through high-quality, UV resistant and weather resistant uPVC Windows and Doors.
                                </p>
                                <p className="text-muted-foreground mb-8 leading-relaxed">
                                    We are committed to delivering premium quality products with complete 20 years warranty on uPVC Profiles (for discoloration), 5 years warranty on Hardware components, and 5 years operational warranty.
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                                    {highlights.map((item, index) => (
                                        <div key={item} className="flex items-start gap-3">
                                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span className="text-foreground text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Our Values Section */}
                    <section className="bg-primary/5 py-24 mb-24">
                        <div className="container mx-auto px-4">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Our Values</h2>
                                <p className="text-muted-foreground max-w-2xl mx-auto">
                                    These core principles guide everything we do at NewVerticals.
                                </p>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {values.map((value, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-card p-8 rounded-2xl shadow-card border border-border text-center group hover:shadow-hover transition-all"
                                    >
                                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                                            <value.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {value.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Our Journey Section */}
                    <section className="container mx-auto px-4 mb-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Our Journey</h2>
                        </div>
                        <div className="relative max-w-4xl mx-auto">
                            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />
                            <div className="space-y-12">
                                {journey.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        className={`flex flex-col md:flex-row items-center ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                                    >
                                        <div className="md:w-1/2" />
                                        <div className="relative z-10 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-soft border-4 border-background">
                                            <Calendar className="h-4 w-4 text-white" />
                                        </div>
                                        <div className="md:w-1/2 p-6">
                                            <div className={`bg-card p-6 rounded-2xl shadow-card border border-border ${idx % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                                                <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-3">
                                                    {item.year}
                                                </span>
                                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                                <p className="text-muted-foreground text-sm">{item.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Why Choose Us Section */}
                    <section className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-12">Why Choose NewVerticals?</h2>
                        <div className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-3xl shadow-card border border-border text-left">
                            <div className="grid md:grid-cols-1 gap-4 mb-10">
                                {whyChooseUs.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4">
                                        <CheckCircle className="h-6 w-6 text-primary shrink-0" />
                                        <span className="text-foreground md:text-lg">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="text-center">
                                <Link to="/#contact">
                                    <Button className="gradient-primary text-foreground font-semibold px-8 py-6 text-lg shadow-soft hover:shadow-hover transition-all">
                                        Get in Touch
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default AboutPage;
