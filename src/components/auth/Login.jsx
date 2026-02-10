import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import sideImage from '../../assets/auth_side_image.webp'; // Will be generated
import './Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const validate = () => {
        let newErrors = {};
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log('Login submitted:', formData);
            // Here you would typically call an API to login the user
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-content">
                <div className="auth-left">
                    <div className="auth-header">
                        <h2>Welcome Back</h2>
                        <p className="auth-subtitle">Login to your FixItNow account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? 'input-error' : ''}
                                placeholder="name@example.com"
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={errors.password ? 'input-error' : ''}
                                placeholder="Enter your password"
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>

                        <div className="form-actions">
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </div>

                        <button type="submit" className="auth-button">Sign In</button>
                    </form>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/register">Create an account</Link>
                    </p>
                </div>
                <div className="auth-right">
                    <img src={sideImage} alt="FixItNow Services" className="auth-image" />
                    <div className="auth-overlay">
                        <h3>Your neighborhood services, simplified.</h3>
                        <p>Join thousands of homeowners finding trusted professionals.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
