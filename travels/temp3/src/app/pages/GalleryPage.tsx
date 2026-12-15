import { useState } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback.tsx';

const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1721908919568-4003760b6c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Beach Destinations',
    category: 'destinations',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg3ODU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Mountain Adventures',
    category: 'destinations',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1605602292018-137d27dca370?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRhaiUyMG1haGFsfGVufDF8fHx8MTc2ODgwNTU4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Historic Monuments',
    category: 'destinations',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Paris Eiffel Tower',
    category: 'destinations',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1628676306092-1238ef1dc851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGhhcHB5fGVufDF8fHx8MTc2ODc0ODc4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Family Moments',
    category: 'customers',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1768467928774-0c369d85659c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob25leW1vb24lMjByb21hbnRpY3xlbnwxfHx8fDE3Njg4MDU1ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Honeymoon Couples',
    category: 'customers',
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1721908919568-4003760b6c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGJlYWNofGVufDF8fHx8MTc2ODgwNTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Luxury Resorts',
    category: 'hotels',
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njg3ODU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Mountain Lodges',
    category: 'hotels',
  },
  {
    id: 9,
    url: 'https://images.unsplash.com/photo-1628676306092-1238ef1dc851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGhhcHB5fGVufDF8fHx8MTc2ODc0ODc4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Happy Travelers',
    category: 'customers',
  },
  {
    id: 10,
    url: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyfGVufDF8fHx8MTc2ODc4Mzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'European Cities',
    category: 'destinations',
  },
  {
    id: 11,
    url: 'https://images.unsplash.com/photo-1605602292018-137d27dca370?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRhaiUyMG1haGFsfGVufDF8fHx8MTc2ODgwNTU4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Heritage Sites',
    category: 'destinations',
  },
  {
    id: 12,
    url: 'https://images.unsplash.com/photo-1768467928774-0c369d85659c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob25leW1vb24lMjByb21hbnRpY3xlbnwxfHx8fDE3Njg4MDU1ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Romantic Getaways',
    category: 'customers',
  },
];

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'destinations', label: 'Tour Photos' },
  { id: 'hotels', label: 'Hotel Photos' },
  { id: 'customers', label: 'Customer Moments' },
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredImages =
    selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl">Capturing Memories from Around the World</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="aspect-square">
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-semibold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No images found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
