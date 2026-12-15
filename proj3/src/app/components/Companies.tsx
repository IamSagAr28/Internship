import { motion } from 'motion/react';
import indusLogo from '../../assets/logos/indus.png';
import weblogicLogo from '../../assets/logos/weblogic.png';
import spotlightLogo from '../../assets/logos/spotlight.svg';
import infotreeLogo from '../../assets/logos/infotree.png';
import pestLogo from '../../assets/logos/pest.webp';
import ranthamboreLogo from '../../assets/logos/ranthambore.webp';
import muktkeshiiLogo from '../../assets/logos/muktkeshii.png';
import starGlobalLogo from '../../assets/logos/starglobal.png';

const companies = [
  { id: 1, name: 'Indus Renewables (UK)', logo: indusLogo },
  { id: 2, name: 'Weblogic (Botswana)', logo: weblogicLogo },
  { id: 3, name: 'Spotlight PLC (Ethiopia)', logo: spotlightLogo, isWhite: true },
  { id: 4, name: 'Infotree Global (England)', logo: infotreeLogo },
  { id: 6, name: 'Pest Exclusion (India)', logo: pestLogo },
  { id: 7, name: 'Ranthambore (India)', logo: ranthamboreLogo },
  { id: 8, name: 'Muktkeshii (India)', logo: muktkeshiiLogo },
  { id: 9, name: 'Star Global (Singapore)', logo: starGlobalLogo },
];

export function Companies() {
  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Global Industry Leaders</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We've partnered with leading companies across the UK, Africa, Middle East, and India to deliver exceptional digital solutions.
          </p>
        </motion.div>

        <div className="flex justify-center items-center flex-wrap gap-6 md:gap-10">
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative w-32 h-20 md:w-40 md:h-24 flex items-center justify-center p-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
              <div className={`relative w-full h-full rounded-xl p-1 shadow-sm group-hover:shadow-md transition-all duration-300 flex items-center justify-center border border-gray-100 ${company.isWhite ? 'bg-gray-900' : 'bg-white'}`}>
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-[95%] max-w-[95%] w-auto object-contain"
                  onError={(e) => { 
                    e.currentTarget.parentElement?.classList.add('bg-gray-50');
                    e.currentTarget.style.display = 'none';
                    const text = document.createElement('span');
                    text.innerText = company.name.split(' (')[0];
                    text.className = 'text-[9px] md:text-xs font-bold text-gray-400 text-center uppercase tracking-wider px-1 leading-tight';
                    e.currentTarget.parentElement?.appendChild(text);
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
