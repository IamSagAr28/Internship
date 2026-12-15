import { motion } from 'motion/react';
import { Calendar, Award, Globe, Users, TrendingUp } from 'lucide-react';
import { companyMilestones } from '@/app/data/tourData';

const icons = [Calendar, Users, Globe, Award, TrendingUp];

export function Timeline() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our Journey
          </h2>
          <p className="text-xl text-gray-600">
            Milestones that define our success
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-blue-400 transform -translate-x-1/2 hidden lg:block" />

          {companyMilestones.map((milestone, index) => {
            const Icon = icons[index % icons.length];
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.2 }}
                className="relative mb-16 last:mb-0"
              >
                <div className={`flex items-center gap-8 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content */}
                  <motion.div
                    whileHover={{ scale: 1.05, x: isLeft ? -10 : 10 }}
                    className="flex-1 bg-white rounded-2xl shadow-xl p-8 relative"
                  >
                    {/* Arrow */}
                    <div className={`absolute top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent hidden lg:block ${
                      isLeft 
                        ? 'right-0 translate-x-full border-l-8 border-l-white' 
                        : 'left-0 -translate-x-full border-r-8 border-r-white'
                    }`} />

                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.2 }}
                      className="flex items-center gap-3 mb-4"
                    >
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="text-3xl font-bold text-blue-600">{milestone.year}</span>
                    </motion.div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">
                      {milestone.description}
                    </p>
                  </motion.div>

                  {/* Center Circle */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.1, type: 'spring' }}
                    className="relative flex-shrink-0 hidden lg:block"
                  >
                    <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg" />
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                      className="absolute inset-0 bg-blue-400 rounded-full"
                    />
                  </motion.div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
