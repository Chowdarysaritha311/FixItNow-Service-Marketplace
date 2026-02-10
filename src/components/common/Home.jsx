import React from 'react';
import Navbar from './Navbar';
import ServiceCarousel from './ServiceCarousel';
import Footer from './Footer';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home">
            <Navbar />
            <div className="hero-container">
                <div className="hero-content">
                    <h1>Your Neighborhood Services, <span className="highlight">Simplified</span></h1>
                    <p>Find trusted local professionals for all your home repair and maintenance needs. Fast, reliable, and secure.</p>
                    <div className="hero-buttons">
                        <Link to="/services" className="hero-btn primary">Find a Pro</Link>
                        <Link to="/register" className="hero-btn secondary">Become a Provider</Link>
                    </div>
                </div>
            </div>
            <ServiceCarousel />
            <Footer />
        </div>
    );
};

export default Home;