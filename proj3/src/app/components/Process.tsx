import { motion } from 'motion/react';
import { Lightbulb, Settings, Rocket, Target, CircleCheck, Headphones, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: 'Discovery',
    description: 'Understanding your business goals, challenges, and target audience.'
  },
  {
    icon: Target,
    title: 'Planning',
    description: 'Strategic roadmap, timeline, and technology stack selection.'
  },
  {
    icon: Settings,
    title: 'Execution',
    description: 'Agile development with regular updates and feedback loops.'
  },
  {
    icon: CircleCheck,
    title: 'Testing',
    description: 'Comprehensive QA, performance testing, and security audits.'
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Smooth deployment with monitoring and optimization.'
  },
  {
    icon: Headphones,
    title: 'Support',
    description: 'Ongoing maintenance, updates, and dedicated support.'
  }
];

export function Process() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">Our Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            A proven, systematic approach that ensures successful project delivery from concept to launch and beyond.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-all">
                  {/* Step Number */}
                  <div className="absolute -top-3 -left-3 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg z-10">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <step.icon className="w-8 h-8 text-blue-600" />
                  </div>

                  {/* Content */}
                  <h4 className="text-center mb-3 text-gray-900">{step.title}</h4>
                  <p className="text-gray-600 text-sm text-center">{step.description}</p>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-blue-200"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">Ready to start your project with a proven process?</p>
          <button 
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200"
          >
            Let's Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
}