import { motion } from 'motion/react';
import { ImageComparison } from './ui/image-comparison';

const comparisons = [
  {
    before: 'https://images.unsplash.com/photo-1690264373341-62215f39bcb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBsYXB0b3AlMjBzY3JlZW58ZW58MXx8fHwxNzY4NTQ2MjIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    after: 'https://images.unsplash.com/photo-1758780690553-8bc703fabca6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBzb2Z0d2FyZSUyMHVwZGF0ZXxlbnwxfHx8fDE3Njg1NDYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Screen Replacement',
  },
  {
    before: 'https://images.unsplash.com/photo-1645275004957-47d6e1d8e180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGRhbWFnZWQlMjBsYXB0b3B8ZW58MXx8fHwxNzY4NTQ2MjIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    after: 'https://images.unsplash.com/photo-1709102884400-b50ca1a12bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjByZXBhaXIlMjB0ZWNobmljaWFufGVufDF8fHx8MTc2ODU0NjIyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Water Damage Recovery',
  },
  {
    before: 'https://images.unsplash.com/photo-1544281679-217d523b0af6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBrZXlib2FyZCUyMHJlcGFpcnxlbnwxfHx8fDE3Njg1NDYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    after: 'https://images.unsplash.com/photo-1721332154191-ba5f1534266e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBoYXJkd2FyZSUyMHVwZ3JhZGV8ZW58MXx8fHwxNzY4NTQ2MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Complete Restoration',
  },
];

export function BeforeAfterGallery() {
  return (
    <section id="gallery" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMHJlcGFpciUyMHRvb2xzfGVufDF8fHx8MTc2ODU0NjIyNHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tech repair tools"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/90 to-gray-950" />
      </div>

      {/* Vibrant Animated Background Blobs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-20 left-10 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6">
              Visual <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Proof</span>
            </h2>
          </motion.div>
          <p className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            Witness the transformations. Drag the slider to compare original damage with our expert restoration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {comparisons.map((comparison, index) => (
            <motion.div
              key={comparison.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -12 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 border border-white/10 hover:border-blue-500/50">
                <div className="relative h-72 overflow-hidden">
                  <ImageComparison
                    beforeImage={comparison.before}
                    afterImage={comparison.after}
                  />
                  {/* Floating Badge */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest border border-white/10">
                    Live Comparison
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                    <span className="text-xs font-black text-blue-400 uppercase tracking-widest">damaged</span>
                    <span className="text-xs font-black text-green-400 uppercase tracking-widest">restored</span>
                  </div>
                  <h3 className="text-2xl font-black text-center text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                    {comparison.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Gallery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            'https://images.unsplash.com/photo-1727413434026-0f8314c037d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXBhaXIlMjB3b3Jrc2hvcCUyMHRvb2xzfGVufDF8fHx8MTc2ODU0NjIyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
            'https://images.unsplash.com/photo-1596302332910-07f3ac264d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBiYXR0ZXJ5JTIwcmVwbGFjZW1lbnR8ZW58MXx8fHwxNzY4NTQ2MjIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
            'https://images.unsplash.com/photo-1721332154191-ba5f1534266e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBoYXJkd2FyZSUyMHVwZ3JhZGV8ZW58MXx8fHwxNzY4NTQ2MjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
            'https://images.unsplash.com/photo-1709102884400-b50ca1a12bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjByZXBhaXIlMjB0ZWNobmljaWFufGVufDF8fHx8MTc2ODU0NjIyMXww&ixlib=rb-4.1.0&q=80&w=1080',
          ].map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative h-60 overflow-hidden rounded-3xl group cursor-pointer border border-white/10 hover:border-blue-500/50 shadow-2xl"
            >
              <img
                src={image}
                alt={`Gallery detail ${index + 1}`}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-black text-white uppercase tracking-widest bg-blue-600 px-2 py-1 rounded-lg">View Project</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
