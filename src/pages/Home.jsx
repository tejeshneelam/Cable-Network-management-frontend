import React from 'react';
import '../styles/Home.css';
import Illustrator from '../assets/illustrator.jpg';
import Person1 from '../assets/person1.jpg';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../AuthContext';
const Home = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="homepage">
        {/* Navbar */}
        <header className="navbar">
            <div className="logo">Neelam's Network</div>
            <nav>
            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">About</a>
            <a href="#">Pricing</a>
            <a href="#">Newsletter</a>
            </nav>

                <div className="nav-buttons">
                {!user ? (
                    <>
                    {/* Not logged in -> show sign in */}
                    <Link to="/login">
                        <button className="signin-btn">Sign In Now</button>
                    </Link>
                    </>
                ) : (
                    <>
                    {/* Logged in -> welcome + role-specific links + logout */}
                    <span className="welcome-text">Welcome, {user.name || user.username || 'User'}</span>

                    {user.role === 'admin' && (
                        <Link to="/admin">
                        <button className="signin-btn">Admin</button>
                        </Link>
                    )}

                    {user.role === 'lco' && (
                        <Link to="/lco">
                        <button className="signin-btn">LCO</button>
                        </Link>
                    )}

                    <button className="signin-btn" onClick={handleLogout}>Logout</button>
                    </>
                )}
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Get The Latest Cable Service From Neelam’s Network</h1>
                        <p>High quality channels, quick installation and trusted LCOs.</p>
                        <div className="cta-buttons">
                            <button className="btn" onClick={() => navigate('/cable')}>Cable</button>
                            <button className="btn outline" onClick={() => navigate('/internet')}>Internet</button>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src={Illustrator} alt="Cable Illustration" />
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="services">
                <h2>Amazing <span className="highlight">Services & Features</span> For You</h2>
                <div className="service-cards">
                    <div className="card">
                        <h3>Cable Maintenance</h3>
                        <p>We provide 24/7 help for any cable setup issues.</p>
                    </div>
                    <div className="card">
                        <h3>Fast Installation</h3>
                        <p>Get connected within hours, not days.</p>
                    </div>
                    <div className="card">
                        <h3>Multi-Area Coverage</h3>
                        <p>LCOs assigned to every area for door-to-door service.</p>
                    </div>
                    <div className="card">
                        <h3>24/7 Support</h3>
                        <p>Admin and LCOs available for your service around the clock.</p>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about">
                <h2>About <span className="highlight">What We Do</span> & Who We Are</h2>
                <p className="about-description">With over 20 years in service, we’re dedicated to keeping homes connected across every street and lane. We resolve complaints, assist LCOs, and manage cable packages efficiently.</p>
                <div className="about-tags">
                    <span>Maintenance</span>
                    <span>24/7 Support</span>
                    <span>Quick Issue Resolution</span>
                    <span>Co-Development</span>
                </div>
                <button className="trial-btn">Start 14-Day Free Trial</button>
            </section>

            {/* Testimonials */}
            <section className="testimonials">
                <h2>What <span className="highlight">Our Clients Say</span> About Our Service</h2>
                <div className="testimonial-item">
                    <p>“Excellent service and fast setup. The best local cable service I’ve used.”</p>
                    <div className="user-info">
                        <img src={Person1} alt="User" />
                        <div>
                            <strong>David Martino</strong>
                            <span> , Nidadavole </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Plans */}
            <section className="pricing">
                <h2>We Have The Best <span className="highlight">Pre-Order Prices</span> You Can Get</h2>
                <div className="pricing-cards">
                    <div className="card">
                        <h3>Standard Plan</h3>
                        <p>₹199/month</p>
                        <ul>
                            <li>100+ Channels</li>
                            <li>Standard Add-ons</li>
                            <li>Free Maintenance</li>
                        </ul>
                        <button>Purchase This Plan Now</button>
                    </div>
                    <div className="card featured">
                        <h3>Business Plan</h3>
                        <p>₹399/month</p>
                        <ul>
                            <li>200+ Channels</li>
                            <li>HD Channels</li>
                            <li>Extended Support</li>
                        </ul>
                        <button>Purchase This Plan Now</button>
                    </div>
                    <div className="card">
                        <h3>Premium Plan</h3>
                        <p>₹599/month</p>
                        <ul>
                            <li>All Channels</li>
                            <li>OTT Add-ons</li>
                            <li>Fastest Network</li>
                        </ul>
                        <button>Purchase This Plan Now</button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="newsletter">
                    <h3>Join Our Mailing List To Receive The News & Latest Trends</h3>
                    <div className="newsletter-input">
                        <input type="email" placeholder="Your Email" />
                        <button>Subscribe Now</button>
                    </div>
                </div>
                <div className="footer-links">
                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <p>Coimbatore, TN, India</p>
                        <p>+91 98765 43210</p>
                        <p>support@neelamcable.in</p>
                    </div>
                    <div className="footer-section">
                        <h4>Useful Links</h4>
                        <p>Home</p>
                        <p>Services</p>
                        <p>Packages</p>
                        <p>About</p>
                    </div>
                    <div className="footer-section">
                        <h4>About Our Company</h4>
                        <p>Neelam’s Communication Network is a trusted local cable service for over two decades.</p>
                    </div>
                </div>
                <div className="copyright">
                    <p>© 2025 Neelam's Communication Network. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
