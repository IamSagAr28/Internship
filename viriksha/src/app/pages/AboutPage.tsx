import { Heart, Leaf, Shield, Users, Award, TrendingUp } from 'lucide-react';

export default function AboutPage() {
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

                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-5xl font-bold mb-4">About Viriksha</h1>
                    <p className="text-xl text-emerald-100">Where Tradition Meets Purity</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-green-600 mx-auto mb-8" />
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            <strong className="text-emerald-600">Viriksha</strong> - meaning "tree" in Sanskrit - represents life, growth, and nourishment.
                            Just as a tree provides shelter, sustenance, and oxygen to countless beings, we strive to bring you the purest,
                            most nutritious organic foods that nourish your body and soul.
                        </p>

                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            Founded with a vision to make authentic organic foods accessible to everyone, we work directly with certified
                            organic farmers across India. Our mission is to preserve traditional farming methods while ensuring sustainable
                            practices that benefit both the environment and farming communities.
                        </p>

                        <p className="text-gray-700 text-lg leading-relaxed">
                            Every grain of rice, every drop of oil, and every pulse we offer comes with a story - a story of dedication,
                            purity, and the timeless wisdom of organic farming. We believe in complete transparency, from farm to table,
                            ensuring you receive nothing but the best nature has to offer.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="bg-gradient-to-r from-emerald-50 to-green-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-xl text-gray-600">What drives us every day</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                            <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Leaf className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">100% Organic</h3>
                            <p className="text-gray-600">
                                No compromises. Every product is certified organic, free from chemicals, pesticides, and harmful additives.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                            <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Heart className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Farmer First</h3>
                            <p className="text-gray-600">
                                We ensure fair prices and sustainable livelihoods for our farmers, empowering rural communities.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                            <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Shield className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Quality Assured</h3>
                            <p className="text-gray-600">
                                Rigorous quality checks at every stage ensure you receive only the finest organic products.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Organic */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Why Choose Organic?</h2>
                        <p className="text-xl text-gray-600">The benefits of going organic</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Award className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Higher Nutritional Value</h3>
                                <p className="text-gray-600">
                                    Organic foods contain higher levels of vitamins, minerals, and antioxidants compared to conventionally grown produce.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">No Harmful Chemicals</h3>
                                <p className="text-gray-600">
                                    Free from synthetic pesticides, herbicides, and chemical fertilizers that can harm your health.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Leaf className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Environmental Sustainability</h3>
                                <p className="text-gray-600">
                                    Organic farming preserves soil health, conserves water, and reduces pollution for a healthier planet.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Better Taste & Quality</h3>
                                <p className="text-gray-600">
                                    Organic foods are often fresher and taste better due to natural growing methods and careful handling.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <Users className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Supports Local Farmers</h3>
                                <p className="text-gray-600">
                                    Buying organic supports small-scale farmers and helps preserve traditional farming knowledge.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Long-term Health Benefits</h3>
                                <p className="text-gray-600">
                                    Regular consumption of organic foods can reduce the risk of chronic diseases and improve overall well-being.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-gradient-to-r from-emerald-600 to-green-600 text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold mb-2">100%</div>
                            <div className="text-emerald-100">Organic Certified</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">50K+</div>
                            <div className="text-emerald-100">Happy Customers</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">500+</div>
                            <div className="text-emerald-100">Partner Farmers</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">50+</div>
                            <div className="text-emerald-100">Product Varieties</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Promise */}
            <section className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">Our Promise to You</h2>
                    <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl p-12">
                        <p className="text-xl text-gray-700 leading-relaxed">
                            We promise to deliver only 100% certified organic products, sourced directly from trusted farmers.
                            Every product undergoes rigorous quality checks, and we maintain complete transparency in our sourcing
                            and processing. Your health and trust are our top priorities, and we're committed to providing you
                            with the purest, most nutritious organic foods - <em className="text-emerald-600 font-semibold">A story in every grain.</em>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
