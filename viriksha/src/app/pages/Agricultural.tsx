import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

const products = [
    {
        name: 'Rice Varieties',
        items: ['Rajamudi Rice', 'Basmati Rice', 'Traditional Heritage Rice', 'Organic Brown Rice'],
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
        description: 'Premium quality heritage and organic rice varieties sourced from sustainable farms.'
    },
    {
        name: 'Fruits & Vegetables',
        items: ['Mangoes', 'Seasonal Fruits', 'Fresh Vegetables', 'Organic Produce'],
        image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=800&q=80',
        description: 'Fresh seasonal fruits and vegetables from mango orchards and organic farms.'
    },
    {
        name: 'Millets & Cereals',
        items: ['Foxtail Millet', 'Pearl Millet', 'Finger Millet', 'Organic Cereals'],
        image: 'https://images.unsplash.com/photo-1607672632458-9eb56696346b?w=800&q=80',
        description: 'Nutrient-rich millets and cereals for healthy living.'
    },
    {
        name: 'Spices',
        items: ['Turmeric', 'Cardamom', 'Black Pepper', 'Traditional Spices'],
        image: 'https://images.unsplash.com/photo-1596040033229-a0b8f3fd6f2c?w=800&q=80',
        description: 'Authentic Indian spices with rich aroma and quality.'
    },
    {
        name: 'Oils & Sweeteners',
        items: ['Coconut Oil', 'Sesame Oil', 'Jaggery', 'Natural Honey'],
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80',
        description: 'Pure and natural oils and sweeteners for healthy cooking.'
    },
    {
        name: 'Dry Fruits & Nuts',
        items: ['Almonds', 'Cashews', 'Raisins', 'Mixed Dry Fruits'],
        image: 'https://images.unsplash.com/photo-1508736793122-f516e3ba5569?w=800&q=80',
        description: 'Premium quality dry fruits and nuts for nutritious snacking.'
    }
];

export default function Agricultural() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section id="agricultural" className="relative min-h-screen flex items-center overflow-hidden pt-32">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80"
                        alt="Agricultural fields"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/40 via-green-900/30 to-emerald-800/20" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-emerald-200 mb-8 font-semibold transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        Back to Home
                    </Link>

                    <div className="max-w-4xl">
                        <div className="inline-block px-4 py-2 glass backdrop-blur-md text-white rounded-full text-sm font-semibold mb-6 border border-white/20">
                            Agricultural Products
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-green-300">Agricultural</span> Products
                        </h1>
                        <p className="text-xl text-gray-100 leading-relaxed mb-8">
                            We source the finest agricultural products from across India. Our range includes premium rice varieties,
                            fresh fruits and vegetables, nutritious millets and cereals, authentic spices, natural oils, sweeteners, and dry fruits.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 text-white">
                                <CheckCircle className="w-5 h-5 text-emerald-300" />
                                <span className="font-medium">100% Organic</span>
                            </div>
                            <div className="flex items-center gap-2 text-white">
                                <CheckCircle className="w-5 h-5 text-emerald-300" />
                                <span className="font-medium">Farm Direct</span>
                            </div>
                            <div className="flex items-center gap-2 text-white">
                                <CheckCircle className="w-5 h-5 text-emerald-300" />
                                <span className="font-medium">Quality Assured</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all duration-500"
                                style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards` }}
                            >
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </div>

                                <div className="p-8">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-emerald-700 transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        {product.description}
                                    </p>

                                    <ul className="space-y-2">
                                        {product.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-700">
                                                <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Interested in Our Agricultural Products?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Contact us to learn more about our products, pricing, and bulk orders.
                    </p>
                    <Link
                        to="/#contact"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-white text-emerald-700 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg hover:scale-105"
                    >
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
