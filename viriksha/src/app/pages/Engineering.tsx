import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

const products = [
    {
        name: 'Aerospace & Defense',
        items: ['Aircraft Design', 'Structural Engineering', 'CAD Services', 'CAE Analysis', 'Spare Parts Supply'],
        image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80',
        description: 'Comprehensive aerospace engineering services including design, development, and spare parts.'
    },
    {
        name: 'Automotive Solutions',
        items: ['Commercial Vehicle Design', 'Automotive Engineering', 'Technical Consulting', 'Quality Assurance'],
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
        description: 'Advanced automotive solutions for commercial vehicles and industrial applications.'
    },
    {
        name: 'Lubricants & Oils',
        items: ['Industrial Lubricants', 'Automotive Oils', 'Greases', 'Specialty Fluids'],
        image: 'https://images.unsplash.com/photo-1599951753723-5c7d8f8bc40a?w=800&q=80',
        description: 'High-performance lubricants and oils for automotive and industrial use.'
    },
    {
        name: 'Industrial Machinery',
        items: ['Technical Equipment', 'Manufacturing Tools', 'Industrial Parts', 'Maintenance Solutions'],
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
        description: 'Import and export of industrial machinery and technical equipment.'
    },
    {
        name: 'CAD/CAE Services',
        items: ['3D Modeling', 'Structural Analysis', 'Design Optimization', 'Engineering Simulation'],
        image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=80',
        description: 'Professional CAD and CAE services for engineering projects.'
    },
    {
        name: 'Technical Consulting',
        items: ['Engineering Advice', 'Project Planning', 'Quality Control', 'Technical Support'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        description: 'Expert technical consulting services for engineering projects and operations.'
    }
];

export default function Engineering() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section id="engineering" className="relative min-h-screen flex items-center overflow-hidden pt-32">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1920&q=80"
                        alt="Engineering solutions"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/20" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Column - Text Content */}
                        <div className="max-w-3xl">
                            <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-blue-200 mb-8 font-semibold transition-colors">
                                <ArrowLeft className="w-5 h-5" />
                                Back to Home
                            </Link>

                            <div className="inline-block px-4 py-2 glass backdrop-blur-md text-white rounded-full text-sm font-semibold mb-6 border border-white/20">
                                Engineering & Consulting
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                                Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">Engineering</span> Solutions
                            </h1>
                            <p className="text-xl text-gray-100 leading-relaxed mb-8">
                                We provide comprehensive engineering services across aerospace, defense, and automotive sectors.
                                Our expertise includes design, development, CAD/CAE services, and supply of technical equipment and spare parts.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-blue-300" />
                                    <span className="font-medium">Expert Engineers</span>
                                </div>
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-blue-300" />
                                    <span className="font-medium">Advanced Technology</span>
                                </div>
                                <div className="flex items-center gap-2 text-white">
                                    <CheckCircle className="w-5 h-5 text-blue-300" />
                                    <span className="font-medium">Global Standards</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Image Grid */}
                        <div className="relative hidden lg:block" style={{ animation: 'fadeInUp 0.8s ease-out 0.8s backwards' }}>
                            <div className="grid grid-cols-2 gap-6">
                                {/* Top Left - Aerospace */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80"
                                        alt="Aerospace engineering"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Aerospace & Defense
                                    </div>
                                </div>

                                {/* Top Right - Automotive */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group mt-8 shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80"
                                        alt="Automotive engineering"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Automotive Solutions
                                    </div>
                                </div>

                                {/* Bottom Left - CAD/CAE */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=600&q=80"
                                        alt="CAD CAE services"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        CAD/CAE Services
                                    </div>
                                </div>

                                {/* Bottom Right - Industrial */}
                                <div className="relative h-64 rounded-3xl overflow-hidden group mt-8 shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80"
                                        alt="Industrial machinery"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
                                        Industrial Machinery
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Element */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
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
                                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-500"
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
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-blue-700 transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        {product.description}
                                    </p>

                                    <ul className="space-y-2">
                                        {product.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-700">
                                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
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
            <section className="py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Need Engineering Solutions?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Contact our engineering team to discuss your project requirements and technical needs.
                    </p>
                    <Link
                        to="/#contact"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-700 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg hover:scale-105"
                    >
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
