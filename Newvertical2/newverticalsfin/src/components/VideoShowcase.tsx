import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface VideoCardProps {
    src: string;
    title: string;
    subtitle: string;
    limitSeconds: number;
}

const VideoCard = ({ src, title, subtitle, limitSeconds }: VideoCardProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleTimeUpdate = () => {
            if (video.currentTime >= limitSeconds) {
                video.currentTime = 0;
                video.play().catch(e => console.log("Video auto-play failed", e));
            }
        };

        video.addEventListener("timeupdate", handleTimeUpdate);
        return () => video.removeEventListener("timeupdate", handleTimeUpdate);
    }, [limitSeconds]);

    // Handle user interaction for autoplay policy
    const togglePlay = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
            } else {
                videoRef.current.pause();
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-2xl cursor-pointer"
            onClick={togglePlay}
        >
            <div className="aspect-video relative">
                <video
                    ref={videoRef}
                    src={src}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    autoPlay
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-500" />

                {/* Play Icon/Indicator */}
                {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/50">
                            <Play className="text-white w-6 h-6 fill-current" />
                        </div>
                    </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-end justify-between">
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider mb-2 border border-primary/20 backdrop-blur-sm">
                                Project Showcase
                            </span>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors duration-300 font-display">
                                {title}
                            </h3>
                            <p className="text-white/60 text-sm md:text-base font-medium">
                                {subtitle}
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                                <Play className="text-white w-5 h-5 fill-current" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const VideoShowcase = () => {
    return (
        <section id="video-showcase" className="py-24 relative overflow-hidden bg-background">
            {/* Background Orbs */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Visual Experience</span>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
                        Witness the <span className="text-gradient">Precision</span> In Every Project
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        See how we transform spaces with our premium uPVC solutions, combining aesthetic elegance with industrial strength.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    <VideoCard
                        src="/vedio1.mp4"
                        title="Modern Architecture Integration"
                        subtitle="Premium Casement Installation"
                        limitSeconds={50}
                    />
                    <VideoCard
                        src="/vedio2.mp4"
                        title="Manufacturing Excellence"
                        subtitle="Precision Engineering Process"
                        limitSeconds={130} // 2min 10sec
                    />
                </div>
            </div>
        </section>
    );
};

export default VideoShowcase;
