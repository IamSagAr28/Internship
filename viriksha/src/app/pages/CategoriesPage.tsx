import { ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router';
import { categories, getProductsByCategory } from '../../data/products';

export default function CategoriesPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-emerald-600 to-green-600 text-white py-20">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80"
                        alt="Agricultural fields"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-green-900/85 to-emerald-900/80" />
                </div>

                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-5xl font-bold mb-4">Product Categories</h1>
                    <p className="text-xl text-emerald-100">Explore our wide range of organic products</p>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category) => {
                        const categoryProducts = getProductsByCategory(category.id);
                        return (
                            <Link
                                key={category.id}
                                to={`/shop?category=${category.id}`}
                                className="group"
                            >
                                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                                    {/* Category Image */}
                                    <div className="relative overflow-hidden aspect-video">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                        {/* Icon Overlay */}
                                        <div className="absolute top-6 left-6">
                                            <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                                                {category.icon}
                                            </div>
                                        </div>

                                        {/* Product Count */}
                                        <div className="absolute bottom-6 right-6">
                                            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                                                <Package className="w-4 h-4 text-emerald-600" />
                                                <span className="font-bold text-gray-800">{categoryProducts.length} Products</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Category Info */}
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">
                                            {category.name}
                                        </h3>
                                        <p className="text-gray-600 mb-6">
                                            {category.description}
                                        </p>

                                        {/* View Products Button */}
                                        <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-4 transition-all duration-300">
                                            <span>View Products</span>
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="bg-gradient-to-r from-emerald-50 to-green-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Why Choose Our Organic Products?</h2>
                        <p className="text-xl text-gray-600">Quality, purity, and sustainability in every grain</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg">
                                ✓
                            </div>
                            <h3 className="font-bold text-xl mb-2">100% Organic</h3>
                            <p className="text-gray-600">Certified organic, no chemicals or pesticides</p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg">
                                🌱
                            </div>
                            <h3 className="font-bold text-xl mb-2">Farm Fresh</h3>
                            <p className="text-gray-600">Direct from farmers to your doorstep</p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg">
                                💚
                            </div>
                            <h3 className="font-bold text-xl mb-2">Chemical Free</h3>
                            <p className="text-gray-600">No preservatives, additives, or harmful substances</p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg">
                                🎯
                            </div>
                            <h3 className="font-bold text-xl mb-2">Quality Tested</h3>
                            <p className="text-gray-600">Rigorous quality checks at every step</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-16">
                <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl p-12 text-white text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Start Your Organic Journey?</h2>
                    <p className="text-xl text-emerald-100 mb-8">Browse our collection and experience the difference</p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-emerald-600 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                        <span>Browse All Products</span>
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
