import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import './PageBase.css';
import './Contact.css';

export default function Contact() {
    const { addInquiry } = useData();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Save contact inquiry to DataContext
            addInquiry({
                type: 'Contact',
                name: formData.name,
                mobile: formData.phone,
                email: formData.email,
                package: formData.subject || 'General Contact',
                specialRequests: formData.message
            });

            const response = await fetch("https://formsubmit.co/ajax/worldnestholiday@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    subject: formData.subject,
                    message: formData.message,
                    _subject: `New Contact Form Enquiry from ${formData.name}`,
                    _replyto: formData.email,
                    _template: "table"
                })
            });

            const data = await response.json();

            if (response.ok && (data.success === "true" || data.success === true || data.success === "success" || response.status === 200)) {
                setSubmitStatus({
                    type: 'success',
                    message: 'Thank you! Your inquiry has been sent successfully. We will get back to you soon.'
                });
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            } else {
                throw new Error(data.message || 'Failed to send message');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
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

    return (
        <div className="page-wrapper">
            <div className="page-header contact-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p className="breadcrumbs">Home / Contact</p>
                </div>
            </div>

            <section className="container section-content">
                <div className="text-center mb-10 scroll-reveal">
                    <h2 className="section-title gradient-text">Get In Touch</h2>
                    <p className="section-subtitle">Have questions? We're here to help you plan your perfect journey</p>
                </div>

                <div className="contact-grid">
                    {/* Contact Info Cards */}
                    <div className="contact-info-section scroll-reveal-left">
                        <div className="info-card card-hover">
                            <div className="info-icon">
                                <Phone size={28} color="white" />
                            </div>
                            <div className="info-content">
                                <h3>Phone Number</h3>
                                <p><a href="tel:+919310413373" style={{ color: 'inherit', textDecoration: 'none' }}>+91 93104 13373</a></p>
                                <small>Mon - Sat: 9:00 AM to 7:00 PM</small>
                            </div>
                        </div>

                        <div className="info-card card-hover">
                            <div className="info-icon">
                                <Mail size={28} color="white" />
                            </div>
                            <div className="info-content">
                                <h3>Email Address</h3>
                                <p>worldnestholiday@gmail.com</p>
                                <small>We'll respond within 24 hours</small>
                            </div>
                        </div>

                        <div className="info-card card-hover">
                            <div className="info-icon">
                                <MapPin size={28} color="white" />
                            </div>
                            <div className="info-content">
                                <h3>Office Address</h3>
                                <p>WorldNest Holidays Pvt Ltd</p>
                                <p>New Delhi, India</p>
                            </div>
                        </div>

                        <div className="info-card card-hover">
                            <div className="info-icon">
                                <Clock size={28} color="white" />
                            </div>
                            <div className="info-content">
                                <h3>Working Hours</h3>
                                <p>Monday - Saturday</p>
                                <p>9:00 AM - 7:00 PM</p>
                                <small>Sunday: Closed</small>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-section scroll-reveal-right">
                        <div className="contact-form-card">
                            <h3>Send Us a Message</h3>
                            <p className="form-description">Fill out the form below and we'll get back to you as soon as possible</p>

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

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label>Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>

                                <div className="form-row">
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
                                        <label>Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 98765 43210"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Subject *</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="What's this about?"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us more about your inquiry..."
                                        rows="6"
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-send glow-on-hover" disabled={isSubmitting}>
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
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Google Map */}
                <div className="map-section scroll-reveal">
                    <h3 className="map-title">Find Us on Map</h3>
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754721612!3d28.52733857599026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1674567890123!5m2!1sen!2sin"
                            width="100%"
                            height="450"
                            style={{ border: 0, borderRadius: 'var(--radius)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="World Nest Holidays Location"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
}
