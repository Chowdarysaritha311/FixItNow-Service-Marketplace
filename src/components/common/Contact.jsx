import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => {
            setStatus('');
        }, 3000);
    };

    return (
        <div className="contact-page">
            <Navbar />
            <div className="contact-container">
                <div className="contact-content">
                    <h1>Get in Touch</h1>
                    <p>Have questions about our services? We're here to help!</p>

                    <div className="contact-wrapper">
                        <div className="contact-info">
                            <div className="info-item">
                                <h3>Visit Us</h3>
                                <p>123 Main Street<br />Cityville, State 12345</p>
                            </div>
                            <div className="info-item">
                                <h3>Call Us</h3>
                                <p>(555) 123-4567</p>
                            </div>
                            <div className="info-item">
                                <h3>Email Us</h3>
                                <p>support@fixitnow.com</p>
                            </div>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit}>
                            {status === 'success' && (
                                <div className="success-message">
                                    Message sent successfully! We'll get back to you soon.
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your Name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="How can we help you?"
                                    rows="5"
                                ></textarea>
                            </div>

                            <button type="submit" className="contact-btn">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contact;
