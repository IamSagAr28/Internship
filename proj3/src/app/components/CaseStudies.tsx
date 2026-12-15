import { motion } from 'motion/react';
import { TrendingUp, Users, Zap, ArrowRight, Award } from 'lucide-react';
import spotlightImg from '../../assets/images/spotlight-plc.png';
import weblogicImg from '../../assets/images/wen-logic.png';
import tridevImg from '../../assets/images/tridev-pandey.png';

const caseStudies = [
  {
    category: 'Marketing & Brand Strategy',
    title: 'Spotlight PLC',
    description: 'Developed a sophisticated marketing and brand strategy platform for Spotlight PLC, delivering comprehensive digital solutions with enhanced user engagement and conversion optimization.',
    image: spotlightImg,
    link: 'https://spotlightplc.com/',
    metrics: [
      { label: 'Page Speed', value: '98/100', icon: Zap, color: 'from-green-500 to-emerald-600' },
      { label: 'Client Inquiries', value: '+320%', icon: TrendingUp, color: 'from-blue-500 to-cyan-600' },
      { label: 'User Engagement', value: '+210%', icon: Users, color: 'from-yellow-500 to-orange-600' }
    ],
    tags: ['React', 'WordPress', 'SEO Optimization'],
    gradient: 'from-green-500 to-emerald-600'
  },
  {
    category: 'IT Services & Solutions',
    title: 'Weblogic',
    description: 'Built a modern web presence for Weblogic, a leading IT services provider. Implemented custom CMS, service portfolio showcase, and integrated client communication system with optimized performance.',
    image: weblogicImg,
    link: 'https://weblogic.co.bw/',
    metrics: [
      { label: 'Online Visibility', value: '+450%', icon: TrendingUp, color: 'from-purple-500 to-pink-600' },
      { label: 'Lead Generation', value: '+280%', icon: Users, color: 'from-indigo-500 to-purple-600' },
      { label: 'Conversion Rate', value: '18%', icon: Zap, color: 'from-pink-500 to-red-600' }
    ],
    tags: ['WordPress', 'Digital Marketing', 'Lead Gen'],
    gradient: 'from-purple-500 to-pink-600'
  },
  {
    category: 'Personal Portfolio',
    title: 'Tridev Pandey',
    description: 'Created a stunning personal portfolio website for Tridev Pandey, showcasing professional work with modern design aesthetics, smooth animations, and optimal user experience.',
    image: tridevImg,
    link: 'http://tridevpandey.in/',
    metrics: [
      { label: 'Platform Users', value: '50K+', icon: Users, color: 'from-teal-500 to-cyan-600' },
      { label: 'Engagement Rate', value: '15K+', icon: TrendingUp, color: 'from-blue-500 to-indigo-600' },
      { label: 'Performance', value: '92%', icon: Award, color: 'from-yellow-500 to-orange-600' }
    ],
    tags: ['Custom Platform', 'API Integration', 'CMS'],
    gradient: 'from-teal-500 to-blue-600'
  }
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
          >
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-blue-600 text-sm font-semibold">Case Studies</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            Real Results, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Real Impact</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Explore how we've helped businesses transform their digital presence and achieve measurable growth.
          </motion.p>
        </div>

        {/* Case Studies - Visual Cards with Screenshots */}
        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <a
              key={study.title}
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group relative"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative"
              >
                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${study.gradient} rounded-3xl opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}></div>
                
                <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer">
                  <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image with overlay */}
                  <div className={`relative h-80 lg:h-auto overflow-hidden ${index % 2 === 0 ? 'order-1' : 'order-2'}`}>
                    {study.image ? (
                      <img 
                        src={study.image}
                        alt={study.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${study.gradient} opacity-10`}></div>
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-20 mix-blend-multiply`}></div>
                    <div className={`absolute inset-0 bg-gradient-to-t ${index % 2 === 0 ? 'lg:bg-gradient-to-r' : 'lg:bg-gradient-to-l'} from-gray-900/80 via-gray-900/40 to-transparent`}></div>
                    
                    {/* Category badge */}
                    <div className="absolute top-6 left-6">
                      <div className={`bg-gradient-to-r ${study.gradient} text-white px-4 py-2 rounded-xl shadow-lg backdrop-blur-sm font-semibold`}>
                        {study.category}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{study.title}</h3>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">{study.description}</p>

                    {/* Metrics - Visual Cards */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {study.metrics.map((metric) => (
                        <motion.div
                          key={metric.label}
                          whileHover={{ scale: 1.05 }}
                          className="relative group/metric"
                        >
                          <div className={`absolute inset-0 bg-gradient-to-r ${metric.color} rounded-xl blur-lg opacity-0 group-hover/metric:opacity-30 transition-opacity`}></div>
                          <div className="relative bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all text-center">
                            <metric.icon className={`w-6 h-6 mx-auto mb-2 bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                            <div className={`text-2xl font-bold mb-1 bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                              {metric.value}
                            </div>
                            <div className="text-xs text-gray-600 font-medium">{metric.label}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {study.tags.map((tag) => (
                        <span key={tag} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className={`group/btn inline-flex items-center gap-2 text-transparent bg-gradient-to-r ${study.gradient} bg-clip-text font-semibold hover:gap-3 transition-all`}>
                      Visit Website
                      <ArrowRight className={`w-5 h-5 bg-gradient-to-r ${study.gradient} bg-clip-text`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}