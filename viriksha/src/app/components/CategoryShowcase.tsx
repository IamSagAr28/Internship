import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/products';

export function CategoryShowcase() {
    // Show only first 6 categories
    const showcaseCategories = categories.slice(0, 6);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
                        <span>🌾</span>
                        <span>Product Categories</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl mb-6 tracking-tight font-bold">
                        Explore Our <span className="gradient-text">Organic Range</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        From traditional rice varieties to superfoods and cold-pressed oils
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {showcaseCategories.map((category, index) => (
                        <Link
                            key={category.id}
                            to="/categories"
                            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 aspect-[4/3] hover:scale-105 transition-transform duration-500"
                            style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards` }}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-110 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8">
                                {/* Icon */}
                                <div className="mb-4">
                                    <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl border border-white/20">
                                        {category.icon}
                                    </div>
                                </div>

                                {/* Text */}
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                                    {category.name}
                                </h3>
                                <p className="text-white/80 text-sm mb-4">
                                    {category.description}
                                </p>

                                {/* Arrow */}
                                <div className="flex items-center gap-2 text-emerald-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-sm">Explore Products</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <Link
                        to="/categories"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105"
                    >
                        <span>View All Categories</span>
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
