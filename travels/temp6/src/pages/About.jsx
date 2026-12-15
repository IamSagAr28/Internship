import './PageBase.css';

export default function About() {
    return (
        <div className="page-wrapper">
            <div className="page-header about-header">
                <div className="container">
                    <h1>About WorldNest Holidays</h1>
                    <p className="breadcrumbs">Home / About Us</p>
                </div>
            </div>

            <section className="container section-content">
                <div className="grid grid-cols-2 gap-8 items-center">
                    <div className="text-content scroll-reveal-left">
                        <h2 className="text-primary gradient-text">Your Trusted Travel Partner</h2>
                        <p className="mb-4">
                            <strong>WorldNest Holidays</strong> is a premier travel agency dedicated to creating exceptional domestic and international tour experiences. Since 2015, we have been crafting memorable journeys for thousands of satisfied travelers across India and beyond.
                        </p>

                        <h3 className="mt-6 mb-2">Our Experience & Expertise</h3>
                        <p className="mb-4">
                            With over <strong>15 years of expertise</strong> in the travel industry, our team of seasoned travel professionals brings unmatched knowledge and passion to every tour package we design. Whether you're planning a romantic honeymoon, a family vacation, or an adventure with friends, we have the perfect package for you.
                        </p>

                        <h3 className="mt-6 mb-2">Our Vision & Mission</h3>
                        <p className="mb-2">
                            <strong>Vision:</strong> To become a trusted global travel brand.
                        </p>
                        <p>
                            <strong>Mission:</strong> Personalized travel solutions with quality service.
                        </p>

                        <h3 className="mt-6 mb-2">What Sets Us Apart</h3>
                        <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: 'var(--text-light)' }}>
                            <li>15+ years of proven track record</li>
                            <li>500+ destinations worldwide</li>
                            <li>Expert travel guides and support team</li>
                            <li>Customizable tour packages</li>
                            <li>24/7 customer support</li>
                            <li>Best price guarantee</li>
                            <li>100% customer satisfaction focus</li>
                        </ul>
                    </div>

                    <div className="image-content scroll-reveal-right">
                        <div className="image-zoom-container">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000"
                                alt="WorldNest Holidays Team"
                                className="rounded-lg shadow-lg"
                            />
                        </div>
                        <div className="mt-8 p-6 bg-light rounded-lg card-hover">
                            <h3 className="text-center mb-4">Customer Satisfaction is Our Priority</h3>
                            <p className="text-center text-sm">
                                We prioritize your satisfaction above all else. From the moment you contact us until you return home with beautiful memories, we are with you every step of the way to ensure a seamless and memorable journey.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 gap-8 mt-12 scroll-reveal" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                    <div className="stat-box text-center p-6 bg-light rounded-lg card-hover">
                        <h2 className="text-primary gradient-text" style={{ fontSize: '3rem', marginBottom: '10px' }}>70+</h2>
                        <p style={{ fontWeight: 600 }}>Destinations Covered</p>
                    </div>
                    <div className="stat-box text-center p-6 bg-light rounded-lg card-hover">
                        <h2 className="text-primary gradient-text" style={{ fontSize: '3rem', marginBottom: '10px' }}>96%</h2>
                        <p style={{ fontWeight: 600 }}>Customer Satisfaction</p>
                    </div>
                    <div className="stat-box text-center p-6 bg-light rounded-lg card-hover">
                        <h2 className="text-primary gradient-text" style={{ fontSize: '3rem', marginBottom: '10px' }}>10+</h2>
                        <p style={{ fontWeight: 600 }}>Years Experience</p>
                    </div>
                    <div className="stat-box text-center p-6 bg-light rounded-lg card-hover">
                        <h2 className="text-primary gradient-text" style={{ fontSize: '3rem', marginBottom: '10px' }}>1,200+</h2>
                        <p style={{ fontWeight: 600 }}>Repeat Customers</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
