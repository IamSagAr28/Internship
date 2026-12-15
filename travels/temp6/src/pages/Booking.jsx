import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Check, Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Booking.css';

export default function Booking() {
    const { addInquiry, settings } = useData();
    const [searchParams] = useSearchParams();
    const prefilledPackage = searchParams.get('package') || '';
    const prefilledPrice = searchParams.get('price') || '';

    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        package: prefilledPackage,
        travelDate: '',
        guests: '2',
        specialRequests: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Save inquiry to Admin DataContext
            addInquiry({
                type: 'Booking',
                name: formData.name,
                mobile: formData.mobile,
                email: formData.email,
                package: formData.package,
                travelDate: formData.travelDate,
                guests: formData.guests,
                specialRequests: formData.specialRequests
            });

            const response = await fetch("https://formsubmit.co/ajax/worldnestholiday@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    mobile: formData.mobile,
                    email: formData.email,
                    package: formData.package,
                    travelDate: formData.travelDate,
                    guests: formData.guests,
                    specialRequests: formData.specialRequests || "None",
                    _subject: `New Tour Booking Request: ${formData.package} from ${formData.name}`,
                    _replyto: formData.email,
                    _template: "table"
                })
            });

            const data = await response.json();

            if (response.ok && (data.success === "true" || data.success === true || data.success === "success" || response.status === 200)) {
                setSubmitStatus({
                    type: 'success',
                    message: 'Thank you! Your booking request has been submitted successfully. We will contact you soon.'
                });
                setFormData({
                    name: '',
                    mobile: '',
                    email: '',
                    package: '',
                    travelDate: '',
                    guests: '2',
                    specialRequests: ''
                });
            } else {
                throw new Error(data.message || 'Failed to submit booking');
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            setSubmitStatus({
                type: 'error',
                message: `Submission failed: ${error.message || 'Please try again.'}`
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const tourPackages = [
        "Domestic",
        "International",
        "Honeymoon",
        "Family",
        "Corporate",
        "Customized Tours"
    ];

    return (
        <div className="page-wrapper">
            <div className="page-header booking-header">
                <div className="container">
                    <h1>Book Your Dream Tour</h1>
                    <p className="breadcrumbs">Home / Booking</p>
                </div>
            </div>

            <section className="container section-content">
                <div className="booking-grid">
                    {/* Booking Form */}
                    <div className="booking-form-container scroll-reveal-left">
                        <div className="booking-card">
                            <h2 className="form-title">Tour Booking Form</h2>
                            <p className="form-subtitle">Fill in your details and we'll get back to you within 24 hours</p>

                            {submitStatus && (
                                <div className={`submit-alert alert-${submitStatus.type}`} style={{
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    marginBottom: '20px',
                                    fontSize: '0.95rem',
                                    fontWeight: '500',
                                    border: '1px solid',
                                    backgroundColor: submitStatus.type === 'success' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
                                    color: submitStatus.type === 'success' ? '#2e7d32' : '#d32f2f',
                                    borderColor: submitStatus.type === 'success' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(244, 67, 54, 0.3)'
                                }}>
                                    {submitStatus.message}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="booking-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Mobile Number *</label>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            placeholder="+91 98765 43210"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Select Tour Package *</label>
                                    <select
                                        name="package"
                                        value={formData.package}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose a package</option>
                                        {tourPackages.map((pkg, index) => (
                                            <option key={index} value={pkg}>{pkg}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Travel Date *</label>
                                        <input
                                            type="date"
                                            name="travelDate"
                                            value={formData.travelDate}
                                            onChange={handleChange}
                                            min={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Number of Guests *</label>
                                        <select
                                            name="guests"
                                            value={formData.guests}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="1">1 Person</option>
                                            <option value="2">2 Persons</option>
                                            <option value="3">3 Persons</option>
                                            <option value="4">4 Persons</option>
                                            <option value="5">5 Persons</option>
                                            <option value="6+">6+ Persons</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Special Requests (Optional)</label>
                                    <textarea
                                        name="specialRequests"
                                        value={formData.specialRequests}
                                        onChange={handleChange}
                                        placeholder="Any special requirements or requests..."
                                        rows="4"
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-submit glow-on-hover" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner" style={{
                                                display: 'inline-block',
                                                width: '18px',
                                                height: '18px',
                                                border: '2px solid rgba(255,255,255,0.3)',
                                                borderRadius: '50%',
                                                borderTopColor: '#fff',
                                                animation: 'spin 1s linear infinite',
                                                marginRight: '8px'
                                            }}></span>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} />
                                            Submit Booking Request
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="booking-sidebar scroll-reveal-right">
                        {/* Why Book With Us */}
                        <div className="sidebar-card">
                            <h3>Why Book With Us?</h3>
                            <ul className="benefits-list">
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>Best Price Guarantee</span>
                                </li>
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>15+ Years Experience</span>
                                </li>
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>Expert Travel Guides</span>
                                </li>
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>24/7 Customer Support</span>
                                </li>
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>Flexible Cancellation</span>
                                </li>
                                <li>
                                    <Check size={18} color="#FF5722" />
                                    <span>Customizable Packages</span>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="sidebar-card contact-card">
                            <h3>Need Help?</h3>
                            <p className="contact-subtitle">Our travel experts are ready to assist you</p>

                            <div className="contact-item">
                                <Phone size={20} color="#FF5722" />
                                <div>
                                    <strong>Call Us</strong>
                                    <p><a href="tel:+919310413373" style={{ color: 'inherit', textDecoration: 'none' }}>+91 93104 13373</a></p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <Mail size={20} color="#FF5722" />
                                <div>
                                    <strong>Email Us</strong>
                                    <p>worldnestholiday@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <MapPin size={20} color="#FF5722" />
                                <div>
                                    <strong>Visit Us</strong>
                                    <p>New Delhi, India</p>
                                </div>
                            </div>
                        </div>

                        {/* Trust Badge */}
                        <div className="sidebar-card trust-card">
                            <div className="trust-icon">
                                <Check size={32} color="white" />
                            </div>
                            <h4>100% Secure Booking</h4>
                            <p>Your information is safe with us. We use industry-standard encryption.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
