/**
 * DevoteeFeedback — Server Component
 * Responsive testimonial grid: 3 desktop | 2 tablet | 1 mobile
 * Uses existing card-stagger CSS classes for staggered animation
 */

const TESTIMONIALS = [
    {
        name: "Rajesh Sharma",
        city: "Pune",
        avatar: "🙏",
        rating: 5,
        quote:
            "Pandit Ji performed Kaal Sarp Dosh Puja for our entire family at Trimbakeshwar. The rituals were done with proper Vedic Shastrokta vidhi. Within weeks we noticed positive changes. Highly recommended for Nashik Pandit Ji services!",
    },
    {
        name: "Priya Kulkarni",
        city: "Mumbai",
        avatar: "🌸",
        rating: 5,
        quote:
            "Booked Narayan Nagbali Puja through WhatsApp — the booking process was smooth and Pandit Ji was very knowledgeable and patient. Trimbakeshwar puja experience was truly spiritual and authentic.",
    },
    {
        name: "Suresh Patil",
        city: "Nashik",
        avatar: "🕉️",
        rating: 5,
        quote:
            "We had Rudrabhishek done for our family. Pandit Ji explained every step of the Sarva Dosh Nivaran ritual beautifully. A very genuine and experienced priest. Will visit Trimbakeshwar again for more pujas.",
    },
];

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: count }).map((_, i) => (
                <span key={i} className="text-[#D4A017] text-base" aria-hidden="true">★</span>
            ))}
        </div>
    );
}

const STAGGER_CLASSES = ["card-stagger card-stagger-1", "card-stagger card-stagger-2", "card-stagger card-stagger-3"];

export default function DevoteeFeedback() {
    return (
        <section
            className="bg-white py-16 sm:py-20"
            aria-label="Devotee Reviews for Pandit Ji Trimbakeshwar"
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="text-center mb-12">
                    <p className="text-[#FF6B00] font-semibold tracking-widest text-xs uppercase mb-3">
                        ⭐ Verified Reviews
                    </p>
                    <h2 className="font-serif font-extrabold text-[#8B1A1A] text-3xl sm:text-4xl section-title">
                        What Devotees Say About Pandit Ji
                    </h2>
                    <p className="text-gray-500 mt-8 max-w-xl mx-auto text-sm sm:text-base">
                        Thousands of devotees have experienced authentic Vedic puja services at
                        Trimbakeshwar Jyotirlinga with our experienced Pandit Ji.
                    </p>
                </div>

                {/* Cards grid: 1→2→3 columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {TESTIMONIALS.map((t, i) => (
                        <article
                            key={t.name}
                            className={`${STAGGER_CLASSES[i]} service-card bg-white border border-orange-100 rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col gap-4`}
                            aria-label={`Review by ${t.name} from ${t.city}`}
                        >
                            {/* Rating */}
                            <StarRating count={t.rating} />

                            {/* Quote */}
                            <blockquote className="text-gray-600 text-sm sm:text-base leading-relaxed flex-1">
                                &ldquo;{t.quote}&rdquo;
                            </blockquote>

                            {/* Reviewer */}
                            <div className="flex items-center gap-3 pt-2 border-t border-orange-50">
                                <div
                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 border border-orange-200 flex items-center justify-center text-lg flex-shrink-0"
                                    aria-hidden="true"
                                >
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                                    <p className="text-gray-400 text-xs">📍 {t.city}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
