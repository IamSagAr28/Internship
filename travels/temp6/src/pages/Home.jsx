import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Clock, Users, Calendar, Check, ChevronDown, Heart, Car, Plane, Home as HomeIcon, Monitor } from 'lucide-react';
import { useData } from '../context/DataContext';
import './Home.css';

// Stats Component
function StatsCounter({ value, label }) {
    return (
        <div className="stat-item">
            <h2 className="stat-value">{value}</h2>
            <p className="stat-label">{label}</p>
        </div>
    );
}

// Client Avatars Component
function ClientAvatars() {
    return (
        <div className="client-section">
            <div className="client-count">10m+</div>
            <p className="client-text">Trusted clients / happy clients</p>
            <div className="avatar-group">
                <div className="avatar" style={{ backgroundImage: 'url(https://i.pravatar.cc/150?img=1)' }}></div>
                <div className="avatar" style={{ backgroundImage: 'url(https://i.pravatar.cc/150?img=2)' }}></div>
                <div className="avatar" style={{ backgroundImage: 'url(https://i.pravatar.cc/150?img=3)' }}></div>
                <div className="avatar-more">+</div>
            </div>
        </div>
    );
}

export default function Home() {
    const { packages } = useData();
    const navigate = useNavigate();
    const [heroTab, setHeroTab] = useState('Holidays');
    const [heroSearch, setHeroSearch] = useState('');

    const handleHeroSearch = () => {
        if (heroSearch.trim()) {
            navigate(`/packages?destination=${encodeURIComponent(heroSearch.trim())}`);
        } else {
            let cat = 'Honeymoon'; // Default for Holidays if honeymoon or similar
            if (heroTab === 'Holidays') cat = 'Honeymoon'; 
            if (heroTab === 'Hotel Deals') cat = 'Domestic'; // Just as an example mapping
            if (heroTab === 'Group Holidays') cat = 'Group';
            navigate(`/packages?category=${cat}`);
        }
    };

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-bg" style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070)'
                }}></div>
                <div className="overlay"></div>
                <div className="container hero-content">
                    <h1 className="hero-title">Discover Your Dream Destination with WorldNest Holidays</h1>
                    <p className="hero-subtitle">Experience unforgettable domestic and international tours crafted with care. Your adventure begins here.</p>

                    {/* Tabbed Search Bar */}
                    <div className="hero-search-box">
                        <div className="hero-tabs">
                            {['Holidays', 'Hotel Deals', 'Group Holidays'].map(tab => (
                                <button
                                    key={tab}
                                    className={`hero-tab-btn ${heroTab === tab ? 'active' : ''}`}
                                    onClick={() => setHeroTab(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="hero-search-row">
                            <input
                                type="text"
                                className="hero-search-input"
                                placeholder="Search For Your Holiday Destination"
                                value={heroSearch}
                                onChange={e => setHeroSearch(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleHeroSearch()}
                            />
                            <button className="hero-search-btn" onClick={handleHeroSearch}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                            </button>
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <div className="hero-badges">
                        <div className="hero-badge-item">
                            <span className="hero-badge-icon">✈️</span>
                            <div>
                                <strong>1000+ Vacation</strong>
                                <span>IDEAS IN OVER 60+ COUNTRIES</span>
                            </div>
                        </div>
                        <div className="hero-badge-item">
                            <span className="hero-badge-icon">🌍</span>
                            <div>
                                <strong>Best Price</strong>
                                <span>GUARANTEE</span>
                            </div>
                        </div>
                        <div className="hero-badge-item">
                            <span className="hero-badge-icon">📅</span>
                            <div>
                                <strong>Holidays available</strong>
                                <span>ON EASY EMI'S</span>
                            </div>
                        </div>
                        <div className="hero-badge-item">
                            <span className="hero-badge-icon">⭐</span>
                            <div>
                                <strong>Rated 4.7 on ★★★★</strong>
                                <span>GOOGLE BY ACTUAL TRAVELLERS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Destination Gallery Section */}
            <section className="destination-gallery">
                <div className="container">
                    <div className="gallery-grid">
                        <div className="gallery-item large" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000)' }}>
                            <div className="gallery-overlay">
                                <h3>Bali</h3>
                                <p>Island Paradise</p>
                            </div>
                        </div>

                        <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600)' }}>
                            <div className="gallery-overlay">
                                <h3>Maldives</h3>
                                <p>Luxury Escape</p>
                            </div>
                        </div>

                        <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800)' }}>
                            <div className="gallery-overlay">
                                <h3>Thailand</h3>
                                <p>Exotic Temples</p>
                            </div>
                        </div>

                        <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=600)' }}>
                            <div className="gallery-overlay">
                                <h3>Dubai</h3>
                                <p>Modern Oasis</p>
                            </div>
                        </div>

                        <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=600)' }}>
                            <div className="gallery-overlay">
                                <h3>Singapore</h3>
                                <p>Garden City</p>
                            </div>
                        </div>

                        <div className="gallery-item wide" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200)' }}>
                            <div className="gallery-overlay">
                                <h3>Vietnam</h3>
                                <p>Eastern Gem</p>
                            </div>
                        </div>

                        <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=600)' }}>
                            <div className="gallery-overlay">
                                <h3>Malaysia</h3>
                                <p>Tropical Haven</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section">
                <div className="container">
                    <div className="about-modern-grid">
                        {/* Left Column - Title and Image */}
                        <div className="about-left">
                            <div className="about-header">
                                <h2 className="section-title-modern">
                                    Creating <span className="text-gradient">Unforgettable Journeys</span> with WorldNest Holidays
                                </h2>
                                <p className="about-subtitle-modern">
                                    We are started with 2010, <span className="highlight-orange">15+</span> years of excellence
                                </p>
                            </div>

                            <div className="about-image-card">
                                <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600" alt="Travel Destination" />
                                <div className="image-badge">01</div>
                            </div>
                        </div>

                        {/* Center Column - Main Image & Trust Badge */}
                        <div className="about-center">
                            <div className="about-main-image">
                                <img src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600" alt="Colosseum" />
                            </div>
                            <div className="trust-badge-modern">
                                <div className="badge-icon-modern">
                                    <MapPin size={32} color="white" />
                                </div>
                                <h4>Trusted & Secure</h4>
                                <p>Your safety and trust are our top priorities.</p>
                            </div>
                        </div>

                        {/* Right Column - Description and Features */}
                        <div className="about-right">
                            <p className="about-description-modern">
                                We believe travel is more than just a trip—it's an experience that shapes your life. Our mission is to create unforgettable journeys that combine adventure, comfort, and authentic cultural encounters.
                            </p>

                            <div className="feature-grid-modern">
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Destination Search & Filters</span>
                                </div>
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Blog & Travel Guides</span>
                                </div>
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Pricing & Discounts</span>
                                </div>
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Online Booking System</span>
                                </div>
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Live Chat Support</span>
                                </div>
                                <div className="feature-item-modern">
                                    <Check size={18} color="#FF5722" />
                                    <span>Reviews & Ratings</span>
                                </div>
                            </div>

                            <Link to="/about" className="btn-learn-more">Learn More About Us</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Special Offers Section - Exact match to image */}
            <section className="promo-section-v2">
                <div className="container">
                    <div className="promo-grid-v2">
                        {/* Column 1: Text + Landscape */}
                        <div className="promo-col-v2">
                            <div className="promo-intro-v2">
                                <h2 className="promo-title-v2">Special offers sort time adventures</h2>
                                <p className="promo-subtitle-v2">Don't miss out our exclusive special deals, designed make your dream vacation more affordable than ever.</p>
                            </div>
                            <div className="promo-card-v2 image-only mt-4">
                                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000" alt="Lake Landscape" />
                            </div>
                        </div>

                        {/* Column 2: Camping + Orange Experience */}
                        <div className="promo-col-v2">
                            <div className="promo-card-v2 image-only">
                                <img src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800" alt="Camping Tent" />
                            </div>
                            <div className="promo-card-v2 experience-card-orange mt-4">
                                <h3>18+ years of experience in travel services</h3>
                                <div className="guide-info-v2">
                                    <img src="https://i.pravatar.cc/100?img=12" alt="Guide" className="avatar-v2" />
                                    <div className="guide-text-v2">
                                        <strong>Mickel z Ponkoz</strong>
                                        <span>Travel guide</span>
                                    </div>
                                    <div className="plane-icon-v2">
                                        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 2">
                                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 3: Tall Hotel Card */}
                        <div className="promo-col-v2">
                            <div className="promo-card-v2 hotel-premium-card">
                                <div className="hotel-premium-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000)' }}>
                                    <div className="hotel-premium-overlay"></div>
                                    <div className="hotel-premium-content">
                                        <span className="discount-tag-v2">23% Discount</span>
                                        <h3 className="hotel-title-v2">Hotel & Resort</h3>
                                        <div className="price-booking-v2">
                                            <div className="price-v2">
                                                <div className="line-v2"></div>
                                                <div className="price-text-v2">
                                                    <strong>$1500</strong>
                                                    <span>per night 4 star rating</span>
                                                </div>
                                            </div>
                                            <button className="btn-book-v2">Book Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Travel Assistance Section - Exact match to image */}
            <section className="assistance-section">
                <div className="container">
                    <div className="assistance-header">
                        <h2>All-in-one travel assistance</h2>
                        <p>Crafting journeys, creating memories plan smarter, travel better</p>
                    </div>

                    <div className="assistance-grid">
                        <div className="assistance-item">
                            <div className="assistance-icon-v2 orange-light">
                                <Plane size={24} color="#FF5722" />
                            </div>
                            <h4>Flight Booking & Reservation</h4>
                            <p>Take the stress to travel with our seamless flight booking and reservation services.</p>
                        </div>

                        <div className="assistance-item">
                            <div className="assistance-icon-v2 orange-light">
                                <HomeIcon size={24} color="#FF5722" />
                            </div>
                            <h4>Hotel & Resort Accommodation</h4>
                            <p>Enjoy a perfect stay with our carefully selected hotels and resorts.</p>
                        </div>

                        <div className="assistance-item">
                            <div className="assistance-icon-v2 orange-light">
                                <Monitor size={24} color="#FF5722" />
                            </div>
                            <h4>Visa & Travel Assistance</h4>
                            <p>Travel confidently with our comprehensive Visa & Travel Assistance services.</p>
                        </div>

                        <div className="assistance-item">
                            <div className="assistance-icon-v2 orange-light">
                                <Users size={24} color="#FF5722" />
                            </div>
                            <h4>Customized & Private Tours</h4>
                            <p>We design itineraries that match your interests, schedule, and budget.</p>
                        </div>

                        <div className="assistance-item">
                            <div className="assistance-icon-v2 orange-light">
                                <Car size={24} color="#FF5722" />
                            </div>
                            <h4>Transport Services</h4>
                            <p>Reliable and comfortable transportation for a hassle-free travel experience across all destinations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Unlimited Travel Experience Section */}
            <section className="parallax-stats-section">
                <div className="parallax-stats-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000)' }}>
                    <div className="parallax-overlay-dark"></div>
                    <div className="container">
                        <div className="glass-stats-card">
                            <div className="glass-content-header">
                                <h2>Unlimited travel experience</h2>
                                <p>Crafting journeys, creating memories plan smarter, travel better</p>
                            </div>

                            <div className="glass-stats-grid">
                                <div className="glass-stat-item">
                                    <div className="glass-stat-icon">
                                        <Users size={32} />
                                    </div>
                                    <div className="glass-stat-text">
                                        <strong>8,000+</strong>
                                        <span>Happy Travelers</span>
                                    </div>
                                </div>

                                <div className="glass-stat-item">
                                    <div className="glass-stat-icon">
                                        <MapPin size={32} />
                                    </div>
                                    <div className="glass-stat-text">
                                        <strong>2,000+</strong>
                                        <span>Tours Successfully Planned</span>
                                    </div>
                                </div>

                                <div className="glass-stat-item">
                                    <div className="glass-stat-icon">
                                        <Heart size={32} />
                                    </div>
                                    <div className="glass-stat-text">
                                        <strong>70+</strong>
                                        <span>Destinations Covered</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tour Packages Section */}
            <section className="packages-section">
                <div className="container">
                    <h2 className="section-title-center">Popular Tour Packages</h2>
                    <p className="section-subtitle-center">Explore our handpicked <span className="highlight-orange">international</span> tour packages</p>

                    <div className="packages-grid">
                        {packages.filter(p => p.categories.includes('International')).slice(0, 4).map((tour, idx) => (
                            <div key={idx} className="tour-card-new">
                                <div className="tour-image" style={{ backgroundImage: `url(${tour.image})` }}>
                                    <button className="wishlist-btn"><Heart size={18} /></button>
                                </div>
                                <div className="tour-card-body">
                                    <div className="tour-rating">
                                        {[...Array(tour.rating)].map((_, i) => <span key={i}>⭐</span>)}
                                        <span className="rating-text">{tour.rating}.0</span>
                                    </div>
                                    <div className="tour-price-tag">Starting From <strong>{tour.price}</strong></div>
                                    <h3 className="tour-title-new">{tour.title}</h3>
                                    <div className="tour-meta">
                                        <span><MapPin size={14} /> {tour.location.split(',')[0]}</span>
                                        <span><Calendar size={14} /> {tour.days}</span>
                                        <span><Users size={14} /> {tour.persons}</span>
                                    </div>
                                    <Link to={`/booking?package=${encodeURIComponent(tour.title)}`} className="btn btn-primary" style={{ width: '100%', marginTop: '15px' }}>Book Now</Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <Link to="/packages" className="btn btn-outline">View All Packages</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
