import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ServiceCarousel.css';

const services = [
    {
        id: 1,
        title: "Plumbing Services",
        description: "Fix leaks, unclog drains, and install clean fixtures.",
        image: "https://picsum.photos/800/600?random=1",
        link: "/services/plumbing"
    },
    {
        id: 2,
        title: "Electrical Repairs",
        description: "Safe and reliable electrical installations and repairs.",
        image: "https://picsum.photos/800/600?random=2",
        link: "/services/electrical"
    },
    {
        id: 3,
        title: "Home Cleaning",
        description: "Professional cleaning for a sparkling home.",
        image: "https://picsum.photos/800/600?random=3",
        link: "/services/cleaning"
    },
    {
        id: 4,
        title: "Carpentry Work",
        description: "Custom furniture, repairs, and woodwork.",
        image: "https://picsum.photos/800/600?random=4",
        link: "/services/carpentry"
    },
    {
        id: 5,
        title: "Appliance Repair",
        description: "Get your household appliances running like new.",
        image: "https://picsum.photos/800/600?random=5",
        link: "/services/appliance"
    }
];

const ServiceCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleItems, setVisibleItems] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setVisibleItems(1);
            } else if (window.innerWidth < 1024) {
                setVisibleItems(2);
            } else {
                setVisibleItems(3);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === services.length - visibleItems ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? services.length - visibleItems : prevIndex - 1
        );
    };

    return (
        <div className="carousel-container">
            <h2 className="carousel-title">Popular Services</h2>
            <div className="carousel-wrapper">
                <button className="carousel-btn prev" onClick={prevSlide} disabled={currentIndex === 0 && false}>
                    &lt;
                </button>

                <div className="carousel-track-container">
                    <div
                        className="carousel-track"
                        style={{ transform: `translateX(-${currentIndex * (100 / visibleItems)}%)` }}
                    >
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="carousel-slide"
                                style={{ flex: `0 0 ${100 / visibleItems}%` }}
                            >
                                <div className="service-card">
                                    <img src={service.image} alt={service.title} className="service-image" />
                                    <div className="service-content">
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                        <Link to={service.link} className="service-link">Learn More</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="carousel-btn next" onClick={nextSlide}>
                    &gt;
                </button>
            </div>
        </div>
    );
};

export default ServiceCarousel;
