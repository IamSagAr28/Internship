export default function Contact() {
    return (
      <div className="bg-white py-16 px-4 overflow-hidden sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Contact Us</h2>
            <p className="mt-4 text-xl text-gray-500">We'd love to hear from you. Get in touch with us.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                  
                  <div className="space-y-6">
                      <div className="flex items-start">
                          <div className="flex-shrink-0">
                              {/* Icon */}
                              <span className="text-blue-600 text-xl font-bold">📍</span>
                          </div>
                          <div className="ml-4">
                              <p className="text-lg font-medium text-gray-900">Office Address</p>
                              <p className="mt-1 text-gray-600">123 Travel Lane, Adventure City, World 45678</p>
                          </div>
                      </div>
  
                      <div className="flex items-start">
                          <div className="flex-shrink-0">
                               <span className="text-blue-600 text-xl font-bold">📞</span>
                          </div>
                          <div className="ml-4">
                              <p className="text-lg font-medium text-gray-900">Phone Number</p>
                              <p className="mt-1 text-gray-600">+1 234 567 8900</p>
                          </div>
                      </div>
  
                      <div className="flex items-start">
                          <div className="flex-shrink-0">
                               <span className="text-blue-600 text-xl font-bold">✉️</span>
                          </div>
                          <div className="ml-4">
                              <p className="text-lg font-medium text-gray-900">Email ID</p>
                              <p className="mt-1 text-gray-600">info@worldnestholidays.com</p>
                          </div>
                      </div>
                  </div>
  
                  {/* Map Placeholder */}
                  <div className="mt-8 h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                      Google Map Integration
                  </div>
              </div>
  
              {/* Form */}
              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                  <form className="space-y-6">
                      <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                          <input type="text" id="name" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                      </div>
                      <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                          <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                      </div>
                      <div>
                          <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                          <textarea id="message" rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"></textarea>
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
                          Send Message
                      </button>
                  </form>
              </div>
          </div>
        </div>
      </div>
    );
  }
  