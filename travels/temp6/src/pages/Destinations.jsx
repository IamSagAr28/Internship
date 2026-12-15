import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Destinations.css';

export default function Destinations() {
  const { destinations } = useData();
  const [filter, setFilter] = useState('All');

  const filteredDestinations = filter === 'All' 
    ? destinations 
    : destinations.filter(d => d.category === filter);

  return (
    <div className="page-wrapper">
      <div className="page-header destinations-header">
        <div className="container">
          <h1>Top Travel Destinations</h1>
          <p className="breadcrumbs">Home / Destinations</p>
        </div>
      </div>

      <section className="container section-content">
        <div className="destinations-intro text-center mb-10 scroll-reveal">
          <h2 className="section-title gradient-text">Explore the World's Best Spots</h2>
          <p className="section-subtitle">Handpicked domestic and international travel spots carefully curated for unforgettable holiday experiences.</p>
        </div>

        {/* Filter Buttons */}
        <div className="category-filter scroll-reveal">
          {['All', 'Domestic', 'International'].map((cat) => (
            <button
              key={cat}
              className={`category-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <div className="destinations-grid">
          {filteredDestinations.map((dest, idx) => (
            <div 
              key={dest.id} 
              className="destination-card scroll-reveal" 
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="dest-image-wrapper">
                <img src={dest.image} alt={dest.name} className="dest-card-image" loading="lazy" />
                <span className="dest-badge">{dest.category}</span>
              </div>
              <div className="dest-card-body">
                <div className="dest-location-header">
                  <MapPin size={18} className="icon-orange" />
                  <h3>{dest.name}</h3>
                </div>
                <p className="dest-card-desc">{dest.description}</p>
                
                <div className="dest-highlights">
                  <strong>Highlights:</strong>
                  <ul>
                    {dest.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="dest-card-footer">
                  <Link to={dest.packagesLink} className="btn-explore-packages">
                    View Packages <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
