import Link from 'next/link';
import Image from 'next/image';

interface PackageCardProps {
  title: string;
  image: string;
  duration: string;
  price: string;
  location: string;
}

export default function PackageCard({ title, image, duration, price, location }: PackageCardProps) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
      <div className="relative h-48 w-full bg-gray-300">
         {/* Use a real image component here later. For now, a colored div is fine or a placeholder */}
         <div className="absolute inset-0 flex items-center justify-center text-gray-500 bg-gray-200">
             Image: {title}
         </div>
         {/* Check if image is a valid URL or path before using Next Image
         <Image src={image} alt={title} fill className="object-cover" />
         */}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-baseline">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full uppercase font-semibold tracking-wide">{location}</span>
            <span className="text-gray-600 text-sm">{duration}</span>
        </div>
        <h3 className="mt-2 text-xl font-semibold text-gray-900 leading-tight truncate">{title}</h3>
        <div className="mt-4">
          <span className="text-gray-500 text-sm">Starting from</span>
          <span className="block text-2xl font-bold text-blue-600">{price}</span>
        </div>
        <div className="mt-6">
          <Link href="/booking" className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
