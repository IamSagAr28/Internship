export default function WhyChooseUs() {
  const features = [
    { title: "Expert Guidance", description: "Our team has years of experience in crafting the perfect itineraries." },
    { title: "Best Price Guarantee", description: "We offer competitive prices without compromising on quality." },
    { title: "24/7 Support", description: "We are always available to assist you during your travel." },
    { title: "Customized Packages", description: "Tailor-made solutions to fit your specific travel needs." },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose World Nest Holidays?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-blue-600 mb-4 flex justify-center">
                {/* Icon placeholder */}
                <span className="text-4xl">★</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
