export default function Booking() {
    return (
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Book Your Tour</h2>
            <p className="mt-2 text-sm text-gray-600">Fill in the details below to start your booking process.</p>
          </div>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Customer Name</label>
              <input type="text" id="name" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
            </div>
            
            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number</label>
              <input type="tel" id="mobile" name="mobile" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
            </div>
  
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email ID</label>
              <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
            </div>
  
            <div>
              <label htmlFor="tour" className="block text-sm font-medium text-gray-700">Select Tour</label>
              <select id="tour" name="tour" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border">
                  <option>Majestic Manali</option>
                  <option>Beautiful Bali</option>
                  <option>Kerala Bliss</option>
                  <option>Goa Getaway</option>
                  <option>Dubai Delights</option>
                  <option>Other</option>
              </select>
            </div>
  
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Travel Date</label>
              <input type="date" id="date" name="date" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
            </div>
  
            <div>
              <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Submit Booking Request
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  