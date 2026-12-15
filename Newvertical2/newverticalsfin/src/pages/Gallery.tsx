import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X, ZoomIn } from "lucide-react";

// Use Vite's import.meta.glob to dynamically import all images from the gallery folder
const galleryImages = import.meta.glob('@/assets/gallery/*.{png,jpg,jpeg,webp}', { eager: true });

const Gallery = () => {
    const [images, setImages] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        // Extract image paths/modules
        const loadedImages = Object.values(galleryImages).map((mod: any) => mod.default);
        setImages(loadedImages);
    }, []);

    return (
        <>
            <Helmet>
                <title>Gallery | New Verticals</title>
                <meta name="description" content="View our latest work and product installations." />
            </Helmet>

            <div className="min-h-screen bg-background">
                <Header />

                <main className="pt-40 pb-20">
                    <section className="bg-primary/5 py-16 mb-16">
                        <div className="container mx-auto px-4 text-center">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-5xl font-bold font-display text-foreground mb-6"
                            >
                                Our Gallery
                            </motion.h1>
                            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                                Explore our collection of premium uPVC window and door installations.
                            </p>
                        </div>
                    </section>

                    <div className="container mx-auto px-4">
                        {images.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-muted-foreground">No images found in src/assets/gallery folder.</p>
                                <p className="text-sm text-muted-foreground mt-2">Please add your photos to this folder to see them here.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {images.map((src, index) => (
                                    <Dialog key={index}>
                                        <DialogTrigger asChild>
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                                className="group relative cursor-pointer overflow-hidden rounded-xl bg-muted aspect-[4/3] border border-border/50"
                                                onClick={() => setSelectedImage(src)}
                                            >
                                                <img
                                                    src={src}
                                                    alt={`Gallery image ${index + 1}`}
                                                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                    <ZoomIn className="text-white w-8 h-8 drop-shadow-md" />
                                                </div>
                                            </motion.div>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-5xl bg-transparent border-none shadow-none p-0 text-white flex items-center justify-center h-[90vh]">
                                            <div className="relative w-full h-full flex items-center justify-center">
                                                <img
                                                    src={src}
                                                    alt="Full view"
                                                    className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
                                                />
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                ))}
                            </div>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default Gallery;
