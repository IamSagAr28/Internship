import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    const [subscribeEmail, setSubscribeEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubscribe = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const response = await fetch("https://formsubmit.co/ajax/worldnestholiday@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    email: subscribeEmail,
                    _subject: "New Newsletter Subscription Request",
                    _template: "table"
                })
            });

            const data = await response.json();

            if (response.ok && data.success === "true") {
                setSubmitStatus({
                    type: 'success',
                    message: 'Subscribed successfully!'
                });
                setSubscribeEmail('');
                setTimeout(() => setSubmitStatus(null), 5000);
            } else {
                throw new Error(data.message || 'Subscription failed');
            }
        } catch (error) {
            console.error('Error subscribing:', error);
            setSubmitStatus({
                type: 'error',
                message: 'Error. Please try again.'
            });
            setTimeout(() => setSubmitStatus(null), 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* CTA Section - Adventure is Calling */}
            <section className="footer-cta-v2">
                <div className="footer-cta-container">
                    <div className="cta-image-v2">
                        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000" alt="Beach Adventure" />
                    </div>
                    <div className="cta-content-v2">
                        <div className="cta-brand">
                            <MapPin size={20} color="#FF5722" />
                            <span>WorldNest Holidays</span>
                        </div>
                        <h2 className="cta-heading">Adventure is calling – are you ready?</h2>
                        <p className="cta-description">Get ready to embark on unforgettable journeys with us, whether you're seeking adrenaline-pumping activities, relaxing escapes, Ready to new Start</p>
                        <Link to="/packages" className="btn-cta-primary">Explore Our Spots</Link>
                    </div>
                </div>
            </section>

            {/* Main Footer */}
            <footer className="footer-v2">
                <div className="container">
                    <div className="footer-grid-v2">
                        {/* Services Column 1 */}
                        <div className="footer-col-v2">
                            <h3>Links</h3>
                            <ul className="footer-links-v2">
                                <li><Link to="/about-us">About Us</Link></li>
                                <li><Link to="/packages">Packages</Link></li>
                                <li><Link to="/destinations">Destinations</Link></li>
                                <li><Link to="/blog">Travel Blog</Link></li>
                                <li><Link to="/gallery">Gallery</Link></li>
                                <li><Link to="/contact-us">Contact Us</Link></li>
                                <li><Link to="/seo-dashboard" style={{ opacity: 0.6, fontSize: '0.85rem' }}>SEO Audit Panel</Link></li>
                            </ul>
                        </div>

                        {/* Get In Touch */}
                        <div className="footer-col-v2">
                            <h3>Get In Touch</h3>
                            <ul className="contact-info-v2">
                                <li>
                                    <MapPin size={16} />
                                    <span>New Delhi, India</span>
                                </li>
                                <li>
                                    <Mail size={16} />
                                    <span>worldnestholiday@gmail.com</span>
                                </li>
                                <li>
                                    <Phone size={16} />
                                    <a href="tel:+919310413373" style={{ color: 'inherit', textDecoration: 'none' }}>+91 93104 13373</a>
                                </li>
                                <li className="social-links-footer">
                                    <div className="social-icons-v2">
                                        <a href="https://www.facebook.com/share/1BC2ZUN578/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                            <Facebook size={20} />
                                        </a>
                                        <a href="https://www.instagram.com/WorldNest_holidays?igsh=MW5yN2thN2V0enl1Mw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                            <Instagram size={20} />
                                        </a>
                                        <a href="https://wa.me/919310413373" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Chat">
                                            <MessageCircle size={20} />
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className="footer-col-v2 newsletter-col-v2">
                            <h3>Subscribe Our Newsletter to get more offer & Tips</h3>
                            <p className="newsletter-desc-v2">Stay connected & never miss out on exclusive deals from mountain and sea vacations</p>
                            <form onSubmit={handleSubscribe} className="newsletter-form-v2">
                                <input 
                                    type="email" 
                                    placeholder="Email Address" 
                                    value={subscribeEmail}
                                    onChange={(e) => setSubscribeEmail(e.target.value)}
                                    required
                                />
                                <button type="submit" className="btn-subscribe-v2" disabled={isSubmitting}>
                                    {isSubmitting ? '...' : 'Subscribe'}
                                </button>
                            </form>
                            {submitStatus && (
                                <p style={{
                                    fontSize: '0.85rem',
                                    color: submitStatus.type === 'success' ? '#4CAF50' : '#F44336',
                                    marginTop: '8px',
                                    marginBottom: '0',
                                    textAlign: 'left'
                                }}>
                                    {submitStatus.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="footer-bottom-v2">
                        <div className="footer-brand-large">WorldNest Holidays</div>
                        <div className="footer-copyright">
                            <div className="footer-legal">
                                <p>© 2025 <strong>WorldNest Holidays</strong>. All rights reserved | <Link to="/admin" style={{ color: '#38bdf8', textDecoration: 'none', marginLeft: '6px' }}>🔐 Admin Panel</Link></p>
                                <p className="developer-credit">Designed and Developed by <a href="https://www.limatsoftsolutions.co.in/" target="_blank" rel="noopener noreferrer">LI-MAT SOFT SOLUTIONS PVT LTD</a></p>
                            </div>
                            <div className="footer-scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M18 15l-6-6-6 6" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
