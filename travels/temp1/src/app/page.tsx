import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import PackageCard from "@/components/PackageCard";
import Link from "next/link";

export default function Home() {
  const popularPackages = [
    { title: "Beautiful Bali", image: "/placeholder.jpg", duration: "5 Days / 4 Nights", price: "$499", location: "International" },
    { title: "Majestic Manali", image: "/placeholder.jpg", duration: "4 Days / 3 Nights", price: "$199", location: "Domestic" },
    { title: "Kerala Bliss", image: "/placeholder.jpg", duration: "6 Days / 5 Nights", price: "$299", location: "Domestic" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Popular Tour Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularPackages.map((pkg, i) => (
                <PackageCard key={i} {...pkg} />
            ))}
        </div>
        <div className="text-center mt-12">
            <Link href="/packages" className="text-blue-600 font-semibold hover:text-blue-800">View All Packages &rarr;</Link>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />

      <section className="bg-blue-600 py-16 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready for your next adventure?</h2>
          <p className="mb-8 text-lg">Contact us today to customize your dream holiday.</p>
          <Link href="/contact" className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-300">
            Contact Us
          </Link>
      </section>
    </div>
  );
}
