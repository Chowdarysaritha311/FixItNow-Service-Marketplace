import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>FixItNow</h3>
                    <p>Your one-stop solution for all home services. Connecting you with trusted professionals in your neighborhood.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Services</h4>
                    <ul>
                        <li><Link to="/services/plumbing">Plumbing</Link></li>
                        <li><Link to="/services/electrical">Electrical</Link></li>
                        <li><Link to="/services/cleaning">Cleaning</Link></li>
                        <li><Link to="/services/carpentry">Carpentry</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p>Email: support@fixitnow.com</p>
                    <p>Phone: (555) 123-4567</p>
                    <p>Address: 123 Main St, Cityville, USA</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} FixItNow. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
