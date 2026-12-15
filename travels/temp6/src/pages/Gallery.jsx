import { useState } from 'react';
import { X } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Gallery.css';

export default function Gallery() {
    const { gallery } = useData();
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryCategories = gallery.reduce((acc, item) => {
        const cat = item.category || 'Tour Photos';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item.url || item);
        return acc;
    }, {});

    const allImages = Object.values(galleryCategories).flat();

    return (
        <div className="page-wrapper">
            <div className="page-header gallery-header">
                <div className="container">
                    <h1>Travel Gallery</h1>
                    <p className="breadcrumbs">Home / Gallery</p>
                </div>
            </div>

            <section className="container section-content">
                <div className="text-center mb-10 scroll-reveal">
                    <h2 className="section-title gradient-text">Memories from Our Tours</h2>
                    <p className="section-subtitle">Explore beautiful moments captured during our tours, hotels, and customer travel experiences</p>
                </div>

                {/* Gallery Categories */}
                {Object.entries(galleryCategories).map(([category, images], catIndex) => (
                    <div key={category} className="gallery-category scroll-reveal" style={{ animationDelay: `${catIndex * 0.1}s` }}>
                        <h3 className="category-title">{category}</h3>
                        <div className="gallery-grid-masonry">
                            {images.map((img, index) => (
                                <div
                                    key={index}
                                    className="gallery-item-enhanced image-zoom-container"
                                    onClick={() => setSelectedImage(img)}
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <img
                                        src={img}
                                        alt={`${category} ${index + 1}`}
                                        loading="lazy"
                                    />
                                    <div className="gallery-overlay-hover">
                                        <span>View Image</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="lightbox" onClick={() => setSelectedImage(null)}>
                    <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
                        <X size={32} />
                    </button>
                    <img src={selectedImage} alt="Full size" className="lightbox-image" />
                </div>
            )}
        </div>
    );
}
