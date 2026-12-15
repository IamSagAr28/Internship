import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Heart, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Packages.css';

export default function Packages({ categoryOverride }) {
    const { packages } = useData();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeCategory = categoryOverride || searchParams.get('category') || 'All';
    const activeDestination = searchParams.get('destination') || 'All';

    const handleCategoryChange = (category) => {
        const params = {};
        if (category !== 'All') params.category = category;
        if (activeDestination !== 'All') params.destination = activeDestination;
        setSearchParams(params);
    };

    const categories = ['All', 'Domestic', 'International', 'Honeymoon', 'Family', 'Group'];

    const filteredPackages = packages.filter(pkg => {
        const categoryMatch = activeCategory === 'All' || pkg.categories.includes(activeCategory);
        const destinationMatch = activeDestination === 'All' ||
            pkg.location.toLowerCase().includes(activeDestination.toLowerCase()) ||
            pkg.title.toLowerCase().includes(activeDestination.toLowerCase());

        return categoryMatch && destinationMatch;
    });

    return (
        <div className="page-wrapper">
            <div className="page-header packages-header">
                <div className="container">
                    <h1>{categoryOverride ? `${categoryOverride} Packages` : 'Tour Packages'}</h1>
                    <p className="breadcrumbs">Home / {categoryOverride ? `${categoryOverride} Packages` : 'Tour Packages'}</p>
                </div>
            </div>

            <section className="container section-content">
                {/* Category Filter */}
                {!categoryOverride && (
                    <div className="category-filter scroll-reveal">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => handleCategoryChange(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                )}

                {/* Package Count */}
                <div className="package-count scroll-reveal">
                    Showing <strong>{filteredPackages.length}</strong> {activeCategory === 'All' ? 'tour packages' : `${activeCategory} packages`}
                </div>

                {/* Packages Grid */}
                <div className="packages-grid-page">
                    {filteredPackages.map((pkg, index) => (
                        <div key={pkg.id} className="package-card scroll-reveal" style={{ animationDelay: `${index * 0.05}s` }}>
                            <div className="package-image" style={{ backgroundImage: `url(${pkg.image})` }}>
                                <button className="wishlist-btn">
                                    <Heart size={20} />
                                </button>
                                <div className="package-category-badge">{pkg.categories[0]}</div>
                            </div>

                            <div className="package-body">
                                <div className="package-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < pkg.rating ? '#FF5722' : 'none'} stroke={i < pkg.rating ? '#FF5722' : '#ddd'} />
                                    ))}
                                    <span className="review-count">({pkg.reviews} reviews)</span>
                                </div>

                                <h3 className="package-title">{pkg.title}</h3>

                                <div className="package-meta">
                                    <div className="meta-item">
                                        <MapPin size={16} />
                                        <span>{pkg.location}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Calendar size={16} />
                                        <span>{pkg.days}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Users size={16} />
                                        <span>{pkg.persons} persons</span>
                                    </div>
                                </div>

                                <div className="package-footer">
                                    <div className="package-price">
                                        <span className="current-price">{pkg.price}</span>
                                        <span className="price-label">per person</span>
                                    </div>
                                    <Link
                                        to={`/booking?package=${encodeURIComponent(pkg.title)}&price=${pkg.price}`}
                                        className="btn btn-primary"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredPackages.length === 0 && (
                    <div className="no-packages">
                        <p>No packages found in this category.</p>
                    </div>
                )}
            </section>
        </div>
    );
}
