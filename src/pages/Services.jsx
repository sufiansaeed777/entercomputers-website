// src/pages/Services.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

function Services() {
  const services = [
    { name: 'Lost Data Recovery', icon: '💾', description: 'Recover important files and documents', link: '/services/data-recovery' },
    { name: 'Data Backup', icon: '☁️', description: 'Secure cloud and local backup solutions' },
    { name: 'Password Removal', icon: '🔓', description: 'Windows and BIOS password recovery' },
    { name: 'Spyware Removal', icon: '🛡️', description: 'Complete virus and malware protection', link: '/services/virus-removal' },
    { name: 'Wireless & Network Installation', icon: '📡', description: 'Home and business network setup' },
    { name: 'All Computer Upgrades', icon: '⚡', description: 'RAM, SSD, GPU upgrades and more', link: '/services/computer-upgrades' },
    { name: 'Laptop Upgrades & Repair', icon: '💻', description: 'Screen, keyboard, battery replacement', link: '/services/laptop-repair' },
    { name: 'Custom Built PCs', icon: '🖥️', description: 'Gaming and workstation builds', link: '/services/gaming-pc' },
    { name: 'Consumables & Peripherals', icon: '🖱️', description: 'Keyboards, mice, cables and accessories' },
    { name: 'Tablet PCs & Phone Repair', icon: '📱', description: 'Screen repair and battery replacement' },
  ];

  return (
    <>
      <SEO 
        title="Computer Repair Services"
        description="Professional computer repair services in Gravesend. Data recovery, virus removal, laptop repair, custom gaming PC builds. Call 01474 533808."
        keywords="computer repair services, laptop screen repair, virus removal Gravesend, data recovery Kent"
        canonical="/services"
      />
      <div
        className="services-page"
      style={{
        backgroundImage: 'url("/services-bg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* Dark overlay for readability */}
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.85)',
          minHeight: '100vh',
          padding: '100px 0 50px',
        }}
      >
        <div className="container">
          <h1 className="text-center mb-5 animate-fadeInUp">Our Services</h1>

          {/* Gaming PC Specialist Card */}
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="gradient-border animate-fadeInUp">
                <div className="modern-card text-center" style={{ background: 'rgba(0, 255, 136, 0.05)' }}>
                  <div className="mb-3">
                    <div className="service-icon" style={{ fontSize: '4rem' }}>🎮</div>
                  </div>
                  <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>
                    Specialist In Building Gaming PC
                  </h3>
                  <p style={{ color: '#E0E0E0' }}>
                    Custom gaming rigs built to your specifications. RGB lighting, liquid cooling, 
                    and maximum performance guaranteed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="row g-4">
            {services.map((service, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-4">
                {service.link ? (
                  <Link to={service.link} style={{ textDecoration: 'none' }}>
                    <div 
                      className="service-card h-100 animate-fadeInUp" 
                      style={{ animationDelay: `${idx * 0.1}s`, cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-start">
                        <div 
                          className="service-icon me-3" 
                          style={{ fontSize: '2.5rem', minWidth: '60px' }}
                        >
                          {service.icon}
                        </div>
                        <div>
                          <h5 className="mb-2">{service.name}</h5>
                          <p className="mb-0 small" style={{ color: '#E0E0E0' }}>{service.description}</p>
                          <p className="mb-0 mt-2" style={{ color: 'var(--accent-green)', fontSize: '0.9rem' }}>Learn more →</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div 
                    className="service-card h-100 animate-fadeInUp" 
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="d-flex align-items-start">
                      <div 
                        className="service-icon me-3" 
                        style={{ fontSize: '2.5rem', minWidth: '60px' }}
                      >
                        {service.icon}
                      </div>
                      <div>
                        <h5 className="mb-2">{service.name}</h5>
                        <p className="mb-0 small" style={{ color: '#E0E0E0' }}>{service.description}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-5">
            <div className="glass-effect p-5 animate-fadeInUp" style={{ animationDelay: '1s' }}>
              <h3 className="mb-3">Need Our Services?</h3>
              <p className="mb-4" style={{ color: '#E0E0E0' }}>
                Get professional IT support from certified technicians
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a href="/contact" className="btn-modern btn-primary">
                  Get Free Quote
                </a>
                <a href="tel:01474533808" className="btn-modern btn-outline">
                  Call: 01474 533808
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Services;