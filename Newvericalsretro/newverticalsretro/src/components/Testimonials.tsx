
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        name: "Veda kumari",
        content: "Got reference from friend upon her previous experience of Upvc windows, got installed on time, super happy with looks and operations, after some time writing this just to ensure the quality of the windows, locks and movements. The installation team were experienced explained patiently and cleaned place and made fillings to prevent leakages. Happy with the quality and service, team is truly supportive specially Mr. Sridhar was in touch all time whenever i called, Overall fully satisfied!! Happily recommended",
    },
    {
        name: "Lina Gokarn",
        content: "Due to a last min cancellation by the previous vendor, I found Prominence as I needed the window installations within a week. Had spoken to multiple vendors but the usual turn around time was 15-20 days but Prominence committed to deliver in a week and they did. The communication was swift and their work was too. It was a great experience. 100% recommended.",
    },
    {
        name: "Ranjit Nath",
        content: "I got the windows done from Prominence while renovating my flat. Happy with the quality and execution of the work. Delivery was on time (earlier than the commitment) and support during the installation was excellent in terms of addressing whatever concerns I have. The reason I preferred a brand to a local vendor is for quality and professional handling of the work and they didn't disappoint me. Thanks Sridhar and team.",
    },
    {
        name: "Sharad Goyal",
        content: "We have used Prominence uPVC profile and let me tell you, the quality of profile is excellent, it gives you a very rich look, may be better than Finesta if you compare the pricing. Fabrication done by new verticals is very fine and finesse is at different level. I've noticed that they do not do any shortcuts either in installation or in quality of any fabrication materials. Very happy with the quality of material and fabrication. Highly recommended.",
    },
    {
        name: "Mouli Easwar",
        content: "Highly impressed with the work of fixing upvc window for balcony & carried out meticulously by the team under guidance of Sri Sridhar. Quality of materials were good and the entire installation done smoothly as per the time scheduled assured. Good luck to the Prominence team.",
    },
    {
        name: "premavidya m",
        content: "Wonderful service experienced with prominence team. The representative understood our requirement and delivered on time. We are extremely happy with the work done. Happy to share with our known sources.",
    },
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [itemsPerPage, setItemsPerPage] = useState(3);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Responsive handle
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerPage(2);
            } else {
                setItemsPerPage(3);
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const totalPages = Math.ceil(testimonials.length / itemsPerPage);

    const nextPage = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % totalPages);
    }, [totalPages]);

    const prevPage = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + totalPages) % totalPages);
    }, [totalPages]);

    // Auto-slide logic
    useEffect(() => {
        if (!isPaused) {
            timerRef.current = setInterval(nextPage, 5000);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [nextPage, isPaused]);

    // Transition variants
    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 100 : -100,
            opacity: 0,
        }),
    };

    const visibleTestimonials = testimonials.slice(
        activeIndex * itemsPerPage,
        (activeIndex + 1) * itemsPerPage
    );

    return (
        <section id="testimonials" className="py-24 bg-primary/5 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
                    >
                        What Our Customers Say
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        We take pride in our service and quality. Here are some real reviews from our happy clients in Bangalore.
                    </motion.p>
                </div>

                <div
                    className="relative px-4 md:px-12"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="flex justify-center">
                        <AnimatePresence mode="wait" custom={1}>
                            <motion.div
                                key={activeIndex}
                                custom={1}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.5 },
                                    ease: [0.4, 0, 0.2, 1] // Custom cubic-bezier for premium feel
                                }}
                                className="grid gap-8 w-full"
                                style={{
                                    gridTemplateColumns: `repeat(${itemsPerPage}, minmax(0, 1fr))`
                                }}
                            >
                                {visibleTestimonials.map((testimonial, index) => (
                                    <div
                                        key={index}
                                        className="bg-card p-8 rounded-3xl shadow-card border border-border relative group hover:shadow-hover transition-all duration-300 h-full flex flex-col"
                                    >
                                        <Quote className="absolute top-6 right-8 h-8 w-8 text-primary/10 group-hover:text-primary/20 transition-colors" />

                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                            ))}
                                        </div>

                                        <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic flex-grow">
                                            "{testimonial.content}"
                                        </p>

                                        <div className="flex items-center gap-3 mt-auto">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-display font-bold text-foreground">{testimonial.name}</h4>
                                                <p className="text-xs text-muted-foreground">Certified Customer</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-0">
                        <button
                            onClick={prevPage}
                            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all pointer-events-auto shadow-sm"
                            aria-label="Previous page"
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>
                        <button
                            onClick={nextPage}
                            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all pointer-events-auto shadow-sm"
                            aria-label="Next page"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </div>
                </div>

                {/* Indicators Dots */}
                <div className="flex justify-center gap-2 mt-12">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === i
                                    ? "w-8 bg-primary"
                                    : "bg-primary/20 hover:bg-primary/40"
                                }`}
                            aria-label={`Go to page ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
