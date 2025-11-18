// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reviews from '../components/Reviews';

function Home() {
  // Array of hero images with alt text
  const heroImages = [
    { src: '/home1.jpg', alt: 'Computer repair shop in Gravesend - Enter Computers storefront' },
    { src: '/home2.webp', alt: 'Professional laptop repair service in Gravesend Kent' },
    { src: '/home3.jpg', alt: 'PC hardware repair and upgrade services Gravesend' },
  ];

  // State to track which image is currently showing
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cycle through images every 5 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [heroImages.length]);

  // The hero background is whichever image is at `currentIndex`
  const currentImage = heroImages[currentIndex];

  return (
    <>
      <SEO 
        canonical="/"
        keywords="computer repair near me, laptop repair service, PC repair Gravesend, gaming PC builder Kent"
      />
      <div className="home-page">
      {/* Hero Section with Full-Screen Slideshow */}
      <div
        className="hero-modern"
        role="img"
        aria-label={currentImage.alt}
        style={{
          backgroundImage: `url("${currentImage.src}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '70vh',
          transition: 'background-image 1s ease-in-out',
        }}
        loading="lazy"
      >
        {/* Dark overlay for better text contrast */}
        <div className="hero-overlay" />
        {/* Centered Text in front */}
        <div className="hero-content animate-fadeInUp">
          <h1 className="mb-4">
            Computer Repair Gravesend - PC &amp; Laptop Repair
          </h1>
          <p className="fs-4 mb-4" style={{ color: '#E0E0E0' }}>
            Fast IT Support, Laptop Fix &amp; PC Repair Services in Gravesend Kent
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/contact" className="btn-modern btn-primary">
              Get Quote Now
            </Link>
            <Link to="/services" className="btn-modern btn-outline">
              View Services
            </Link>
          </div>
        </div>
      </div>

      {/* Pricing Highlights */}
      <div className="container py-5">
        <h2 className="text-center mb-5 animate-fadeInUp">Our Key Services</h2>
        <div className="row">
          {/* Box 1 */}
          <div className="col-12 col-md-4 mb-4">
            <div className="service-card h-100 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <div className="icon-wrapper mb-3">
                <div className="service-icon" style={{ fontSize: '3rem' }}>🔧</div>
              </div>
              <h5 className="mb-3">Repair From</h5>
              <p className="price">£25.00</p>
              <p style={{ color: '#E0E0E0' }}>Professional repairs for all devices</p>
              <Link to="/services/laptop-repair" className="mt-2 d-inline-block" style={{ color: 'var(--accent-green)', fontSize: '0.9rem' }}>
                Laptop Repair Services →
              </Link>
            </div>
          </div>
          {/* Box 2 */}
          <div className="col-12 col-md-4 mb-4">
            <div className="service-card h-100 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="icon-wrapper mb-3">
                <div className="service-icon" style={{ fontSize: '3rem' }}>🚗</div>
              </div>
              <h5 className="mb-3">Call Out From</h5>
              <p className="price">£45.00</p>
              <p style={{ color: '#E0E0E0' }}>On-site service at your location</p>
            </div>
          </div>
          {/* Box 3 */}
          <div className="col-12 col-md-4 mb-4">
            <div className="service-card h-100 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <div className="icon-wrapper mb-3">
                <div className="service-icon" style={{ fontSize: '3rem' }}>💻</div>
              </div>
              <h5 className="mb-3">Second User High Spec</h5>
              <p className="price">From £99</p>
              <p style={{ color: '#E0E0E0' }}>Pre-owned Laptops &amp; Desktops</p>
            </div>
          </div>
        </div>
        {/* New Row for Additional Boxes */}
        <div className="row mt-5">
          {/* Box 4: Specialist In */}
          <div className="col-12 mb-4 d-flex justify-content-center">
            <div className="gradient-border animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
              <div className="modern-card text-center" style={{ background: 'rgba(0, 255, 136, 0.05)' }}>
                <div className="mb-3">
                  <div className="service-icon" style={{ fontSize: '3rem' }} aria-hidden="true">🎮</div>
                </div>
                <h5 className="mb-2">Specialist In</h5>
                <p className="fs-5 mb-0" style={{ color: 'var(--accent-green)' }}>
                  Building Gaming PC
                </p>
                <Link to="/services/gaming-pc" className="mt-2 d-inline-block text-white" style={{ fontSize: '0.9rem' }}>
                  View Gaming PC Builds →
                </Link>
              </div>
            </div>
          </div>
          {/* Box 5: Digital & IT Services */}
          <div className="col-12 mb-4">
            <div className="gradient-border animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <div className="modern-card">
                <h3 className="text-center mb-4">Digital &amp; IT Services</h3>
                <div className="row g-3">
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">🌐</div>
                      <small>Website &amp; App Development</small>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">📱</div>
                      <small>Digital Marketing</small>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">☁️</div>
                      <small>Cloud Services</small>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">🎨</div>
                      <small>Graphic Design</small>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">🎬</div>
                      <small>Video Creation/Editing</small>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="glass-effect p-3 text-center h-100">
                      <div className="mb-2" aria-hidden="true">🔍</div>
                      <small>SEO &amp; Digital Art</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About/Why Choose Us */}
      <div className="mt-5 py-5">
        <div className="container">
          <div className="modern-card glass-effect text-center p-5">
            <h2 className="mb-4">Why Choose Enter Computers?</h2>
            <div className="row g-4 mt-3">
              <div className="col-md-3 col-6">
                <div className="text-center">
                  <div className="fs-1 mb-2">10+</div>
                  <p style={{ color: '#E0E0E0' }}>Years Experience</p>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="text-center">
                  <div className="fs-1 mb-2">24h</div>
                  <p style={{ color: '#E0E0E0' }}>Quick Turnaround</p>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="text-center">
                  <div className="fs-1 mb-2">100%</div>
                  <p style={{ color: '#E0E0E0' }}>Customer Satisfaction</p>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="text-center">
                  <div className="fs-1 mb-2">£25+</div>
                  <p style={{ color: '#E0E0E0' }}>Affordable Pricing</p>
                </div>
              </div>
            </div>
            <p className="mt-4 mx-auto" style={{ maxWidth: '700px', color: '#E0E0E0' }}>
              Certified technicians providing exceptional service. We handle data recovery, virus removal, 
              hardware upgrades, and custom PC builds. Your trusted technology partner in Gravesend.
            </p>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <Reviews />

      {/* SEO Content Section - Hidden but readable by search engines */}
      <div className="container py-5">
        <div className="seo-content">
          <h2 className="h3 mb-4">Computer Repair Services in Gravesend, Kent</h2>
          <p className="mb-3">
            Welcome to Enter Computers, Gravesend's premier computer repair shop located at 203 Parrock Street, DA12 1EW. 
            Since 2014, we've been providing professional computer repair services to residents and businesses throughout 
            Gravesend, Dartford, Northfleet, and surrounding areas in Kent.
          </p>
          
          <h3 className="h4 mb-3">Expert Laptop & PC Repair Near You</h3>
          <p className="mb-3">
            Looking for "computer repair near me" in Gravesend? Our certified technicians specialize in same-day laptop 
            repair, desktop PC troubleshooting, and emergency IT support. Whether you need virus removal, data recovery, 
            or hardware upgrades, we offer affordable solutions starting from just £25.
          </p>
          
          <h3 className="h4 mb-3">Comprehensive Computer Services</h3>
          <ul className="mb-3">
            <li>Laptop Screen Replacement & Repair in Gravesend</li>
            <li>Gaming PC Builds & Custom Computer Assembly</li>
            <li>Data Recovery & Backup Solutions</li>
            <li>Virus & Malware Removal Services</li>
            <li>Hardware Upgrades (RAM, SSD, Graphics Cards)</li>
            <li>Business IT Support & Maintenance</li>
            <li>Mac Repair & Apple Device Services</li>
          </ul>
          
          <h3 className="h4 mb-3">Why Choose Enter Computers Gravesend?</h3>
          <p className="mb-3">
            As Gravesend's trusted computer repair specialists, we pride ourselves on transparent pricing, quick 
            turnaround times, and exceptional customer service. Our shop is open Monday to Saturday 10am-5pm (closed Sunday), offering both 
            walk-in repairs and on-site callout services throughout Kent.
          </p>
          
          <p className="mb-3">
            <strong>Service Areas:</strong> Gravesend, Dartford, Northfleet, Swanscombe, Greenhithe, Longfield, 
            Meopham, Cobham, and all surrounding Kent areas. We're conveniently located near Gravesend Railway Station 
            and offer free parking for customers.
          </p>
          
          <p>
            <strong>Contact us today on 01474 533808</strong> for a free quote or visit our shop for immediate assistance. 
            Emergency repairs available with our 24-hour turnaround service. Enter Computers - Where Technology Meets 
            Reliability in Gravesend, Kent.
          </p>
        </div>
      </div>
      </div>
    </>
  );
}

export default Home;