import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative bg-blue-900 h-[500px] flex items-center justify-center text-center px-4">
      <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Explore the World with World Nest Holidays
        </h1>
        <p className="text-xl text-gray-200 mb-8">
          Unforgettable journeys, curated just for you. Discover domestic and international destinations.
        </p>
        <Link href="/packages" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300">
          Find Your Dream Tour
        </Link>
      </div>
    </div>
  );
}
