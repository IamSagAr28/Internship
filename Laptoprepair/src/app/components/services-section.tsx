import { motion } from 'motion/react';
import { Monitor, Battery, Keyboard, Droplet, Settings, Cpu, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Screen Repair',
    description: 'Professional screen replacement for cracked or damaged displays with premium quality parts',
    image: 'https://images.unsplash.com/photo-1690264373341-62215f39bcb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBsYXB0b3AlMjBzY3JlZW58ZW58MXx8fHwxNzY4NTQ2MjIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Battery,
    title: 'Battery Replacement',
    description: 'Extend your laptop life with genuine battery replacements and performance optimization',
    image: 'https://images.unsplash.com/photo-1596302332910-07f3ac264d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBiYXR0ZXJ5JTIwcmVwbGFjZW1lbnR8ZW58MXx8fHwxNzY4NTQ2MjIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Keyboard,
    title: 'Keyboard Repair',
    description: 'Fix sticky or broken keys, complete keyboard replacement with fast turnaround time',
    image: 'https://images.unsplash.com/photo-1544281679-217d523b0af6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBrZXlib2FyZCUyMHJlcGFpcnxlbnwxfHx8fDE3Njg1NDYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Droplet,
    title: 'Water Damage',
    description: 'Emergency water damage repair and component recovery with 24/7 service availability',
    image: 'https://images.unsplash.com/photo-1645275004957-47d6e1d8e180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGRhbWFnZWQlMjBsYXB0b3B8ZW58MXx8fHwxNzY4NTQ2MjIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Settings,
    title: 'Software Issues',
    description: 'OS installation, virus removal, and comprehensive software troubleshooting services',
    image: 'https://images.unsplash.com/photo-1758780690553-8bc703fabca6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBzb2Z0d2FyZSUyMHVwZGF0ZXxlbnwxfHx8fDE3Njg1NDYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Cpu,
    title: 'Hardware Upgrade',
    description: 'RAM, SSD, and component upgrades for enhanced performance and speed',
    image: 'https://images.unsplash.com/photo-1721332154191-ba5f1534266e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBoYXJkd2FyZSUyMHVwZ3JhZGV8ZW58MXx8fHwxNzY4NTQ2MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      {/* Background Image - Optimized */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjByZXBhaXJ8ZW58MXx8fHwxNjg1NDYyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Technical repair"
          className="w-full h-full object-cover opacity-5"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/95 to-gray-950" />
      </div>

      {/* Background Blobs - Optimized */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter">
            Our <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Professional laptop repair solutions delivered with technical mastery and precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white/5 backdrop-blur-lg rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all will-change-transform"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-5 rounded-2xl shadow-xl transition-transform group-hover:scale-110">
                  <service.icon className="text-white" size={32} />
                </div>
              </div>

              <div className="p-10">
                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-8 group-hover:text-gray-200 transition-colors text-lg">
                  {service.description}
                </p>
                <div className="flex items-center gap-3 text-blue-400 font-black uppercase tracking-widest text-sm transition-transform group-hover:translate-x-2">
                  Explore Service
                  <ArrowRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-24">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-14 py-6 rounded-full font-black text-xl shadow-2xl transition-all relative overflow-hidden group uppercase tracking-widest"
          >
            <span className="relative z-10">See All Capabilities</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
