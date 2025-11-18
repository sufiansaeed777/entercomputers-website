import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

function LaptopRepair() {
  return (
    <>
      <SEO 
        title="Laptop Repair Gravesend | Screen Replacement & Keyboard Repair"
        description="Professional laptop repair services in Gravesend, Kent. Same-day screen replacement, keyboard repair, battery replacement. Call 01474 533808 for free quote."
        keywords="laptop repair gravesend, laptop screen replacement kent, keyboard repair gravesend, laptop battery replacement"
        canonical="/services/laptop-repair"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Laptop Repair" }
        ]}
      />
      <div className="service-detail-page" style={{ backgroundColor: '#0A0A0A', minHeight: '100vh', paddingTop: '100px' }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb" style={{ backgroundColor: 'transparent' }}>
              <li className="breadcrumb-item"><Link to="/" style={{ color: 'var(--accent-green)' }}>Home</Link></li>
              <li className="breadcrumb-item"><Link to="/services" style={{ color: 'var(--accent-green)' }}>Services</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Laptop Repair</li>
            </ol>
          </nav>

          <div className="row">
            <div className="col-lg-8">
              <h1 className="mb-4">Laptop Repair Services in Gravesend</h1>
              
              <div className="modern-card p-4 mb-4">
                <h2 className="h3 mb-3" style={{ color: 'var(--accent-green)' }}>Professional Laptop Repair & Upgrades</h2>
                <p>
                  Enter Computers is Gravesend's leading laptop repair specialist. Located at 203 Parrock Street, 
                  we provide fast, reliable laptop repair services for all brands including Dell, HP, Lenovo, 
                  ASUS, Acer, and Apple MacBooks.
                </p>
                <p>
                  Our certified technicians have over 10 years of experience diagnosing and repairing laptop 
                  issues. Whether you need a screen replacement, keyboard repair, or performance upgrade, 
                  we offer same-day service with transparent pricing starting from £25.
                </p>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Common Laptop Repairs We Handle</h3>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="service-list">
                      <li>✓ Laptop Screen Replacement (LCD/LED)</li>
                      <li>✓ Keyboard Replacement & Repair</li>
                      <li>✓ Battery Replacement & Testing</li>
                      <li>✓ Charging Port Repair</li>
                      <li>✓ Motherboard Repair</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="service-list">
                      <li>✓ Hard Drive/SSD Upgrades</li>
                      <li>✓ RAM Memory Upgrades</li>
                      <li>✓ Overheating Issues</li>
                      <li>✓ Liquid Damage Repair</li>
                      <li>✓ Hinge Repair & Replacement</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Laptop Screen Replacement Gravesend</h3>
                <p>
                  Cracked or broken laptop screen? We stock replacement screens for most laptop models and 
                  can typically complete screen replacements within 24 hours. Our screen replacement service 
                  includes:
                </p>
                <ul>
                  <li>Free diagnosis and quote</li>
                  <li>Genuine replacement screens with warranty</li>
                  <li>Professional installation by certified technicians</li>
                  <li>Same-day service for common models</li>
                  <li>Competitive prices starting from £65</li>
                </ul>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Why Choose Enter Computers?</h3>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="feature-box">
                      <h4>🚀 Fast Service</h4>
                      <p>Same-day repairs for most issues. Emergency service available.</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-box">
                      <h4>💰 Fair Pricing</h4>
                      <p>No fix, no fee policy. Free diagnosis and competitive rates.</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-box">
                      <h4>🔧 Expert Technicians</h4>
                      <p>Certified professionals with 10+ years experience.</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-box">
                      <h4>✅ Warranty</h4>
                      <p>All repairs covered by our comprehensive warranty.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="modern-card p-4 mb-4 sticky-top" style={{ top: '100px' }}>
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Get Quick Quote</h3>
                <p className="mb-3">Need laptop repair in Gravesend? Contact us now!</p>
                <div className="mb-3">
                  <strong>📞 Call:</strong> <a href="tel:01474533808" style={{ color: 'var(--accent-green)' }}>01474 533808</a>
                </div>
                <div className="mb-3">
                  <strong>📍 Visit:</strong> 203 Parrock Street, Gravesend, DA12 1EW
                </div>
                <div className="mb-3">
                  <strong>⏰ Hours:</strong> Mon-Sat 10am-6pm
                </div>
                <Link to="/contact" className="btn-modern btn-primary w-100 mb-3">
                  Get Free Quote
                </Link>
                <Link to="/services" className="btn-modern btn-outline w-100">
                  View All Services
                </Link>
              </div>

              <div className="modern-card p-4">
                <h4 className="mb-3" style={{ color: 'var(--accent-green)' }}>Service Areas</h4>
                <p className="small">
                  We provide laptop repair services throughout Gravesend and surrounding areas including:
                </p>
                <ul className="small">
                  <li>Gravesend Town Centre</li>
                  <li>Northfleet</li>
                  <li>Dartford</li>
                  <li>Swanscombe</li>
                  <li>Greenhithe</li>
                  <li>Meopham</li>
                  <li>Cobham</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LaptopRepair;