import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    FixItNow
                </Link>
                <div className={`navbar-menu-icon ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
                <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <li>
                        <Link to="/" onClick={toggleMenu}>Home</Link>
                    </li>
                    <li>
                        <Link to="/services" onClick={toggleMenu}>Services</Link>
                    </li>
                    <li>
                        <Link to="/about" onClick={toggleMenu}>About Us</Link>
                    </li>
                    <li>
                        <Link to="/contact" onClick={toggleMenu}>Contact</Link>
                    </li>
                    <li>
                        <Link to="/login" className="nav-button login" onClick={toggleMenu}>Login</Link>
                    </li>
                    <li>
                        <Link to="/register" className="nav-button register" onClick={toggleMenu}>Register</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
