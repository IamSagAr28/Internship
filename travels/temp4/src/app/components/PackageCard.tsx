import { motion } from 'motion/react';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import { TourPackage } from '@/app/data/tourData';

interface PackageCardProps {
  package: TourPackage;
  onBookNow: (pkg: TourPackage) => void;
  index: number;
}

export function PackageCard({ package: pkg, onBookNow, index }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Image Container with Zoom Effect */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Category Badge */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="absolute top-4 left-4"
        >
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-600 rounded-full text-sm font-semibold capitalize">
            {pkg.category}
          </span>
        </motion.div>

        {/* Rating */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-400 px-2 py-1 rounded-full"
        >
          <Star className="w-4 h-4 fill-white text-white" />
          <span className="text-sm text-white">{pkg.rating}</span>
        </motion.div>

        {/* Location */}
        <div className="absolute bottom-4 left-4 right-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="flex items-center gap-2 text-white"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">{pkg.location}</span>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.4 }}
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          {pkg.name}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.5 }}
          className="text-gray-600 mb-4 line-clamp-2"
        >
          {pkg.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.6 }}
          className="flex items-center gap-2 text-gray-500 mb-4"
        >
          <Clock className="w-4 h-4" />
          <span className="text-sm">{pkg.duration}</span>
        </motion.div>

        {/* Inclusions Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.7 }}
          className="mb-4"
        >
          <p className="text-xs text-gray-500 mb-2">Includes:</p>
          <div className="flex flex-wrap gap-2">
            {pkg.inclusions.slice(0, 3).map((item, i) => (
              <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                {item}
              </span>
            ))}
            {pkg.inclusions.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                +{pkg.inclusions.length - 3} more
              </span>
            )}
          </div>
        </motion.div>

        {/* Price and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.8 }}
          className="flex items-center justify-between pt-4 border-t border-gray-200"
        >
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-blue-600">
              ₹{pkg.price.toLocaleString('en-IN')}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onBookNow(pkg)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors group"
          >
            Book Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Hover Effect Border */}
      <motion.div
        className="absolute inset-0 border-2 border-blue-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        initial={false}
      />
    </motion.div>
  );
}
