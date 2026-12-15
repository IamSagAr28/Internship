import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronRight, ChevronLeft, User, Mail, Phone, Calendar, MapPin, Users } from 'lucide-react';
import { TourPackage, tourPackages } from '@/app/data/tourData';

interface BookingFormProps {
  selectedPackage?: TourPackage;
}

export function BookingForm({ selectedPackage }: BookingFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tourPackage: selectedPackage?.id || '',
    travelDate: '',
    numberOfPeople: '2',
    specialRequests: ''
  });

  const steps = [
    { id: 0, title: 'Personal Info', icon: User },
    { id: 1, title: 'Tour Details', icon: MapPin },
    { id: 2, title: 'Confirmation', icon: Check }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    alert('Booking submitted! We will contact you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      tourPackage: '',
      travelDate: '',
      numberOfPeople: '2',
      specialRequests: ''
    });
    setCurrentStep(0);
  };

  const selectedTour = tourPackages.find(p => p.id === formData.tourPackage);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Progress Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-8">
        <div className="flex justify-between items-center mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <motion.div
                  animate={{
                    scale: currentStep === index ? 1.2 : 1,
                    backgroundColor: currentStep >= index ? '#ffffff' : '#93c5fd'
                  }}
                  className="w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                >
                  {currentStep > index ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-blue-600"
                    >
                      <Check className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <step.icon className={currentStep >= index ? 'text-blue-600' : 'text-white'} />
                  )}
                </motion.div>
                
                {currentStep === index && (
                  <motion.div
                    layoutId="activeStep"
                    className="absolute inset-0 bg-white/30 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1.5 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>

              {index < steps.length - 1 && (
                <div className="flex-1 h-1 mx-4 bg-blue-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: currentStep > index ? '100%' : '0%' }}
                    className="h-full bg-white"
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <motion.h3
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            {steps[currentStep].title}
          </motion.h3>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 0: Personal Info */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <User className="w-4 h-4" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <Mail className="w-4 h-4" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <Phone className="w-4 h-4" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 1: Tour Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <MapPin className="w-4 h-4" />
                    Select Tour Package *
                  </label>
                  <select
                    value={formData.tourPackage}
                    onChange={(e) => handleInputChange('tourPackage', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="">Choose a package</option>
                    {tourPackages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name} - ₹{pkg.price.toLocaleString('en-IN')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <Calendar className="w-4 h-4" />
                    Preferred Travel Date *
                  </label>
                  <input
                    type="date"
                    value={formData.travelDate}
                    onChange={(e) => handleInputChange('travelDate', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    <Users className="w-4 h-4" />
                    Number of People *
                  </label>
                  <select
                    value={formData.numberOfPeople}
                    onChange={(e) => handleInputChange('numberOfPeople', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Person' : 'People'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 mb-2 block">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 h-24 resize-none"
                    placeholder="Any special requirements or preferences..."
                  />
                </div>
              </div>
            )}

            {/* Step 2: Confirmation */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center"
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">
                    Review Your Booking
                  </h4>
                  <p className="text-gray-600">
                    Please review your details before submitting
                  </p>
                </motion.div>

                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-semibold text-gray-900">{formData.name}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-semibold text-gray-900">{formData.email}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-semibold text-gray-900">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Tour Package:</span>
                    <span className="font-semibold text-gray-900">{selectedTour?.name}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Travel Date:</span>
                    <span className="font-semibold text-gray-900">{formData.travelDate}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-gray-600">Number of People:</span>
                    <span className="font-semibold text-gray-900">{formData.numberOfPeople}</span>
                  </div>
                  {selectedTour && (
                    <div className="flex justify-between items-center pt-3 border-t-2 border-blue-600">
                      <span className="text-lg text-gray-900">Estimated Total:</span>
                      <span className="text-2xl font-bold text-blue-600">
                        ₹{(selectedTour.price * parseInt(formData.numberOfPeople)).toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-500 text-center">
                  Our team will contact you within 24 hours to confirm your booking and provide payment details.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="px-8 pb-8 flex justify-between gap-4">
        {currentStep > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrev}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </motion.button>
        )}

        <motion.button
          whileHover={{ scale: 1.05, x: currentStep === steps.length - 1 ? 0 : 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
          className="ml-auto flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {currentStep === steps.length - 1 ? 'Submit Booking' : 'Next'}
          {currentStep < steps.length - 1 && <ChevronRight className="w-5 h-5" />}
        </motion.button>
      </div>
    </div>
  );
}
