import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">World Nest Holidays</h3>
            <p className="text-gray-300">
              Your trusted partner for memorable journeys. We provide domestic and international tour packages tailored to your needs.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
              <Link href="/about" className="text-gray-300 hover:text-white">About Us</Link>
              <Link href="/packages" className="text-gray-300 hover:text-white">Tour Packages</Link>
              <Link href="/gallery" className="text-gray-300 hover:text-white">Gallery</Link>
              <Link href="/contact" className="text-gray-300 hover:text-white">Contact Us</Link>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Phone: +1 234 567 8900</li>
              <li>Email: info@worldnestholidays.com</li>
              <li>Address: Your Office Address Here</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} World Nest Holidays. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
