import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, FileSearch, Settings, AlertTriangle, Check, Zap, Users, Award, CheckCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactCTA } from '../components/ContactCTA';
import { FloatingCTA } from '../components/FloatingCTA';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';

export function CyberSecurityPage() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      title: 'Security Testing & Assessment',
      description: 'Vulnerability Assessment & Penetration Testing (VAPT)',
      icon: FileSearch,
      gradient: 'from-orange-500 to-yellow-600',
      details: {
        overview: 'Security Testing & Assessment involves systematically evaluating your organization\'s security posture through Vulnerability Assessment and Penetration Testing (VAPT).',
        features: [
          { title: 'Systematic Evaluation', description: 'Comprehensive security audits examining configurations, access controls, and policies' },
          { title: 'Vulnerability Assessment', description: 'Identify security weaknesses using automated tools and manual verification' },
          { title: 'Penetration Testing', description: 'Simulate real-world cyberattacks to exploit vulnerabilities and assess their impact' }
        ],
        process: 'We provide detailed reports with severity ratings, business impact analysis, and prioritized remediation recommendations for web applications, networks, APIs, cloud environments, and infrastructure.'
      }
    },
    {
      title: 'Security Consulting & Strategy',
      description: 'Expert guidance for your security infrastructure',
      icon: Settings,
      gradient: 'from-blue-500 to-indigo-600',
      details: {
        overview: 'Our Security Consulting & Strategy services provide comprehensive risk assessments and customized cybersecurity roadmaps.',
        features: [
          { title: 'Risk Assessments', description: 'Identify critical assets, potential threats, and business impact aligned with organizational objectives' },
          { title: 'Customized Roadmaps', description: 'Short-term and long-term security initiatives, budget requirements, and measurable success metrics' },
          { title: 'Maturity Assessments', description: 'Policy development, governance framework, vendor evaluations, and strategic guidance' }
        ],
        whyChoose: [
          'Security program maturity assessment',
          'Technology vendor evaluations',
          'Security policy development & board-level security reporting',
          'Organize navigate complex security',
          'Governance framework'
        ]
      }
    },
    {
      title: 'Security Operations (SOC)',
      description: '24/7 Security Operations Center services',
      icon: Eye,
      gradient: 'from-cyan-500 to-blue-600',
      details: {
        overview: 'Security Operations Center (SOC) services provide 24/7 continuous monitoring and management of your organization\'s security infrastructure.',
        features: [
          { title: 'Real-time Monitoring', description: 'SOC analysts detect, analyze, and respond to security incidents using advanced SIEM systems, threat intelligence feeds, and behavioral analytics' },
          { title: 'Network Monitoring', description: 'Monitor network traffic, system logs, endpoints, and security alerts to identify suspicious patterns and potential breaches' },
          { title: 'Incident Response', description: 'Established playbooks to contain, investigate, and remediate incidents, minimizing damage and downtime' }
        ],
        process: 'Regular security reports and recommendations for improving your security posture.'
      }
    },
    {
      title: 'Compliance Services',
      description: 'ISO 27001, GDPR, PCI-DSS, HIPAA, SOC 2',
      icon: Shield,
      gradient: 'from-purple-500 to-pink-600',
      details: {
        overview: 'We assist with ISO 27001 certification by conducting gap analyses, developing Information Security Management Systems (ISMS), creating required policies and procedures, and preparing for certification audits.',
        features: [
          { title: 'ISO 27001', description: 'Gap analysis, ISMS development, policy creation, and certification audit preparation' },
          { title: 'GDPR', description: 'Assess data processing activities, implement privacy controls, establish data subject rights procedures' },
          { title: 'PCI-DSS', description: 'Payment card security compliance for secure transactions' },
          { title: 'HIPAA', description: 'Healthcare data protection compliance' },
          { title: 'SOC 2', description: 'Service organization controls compliance' }
        ],
        services: [
          'Services extend to PCI-DSS for payment card security',
          'HIPAA for healthcare data protection',
          'SOC 2 for service organizations',
          'Compliance roadmaps',
          'Ongoing compliance monitoring',
          'Translate complex legal requirements into practical security controls'
        ]
      }
    }
  ];

  const clients = [
    { name: 'EVENT PRO', location: 'Qatar', logo: 'https://via.placeholder.com/100x50?text=EVENT+PRO' },
    { name: 'weblogic', location: 'Botswana', logo: 'https://via.placeholder.com/100x50?text=weblogic' },
    { name: 'Spetlight', location: 'Ethiopia', logo: 'https://via.placeholder.com/100x50?text=Spetlight' },
    { name: 'POWER OF FARMS', location: 'Ghana', logo: 'https://via.placeholder.com/100x50?text=FARMS' },
    { name: 'INFOTREE', location: 'England', logo: 'https://via.placeholder.com/100x50?text=INFOTREE' },
    { name: 'VOUZ', location: 'UAE', logo: 'https://via.placeholder.com/100x50?text=VOUZ' }
  ];

  const pricingData = [
    {
      service: 'Vulnerability Assessment & Penetration Testing',
      description: 'Identify vulnerabilities, deliver remediation reports',
      amount: '$1,200 to $3,500',
      contract: 'Depends upon scope and complexity'
    },
    {
      service: 'Security Operations Center (SOC) Services',
      description: '24/7 monitoring, incident detection, response',
      amount: '$2,000/month',
      contract: 'Minimum 6 Months'
    },
    {
      service: 'Compliance Services (ISO 27001/GDPR)',
      description: 'Compliance gap analysis, certification support',
      amount: '$2,500',
      contract: 'Minimum 4 Months'
    },
    {
      service: 'Security Consulting & Strategy',
      description: 'Compliance gap analysis, certification support',
      amount: '$1,500',
      contract: 'Project-based or Retainer'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Back Navigation */}
      <div className="pt-24 pb-4">
        <div className="container mx-auto px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-yellow-50 to-blue-50 opacity-50" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Company Logo and Name */}
              <div className="flex items-center gap-4 mb-8">
                <img
                  src={logo}
                  alt="Li-Mat Soft Solutions Logo"
                  className="w-24 h-24 object-contain"
                />
                <div>
                  <h2 className="text-2xl font-bold text-[#2B3A67]">LI-MAT SOFT SOLUTIONS</h2>
                  <p className="text-sm text-gray-600">Technologies Expertise Here</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-yellow-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
                <Shield className="w-4 h-4" />
                Your Digital Growth Partner
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-orange-600 via-yellow-600 to-blue-600 bg-clip-text text-transparent">
                  Cyber Security Services
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We specialize in providing top-notch Web Development and Digital Marketing services to help businesses thrive in the digital world. With a team of experienced professionals, cutting-edge tools, and innovative strategies, we empower brands to establish their online presence, engage their audience, and achieve measurable success.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80"
                alt="Cyber Security"
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Cybersecurity Services</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              We offer comprehensive cybersecurity services, including Security Testing & Assessment (VAPT), Security Consulting & Strategy, Security Operations/24/7 Security Operations Center (SOC), and Compliance Services.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveService(index)}
                  className={`cursor-pointer bg-gradient-to-br ${service.gradient} text-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 ${activeService === index ? 'ring-4 ring-white ring-offset-4' : ''
                    }`}
                >
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-white/90">{service.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Service Details */}
          <motion.div
            key={activeService}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-12 bg-white rounded-2xl shadow-xl p-8"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">{services[activeService]?.title}</h3>
                <p className="text-gray-600 mb-6">{services[activeService]?.details?.overview}</p>

                <div className="space-y-4">
                  {services[activeService]?.details?.features?.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${services[activeService]?.gradient} flex items-center justify-center flex-shrink-0 mt-1`}>
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {services[activeService]?.details?.process && (
                  <p className="mt-6 text-gray-600 italic">{services[activeService]?.details?.process}</p>
                )}

                {services[activeService]?.details?.whyChoose && (
                  <div className="mt-6 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">Why Choose Us?</h4>
                    <ul className="space-y-2">
                      {services[activeService]?.details?.whyChoose?.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {services[activeService]?.details?.services && (
                  <div className="mt-6">
                    <h4 className="font-bold text-gray-900 mb-3">Our Compliance Services Include:</h4>
                    <ul className="space-y-2">
                      {services[activeService]?.details?.services?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center">
                <img
                  src={`https://images.unsplash.com/photo-${activeService === 0 ? '1631624226983-655dea38053d' :
                    activeService === 1 ? '1764690690771-b4522d66b433' :
                      activeService === 2 ? '1639066648921-82d4500abf1a' :
                        '1450101499163-c8848c66ca85'
                    }?auto=format&fit=crop&w=800&q=80`}
                  alt={services[activeService]?.title || 'Service'}
                  className="w-full max-w-xs rounded-xl shadow-lg object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section - Only for Testing Service */}
      {activeService === 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Our Testing Process</h2>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {[
                { title: 'Requirement Analysis', icon: FileSearch },
                { title: 'Design & Prototype', icon: Settings },
                { title: 'Development & Testing', icon: Lock },
                { title: 'Deployment & Support', icon: Shield }
              ].map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex items-center">
                    <div className="bg-blue-600 text-white rounded-full p-4 shadow-lg">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    {index < 3 && (
                      <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-2" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="grid md:grid-cols-4 gap-6 mt-8">
              {['Requirement Analysis', 'Design & Prototype', 'Development & Testing', 'Deployment & Support'].map((title, index) => (
                <div key={index} className="text-center">
                  <h4 className="font-bold text-gray-900">{title}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clients Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=300&fit=crop"
              alt="Our Clients"
              className="w-full max-w-2xl mx-auto rounded-xl shadow-lg mb-8"
            />
            <h2 className="text-3xl font-bold mb-4">OUR CLIENTS</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="h-16 flex items-center justify-center mb-3">
                  <h4 className="font-bold text-gray-900">{client.name}</h4>
                </div>
                <div className="flex items-center justify-center gap-1 text-red-600">
                  <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-sm font-semibold">{client.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Budget Estimate</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              At Li-Mat Soft Solutions, we specialize in offering comprehensive cybersecurity services to help organizations build a robust security posture and protect their digital assets from evolving cyber threats.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-yellow-400 to-orange-400">
                <tr>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">No</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Services</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Description</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Amount</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Contract</th>
                </tr>
              </thead>
              <tbody>
                {pricingData.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold">{index + 1}</td>
                    <td className="px-6 py-4 font-semibold">{item.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.description}</td>
                    <td className="px-6 py-4 font-bold text-blue-600">{item.amount}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.contract}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Note:</h3>
            <p className="text-gray-900 font-medium">
              Cost of Cybersecurity services depends upon the scope, organization size, and complexity of infrastructure. Price mentioned above may vary based on specific requirements and customization needs.
            </p>
          </div>
        </div>
      </section>

      <ContactCTA />



      {/* Compliances */}
      <section className="py-16 md:py-24 relative overflow-hidden border-t border-gray-200">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Our Compliances
            </motion.h2>
            <motion.p
              className="text-gray-600 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Certified and trusted by industry leaders
            </motion.p>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-0.5 bg-gray-300 rounded-3xl opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gray-100/30 rounded-3xl blur-xl animate-pulse"></div>

              <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-16 shadow-2xl border border-gray-200/50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
                  {[1, 2, 3, 4].map((num, index) => (
                    <motion.div
                      key={num}
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.12,
                        type: "spring",
                        stiffness: 120,
                        damping: 15
                      }}
                      whileHover={{
                        scale: 1.15,
                        y: -8,
                        transition: { duration: 0.3, type: "spring" }
                      }}
                      className="flex items-center justify-center group relative"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gray-300/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      ></motion.div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gray-400 rounded-xl opacity-0 group-hover:opacity-10 blur transition-all duration-300 group-hover:blur-md"></div>
                        <img
                          src={`https://www.limatsoftsolutions.co.in/assets/images/Website/${num}.png`}
                          alt={`Compliance ${num}`}
                          className="relative max-w-full h-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:drop-shadow-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
