import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

const products = [
    {
        name: 'Linen Apparels',
        items: ['Belgian Flax Linen', 'Irish Flax Linen', 'Classic Design Clothing', 'Premium Comfort Wear'],
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
        description: 'Supreme comfort and elegance with Belgian & Irish flax linen clothing.'
    },
    {
        name: 'Cotton Clothing',
        items: ['Premium Cotton', 'Soft as Butter', 'Ethical Sourcing', 'Conscious Fashion'],
        image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
        description: 'Premium quality cotton apparels that are soft, comfortable, and ethically sourced.'
    },
    {
        name: 'Khadi Fabrics',
        items: ['Hand-spun Khadi', 'Hand-woven Textiles', 'Hand-dyed Fabrics', 'Hand-printed Designs'],
        image: 'https://images.unsplash.com/photo-1610460773196-ce0c34a8b6c0?w=800&q=80',
        description: 'India\'s signature fabric - handcrafted with traditional techniques and authentic craftsmanship.'
    },
    {
        name: 'Traditional Wear',
        items: ['Ethnic Clothing', 'Handloom Sarees', 'Traditional Kurtas', 'Cultural Attire'],
        image: 'https://images.unsplash.com/photo-1610375229632-c62f3a3d86e9?w=800&q=80',
        description: 'Beautiful traditional Indian wear crafted with care and authenticity.'
    },
    {
        name: 'Natural Dyes',
        items: ['Plant-based Dyes', 'Eco-friendly Colors', 'Chemical-free Process', 'Sustainable Fashion'],
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea1c04e3?w=800&q=80',
        description: 'Naturally dyed fabrics using traditional eco-friendly techniques.'
    },
    {
        name: 'Custom Textiles',
        items: ['Made-to-order', 'Custom Designs', 'Bulk Orders', 'Corporate Uniforms'],
        image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
        description: 'Customized textile solutions for businesses and individual requirements.'
    }
];

export default function Textile() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section id="textile" className="relative min-h-screen flex items-center overflow-hidden pt-32">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1920&q=80"
                        alt="Textile fabrics"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-900/50 via-cyan-900/40 to-blue-900/30" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Column - Text Content */}
                        <div className="max-w-3xl">
                            <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-teal-200 mb-8 font-semibold transition-colors">
                                <ArrowLeft className="w-5 h-5" />
                                Back to Home
                            </Link>

                            <div className="inline-block px-4 py-2 glass backdrop-blur-md text-white rounded-full text-sm font-semibold mb-6 border border-white/20">
                                Textile & Apparels
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                                Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">Textile</span> & Apparels
                            </h1>
                            <p className="text-xl text-gray-100 leading-relaxed mb-8">
                                Discover our exquisite collection of premium linen, cotton, and Khadi fabrics. Each piece is handmade,
                                handcrafted, and hand-woven with traditional techniques, representing the finest of Indian textile heritage.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-teal-300" />
                                    <span className="font-medium">Handcrafted</span>
                                </div>
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-teal-300" />
                                    <span className="font-medium">Authentic Fabrics</span>
                                </div>
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-teal-300" />
                                    <span className="font-medium">Eco-Friendly</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Image Grid */}
                        <div className="relative hidden lg:block" style={{ animation: 'fadeInUp 0.8s ease-out 0.8s backwards' }}>
                            <div className="grid grid-cols-2 gap-6">
                                {/* Top Left - Linen */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80"
                                        alt="Linen fabrics"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Linen Apparels
                                    </div>
                                </div>

                                {/* Top Right - Cotton */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group mt-8 shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80"
                                        alt="Cotton clothing"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Cotton Clothing
                                    </div>
                                </div>

                                {/* Bottom Left - Khadi */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1610460773196-ce0c34a8b6c0?w=600&q=80"
                                        alt="Khadi fabrics"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Khadi Fabrics
                                    </div>
                                </div>

                                {/* Bottom Right - Traditional */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group mt-8 shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1610375229632-c62f3a3d86e9?w=600&q=80"
                                        alt="Traditional wear"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Traditional Wear
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Element */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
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
                                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-teal-200 hover:shadow-2xl transition-all duration-500"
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
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-teal-700 transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        {product.description}
                                    </p>

                                    <ul className="space-y-2">
                                        {product.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-700">
                                                <div className="w-1.5 h-1.5 bg-teal-600 rounded-full" />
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
            <section className="py-24 bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Looking for Quality Textiles?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Get in touch to explore our textile collection and discuss your requirements.
                    </p>
                    <Link
                        to="/#contact"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-white text-teal-700 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg hover:scale-105"
                    >
                        Contact Us
                    </Link>
                </div>
            </section>
        </div>
    );
}
