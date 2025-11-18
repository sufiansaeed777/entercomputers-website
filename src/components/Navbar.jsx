// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const offcanvasRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && offcanvasRef.current && !offcanvasRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav 
        className={`navbar navbar-dark fixed-top ${scrolled ? 'navbar-scrolled' : ''}`}
        style={{
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: scrolled ? '1px solid rgba(255, 0, 0, 0.3)' : 'none',
          padding: scrolled ? '0.5rem 0' : '1rem 0',
          transition: 'all 0.3s ease',
          zIndex: 1030,
        }}
      >
        <div className="container-fluid">
          {/* Brand & Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/logo.webp"
              alt="Enter Computers - Computer Repair Gravesend"
              style={{ 
                height: scrolled ? "35px" : "40px", 
                marginRight: "10px", 
                borderRadius: "50%",
                transition: 'height 0.3s ease',
                border: '2px solid var(--primary-red)',
              }}
            />
            <span style={{ 
              fontWeight: '700', 
              fontSize: scrolled ? '1.1rem' : '1.25rem',
              transition: 'font-size 0.3s ease',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ENTER COMPUTERS
            </span>
          </Link>

          {/* Hamburger (only on small screens) */}
          <button
            className="navbar-toggler border-0 d-lg-none"
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            style={{
              padding: '4px 8px',
              outline: 'none',
              boxShadow: 'none',
            }}
          >
            <span className="navbar-toggler-icon" />
          </button>

          {/* Desktop Menu (≥992px) - horizontal links */}
          <ul className="navbar-nav ms-auto d-none d-lg-flex flex-row align-items-center">
            <li className="nav-item me-4">
              <Link 
                className={`nav-link position-relative ${isActive('/') ? 'active' : ''}`} 
                to="/"
                style={{
                  color: isActive('/') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: '500',
                  transition: 'color 0.3s ease',
                }}
              >
                Home
                {isActive('/') && <span className="nav-indicator" />}
              </Link>
            </li>
            <li className="nav-item me-4">
              <Link 
                className={`nav-link position-relative ${isActive('/services') ? 'active' : ''}`} 
                to="/services"
                style={{
                  color: isActive('/services') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: '500',
                  transition: 'color 0.3s ease',
                }}
              >
                Services
                {isActive('/services') && <span className="nav-indicator" />}
              </Link>
            </li>
            <li className="nav-item me-4">
              <Link 
                className={`nav-link position-relative ${isActive('/about') ? 'active' : ''}`} 
                to="/about"
                style={{
                  color: isActive('/about') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: '500',
                  transition: 'color 0.3s ease',
                }}
              >
                About Us
                {isActive('/about') && <span className="nav-indicator" />}
            </Link>
            </li>
            <li className="nav-item">
              <Link 
                className="btn btn-primary" 
                to="/contact"
                style={{ 
                  padding: '8px 20px', 
                  fontSize: '0.9rem',
                  background: 'var(--primary-red)',
                  border: '1px solid var(--primary-red)',
                  borderRadius: '5px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#cc0000';
                  e.target.style.borderColor = '#cc0000';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'var(--primary-red)';
                  e.target.style.borderColor = 'var(--primary-red)';
                }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1040,
            display: 'block',
          }}
        />
      )}

      {/* Mobile Menu */}
      <div
        ref={offcanvasRef}
        className={`mobile-menu ${isOpen ? 'show' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          right: isOpen ? 0 : '-300px',
          width: '300px',
          height: '100vh',
          backgroundColor: '#0A0A0A',
          borderLeft: '1px solid rgba(255, 0, 0, 0.3)',
          transition: 'right 0.3s ease',
          zIndex: 1050,
          overflowY: 'auto',
        }}
      >
        <div style={{ 
          padding: '1rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <h5 style={{ color: 'var(--text-primary)', margin: 0 }}>
            ENTER COMPUTERS
          </h5>
          <button 
            type="button" 
            onClick={() => setIsOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '1.5rem',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
        <div style={{ padding: '1rem' }}>
          <ul className="navbar-nav">
            <li className="nav-item mb-3">
              <Link
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
                to="/"
                onClick={() => setIsOpen(false)}
                style={{
                  color: isActive('/') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: isActive('/') ? '600' : '400',
                  fontSize: '1.25rem',
                }}
              >
                Home
              </Link>
            </li>
            <li className="nav-item mb-3">
              <Link
                className={`nav-link ${isActive('/services') ? 'active' : ''}`}
                to="/services"
                onClick={() => setIsOpen(false)}
                style={{
                  color: isActive('/services') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: isActive('/services') ? '600' : '400',
                  fontSize: '1.25rem',
                }}
              >
                Services
              </Link>
            </li>
            <li className="nav-item mb-3">
              <Link
                className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                to="/about"
                onClick={() => setIsOpen(false)}
                style={{
                  color: isActive('/about') ? 'var(--primary-red)' : 'var(--text-primary)',
                  fontWeight: isActive('/about') ? '600' : '400',
                  fontSize: '1.25rem',
                }}
              >
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="btn btn-primary w-100"
                to="/contact"
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'var(--primary-red)',
                  border: '1px solid var(--primary-red)',
                  color: 'var(--text-primary)',
                  padding: '10px',
                  borderRadius: '5px',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#cc0000';
                  e.target.style.borderColor = '#cc0000';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'var(--primary-red)';
                  e.target.style.borderColor = 'var(--primary-red)';
                }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <style>{`
        .nav-link {
          position: relative;
          padding: 0.5rem 0;
        }
        
        .nav-link:hover {
          color: var(--primary-red) !important;
        }
        
        .nav-indicator {
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--primary-red);
          animation: slideIn 0.3s ease;
        }
        
        .navbar-scrolled {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        
        @media (min-width: 992px) {
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--primary-red);
            transition: width 0.3s ease;
          }
          
          .nav-link:hover::after {
            width: 100%;
          }
          
          .mobile-menu-overlay,
          .mobile-menu {
            display: none !important;
          }
        }
        
        @keyframes slideIn {
          from {
            width: 0;
            opacity: 0;
          }
          to {
            width: 100%;
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;