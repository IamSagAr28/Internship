export default function Testimonials() {
  const testimonials = [
    { name: "Rahul Sharma", text: "Amazing experience with World Nest Holidays! The tour was well organized and the hotels were excellent.", location: "Himachal Tour" },
    { name: "Priya Patel", text: "We booked our honeymoon package and it was magical. Everything was perfect. Highly recommended!", location: "Bali Package" },
    { name: "Amit Verma", text: "Great service and very professional staff. Will definitely book again.", location: "Kerala Trip" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow border border-gray-100">
              <p className="text-gray-600 italic mb-4">"{t.text}"</p>
              <div className="flex items-center">
                <div className="ml-0">
                  <h4 className="text-lg font-bold text-gray-900">{t.name}</h4>
                  <span className="text-sm text-blue-600">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
