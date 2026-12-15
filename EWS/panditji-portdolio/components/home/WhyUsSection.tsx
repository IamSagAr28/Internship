const whyUs = [
    {
        icon: "🎓",
        title: "Vedic Certified",
        desc: "Shashtri degree in Sanskrit & Vedic Sciences. All rituals performed with proper Shastrokta vidhi.",
    },
    {
        icon: "📍",
        title: "At Sacred Jyotirlinga",
        desc: "Located at Trimbakeshwar — one of India's 12 Jyotirlingas. Every puja blessed with divine energy.",
    },
    {
        icon: "🕐",
        title: "Muhurat Expertise",
        desc: "Puja scheduled at the most auspicious Muhurat (time) for maximum spiritual and worldly benefit.",
    },
    {
        icon: "🏠",
        title: "Home Visits Available",
        desc: "Can conduct Griha Pravesh, Satyanarayan Puja, and other ceremonies at your residence in Nashik.",
    },
    {
        icon: "💬",
        title: "Hindi & Marathi Support",
        desc: "Full guidance and explanation in Hindi and Marathi so you understand every step of your puja.",
    },
    {
        icon: "✅",
        title: "Transparent Pricing",
        desc: "No hidden costs. Clear, upfront pricing for every puja service. Call or WhatsApp for a free quote.",
    },
];

export default function WhyUsSection() {
    return (
        <section className="py-16 bg-white" aria-label="Why Choose Us">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <p className="text-[#FF6B00] font-semibold text-sm tracking-widest uppercase mb-2">🌟 Our Promise</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] font-serif section-title">
                        Why Choose Our Pandit Ji?
                    </h2>
                    <p className="text-gray-500 mt-6 max-w-xl mx-auto">
                        Thousands of devotees trust us for authentic, peaceful, and spiritually enriching puja experiences in Trimbakeshwar.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {whyUs.map((item) => (
                        <div key={item.title} className="flex gap-4 p-5 rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-md transition-all bg-white group">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="font-bold text-[#8B1A1A] mb-1">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
