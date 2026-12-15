import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, User } from 'lucide-react';

export function CallBackForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    course: '',
    learner_Type: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const courseOptions = [
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Mobile App Development', label: 'Mobile App Development' },
    { value: 'Digital Marketing', label: 'Digital Marketing' },
    { value: 'Cyber Security', label: 'Cyber Security' },
    { value: 'SEO Services', label: 'SEO Services' },
    { value: 'SMO Services', label: 'SMO Services' },
    { value: 'ML/AI Development', label: 'ML/AI Development' },
    { value: 'IoT Development', label: 'IoT Development' }
  ];

  const learnerTypeOptions = [
    { value: 'an individual learner', label: 'an individual learner' },
    { value: 'a group of 5 or more learners', label: 'a group of 5 or more learners' },
    { value: 'a business', label: 'a business' },
    { value: 'a College', label: 'a College' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.mobile) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const formPayload = new FormData();
      formPayload.append('name', formData.name);
      formPayload.append('email', formData.email);
      formPayload.append('mobile', formData.mobile);
      formPayload.append('course', formData.course);
      formPayload.append('learner_Type', formData.learner_Type);

      const endpoints = [
        '/Admin/callback.php',
        '/callback.php',
        'https://limatsoftsolutions.com/Admin/callback.php'
      ];

      let success = false;

      for (const url of endpoints) {
        try {
          const response = await fetch(url, {
            method: 'POST',
            body: formPayload
          });
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const resJson = await response.json();
            if (resJson && (resJson.rc === '1' || resJson.success === true)) {
              success = true;
              break;
            }
          }
        } catch (e) {
          console.warn('Callback endpoint failed:', url, e);
        }
      }

      const currentPath = window.location.pathname.toLowerCase();
      let thankYouUrl = '/thank-you.html';
      if (currentPath.includes('/indiana')) {
        thankYouUrl = '/indiana/thank-you.html';
      } else if (currentPath.includes('/thailand')) {
        thankYouUrl = '/thailand/thank-you.html';
      } else if (currentPath.includes('/malaysia')) {
        thankYouUrl = '/malaysia/thank-you.html';
      }

      if (success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', mobile: '', course: '', learner_Type: '' });
        window.location.href = thankYouUrl;
      } else {
        setError('Failed to submit. Please try again or call us directly.');
      }
    } catch (err) {
      setError('Error submitting form. Please contact us directly at +91 8799488096 or +1 317-832-6775');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Free Consultant</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Connect with our expert consultant today. Fill out the form below and we'll reach out to you within 24 hours to discuss your project needs.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Call or WhatsApp</div>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+918799488096" className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                      India: +91 87994 88096
                    </a>
                    <a href="tel:+13178326775" className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                      USA: +1 317-832-6775
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Email us</div>
                  <a href="mailto:info@limatsoftsolutions.com" className="text-lg font-semibold text-gray-900 hover:text-purple-600">
                    info@limatsoftsolutions.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600 mb-4 font-semibold uppercase">THANKS FOR SUBMITTING OUR TEAM WILL APPROACH YOU SOON</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="+91 87994 88096 or +1 317-832-6775"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Program */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    required
                  >
                    <option value="">Select Program</option>
                    {courseOptions.map(course => (
                      <option key={course.value} value={course.value}>{course.label}</option>
                    ))}
                  </select>
                </div>

                {/* I am */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    I am <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="learner_Type"
                    value={formData.learner_Type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    required
                  >
                    <option value="">Select...</option>
                    {learnerTypeOptions.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Get a Free Consultant'}
                </button>

                <p className="text-center text-xs text-gray-500">
                  We respect your privacy. Read our <a href="/privacy-policy" className="text-blue-600 underline font-medium hover:text-blue-700">Privacy Policy</a>.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
