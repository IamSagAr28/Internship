import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import indusLg from '../../assets/logos/indus.png';
import weblogicLg from '../../assets/logos/weblogic.png';
import spotlightLg from '../../assets/logos/spotlight.svg';
import infotreeLg from '../../assets/logos/infotree.png';
import pestLg from '../../assets/logos/pest.webp';
import ranthamboreLg from '../../assets/logos/ranthambore.webp';
import muktkeshiiLg from '../../assets/logos/muktkeshii.png';
import starGlobalLg from '../../assets/logos/starglobal.png';
import nivaranLg from '../../assets/images/nivaran-logo.png';
import eventProLg from '../../assets/images/Event-pro.png';
import veuzLg from '../../assets/images/veuz-logo.png';

const testimonials = [
  {
    name: 'Brijesh Kumar',
    role: 'CEO, Weblogic',
    company: 'Weblogic (India)',
    content: 'Working with Li-Mat on our IT services platform has been exceptional. They delivered a robust solution that streamlined our operations and improved client engagement. Their technical support team is responsive and professional. Highly satisfied with the results!',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=Brijesh+Kumar&background=3b82f6&color=fff&size=128'
  },
  {
    name: 'SAMUAL',
    role: 'Director, Spotlight PLC',
    company: 'Spotlight (Ethiopia)',
    content: 'Li-Mat transformed our brand presence with an outstanding digital strategy. Their SEO and content marketing expertise helped us reach our African market effectively. The team was collaborative and delivered beyond our expectations. Impressive work!',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=SAMUAL&background=8b5cf6&color=fff&size=128'
  },
  {
    name: 'EMANUEL',
    role: 'Operations Manager, Power OT Farms',
    company: 'Power OT Farms (Ghana)',
    content: 'Li-Mat developed an intelligent platform for our renewable energy business. The custom solution perfectly aligns with our needs and has improved efficiency significantly. The team understood our industry well and provided excellent technical guidance throughout.',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=EMANUEL&background=10b981&color=fff&size=128'
  },
  {
    name: 'NAWAB',
    role: 'Founder, VEUZ',
    company: 'VEUZ (UAE)',
    content: 'Li-Mat has been an outstanding partner for our business transformation journey. Their innovative solutions and proactive support have helped us scale operations in the UAE market. Their commitment to excellence is truly commendable. Highly recommended!',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=NAWAB&background=f59e0b&color=fff&size=128'
  }
];

export function Testimonials() {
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
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">Client Testimonials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border border-blue-100 hover:shadow-lg transition-all relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center opacity-10">
                <Quote className="w-8 h-8 text-blue-600" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full"
                />
                <div>
                  <div className="text-gray-900 mb-1">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600">{testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center px-4"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Trusted by Leading Companies Globally</h3>
          <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
            Join hundreds of satisfied clients across the UK, Africa, Middle East, and India who have transformed their digital presence with our cutting-edge solutions and expert guidance.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-80 group">
            {[
              { name: 'Indus Renewables', logo: indusLg },
              { name: 'Weblogic', logo: weblogicLg },
              { name: 'Spotlight', logo: spotlightLg, isWhite: true },
              { name: 'Infotree Global', logo: infotreeLg },
              { name: 'Pest Exclusion', logo: pestLg },
              { name: 'Ranthambore', logo: ranthamboreLg },
              { name: 'Muktkeshii', logo: muktkeshiiLg },
              { name: 'Star Global', logo: starGlobalLg },
              { name: 'Nivaran', logo: nivaranLg },
              { name: 'Event Pro', logo: eventProLg },
              { name: 'VEUZ', logo: veuzLg }
            ].map((company) => (
              <div 
                key={company.name} 
                className={`flex items-center justify-center p-2 rounded-lg transition-all duration-300 ${company.isWhite ? 'bg-gray-900 px-4' : 'hover:scale-105'}`}
                title={company.name}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-12 md:h-14 w-auto object-contain max-w-[150px]"
                  onError={(e) => { 
                    e.currentTarget.style.display = 'none';
                    const span = document.createElement('span');
                    span.innerText = company.name;
                    span.className = 'text-[10px] font-bold text-gray-400 uppercase tracking-wider';
                    e.currentTarget.parentElement?.appendChild(span);
                  }}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
