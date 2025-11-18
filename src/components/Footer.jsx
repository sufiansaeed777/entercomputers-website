// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="mt-auto"
      style={{
        backgroundColor: 'var(--dark-bg)',
        borderTop: '1px solid rgba(255, 0, 0, 0.2)',
        color: 'var(--text-primary)',
        padding: '3rem 0 1rem',
      }}
    >
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Company Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="mb-3" style={{ color: 'var(--primary-red)' }}>Enter Computers</h5>
            <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
              Your trusted technology partner in Gravesend. Professional computer repair, 
              custom PC builds, and IT solutions since 2014.
            </p>
            <div className="d-flex gap-3">
              <a 
                href="tel:01474533808" 
                className="text-decoration-none hover-primary"
                style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}
                aria-label="Call us at 01474 533808"
              >
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">📞</span>
              </a>
              <a
                href="mailto:info@enter-computers.co.uk"
                className="text-decoration-none hover-primary"
                style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}
                aria-label="Email us at info@enter-computers.co.uk"
              >
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">✉️</span>
              </a>
              <a 
                href="https://maps.google.com/?q=203+Parrock+Street+Gravesend+Kent+DA12+1EW" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none hover-primary"
                style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}
                aria-label="Visit us at 203 Parrock Street, Gravesend, Kent"
              >
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">📍</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none hover-primary" style={{ color: 'var(--text-secondary)' }}>
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/services" className="text-decoration-none hover-primary" style={{ color: 'var(--text-secondary)' }}>
                  Services
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-decoration-none hover-primary" style={{ color: 'var(--text-secondary)' }}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none hover-primary" style={{ color: 'var(--text-secondary)' }}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6">
            <h6 className="mb-3">Popular Services</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <span className="small" style={{ color: 'var(--text-secondary)' }}>• Computer Repair</span>
              </li>
              <li className="mb-2">
                <span className="small" style={{ color: 'var(--text-secondary)' }}>• Gaming PC Builds</span>
              </li>
              <li className="mb-2">
                <span className="small" style={{ color: 'var(--text-secondary)' }}>• Data Recovery</span>
              </li>
              <li>
                <span className="small" style={{ color: 'var(--text-secondary)' }}>• Website Development</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h6 className="mb-3">Visit Us</h6>
            <p className="small mb-2" style={{ color: 'var(--text-secondary)' }}>
              203 Parrock Street<br />
              Gravesend, Kent<br />
              DA12 1EW
            </p>
            <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
              <strong>Hours:</strong><br />
              Mon-Sat: 10AM - 5PM<br />
              Sun: Closed
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-3 border-top border-dark">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                © {currentYear} Enter Computers. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                Repairs from £25 | Call: 01474 533808 | Website created by <a href="https://softeefi.co.uk" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Softeefi</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-primary:hover {
          color: var(--primary-red) !important;
        }
      `}</style>
    </footer>
  );
}

export default Footer;