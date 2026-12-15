export default function Gallery() {
    // Placeholder image structure
    const images = Array.from({ length: 9 }).map((_, i) => ({
      src: `/placeholder`,
      alt: `Gallery Image ${i + 1}`
    }));
  
    return (
      <div className="bg-white py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Gallery</h2>
             <p className="mt-4 text-xl text-gray-500">Glimpses of our memorable tours and happy moments.</p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
             {images.map((img, idx) => (
                 <div key={idx} className="relative h-64 bg-gray-200 rounded-lg overflow-hidden group">
                     <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                         Image {idx + 1}
                     </div>
                     {/* 
                     <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                     */}
                 </div>
             ))}
           </div>
         </div>
      </div>
    );
  }
  