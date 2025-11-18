import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

function VirusRemoval() {
  return (
    <>
      <SEO 
        title="Virus Removal Gravesend | Spyware & Malware Removal Kent"
        description="Professional virus removal service in Gravesend. Fast spyware and malware removal. PC cleanup and protection. Call 01474 533808."
        keywords="virus removal gravesend, malware removal kent, spyware removal, pc cleanup gravesend"
        canonical="/services/virus-removal"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Virus Removal" }
        ]}
      />
      <div className="service-detail-page" style={{ backgroundColor: '#0A0A0A', minHeight: '100vh', paddingTop: '100px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb" style={{ backgroundColor: 'transparent' }}>
              <li className="breadcrumb-item"><Link to="/" style={{ color: 'var(--accent-green)' }}>Home</Link></li>
              <li className="breadcrumb-item"><Link to="/services" style={{ color: 'var(--accent-green)' }}>Services</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Virus Removal</li>
            </ol>
          </nav>

          <div className="row">
            <div className="col-lg-8">
              <h1 className="mb-4">Virus & Malware Removal in Gravesend</h1>
              
              <div className="modern-card p-4 mb-4">
                <h2 className="h3 mb-3" style={{ color: 'var(--accent-green)' }}>Professional Virus Removal Service</h2>
                <p>
                  Is your computer running slow? Pop-ups everywhere? Enter Computers provides professional 
                  virus removal services in Gravesend. We remove all types of malware, spyware, and viruses.
                </p>
                <ul className="service-list mt-3">
                  <li>✓ Complete virus and malware scanning</li>
                  <li>✓ Removal of all infections</li>
                  <li>✓ System optimization</li>
                  <li>✓ Security software installation</li>
                  <li>✓ Prevention advice</li>
                </ul>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Our Process</h3>
                <ol>
                  <li>Full system scan</li>
                  <li>Identify all threats</li>
                  <li>Safe removal of infections</li>
                  <li>System cleanup and optimization</li>
                  <li>Install protection software</li>
                </ol>
                <p className="mt-3">
                  <strong>Price:</strong> From £45 | <strong>Time:</strong> Usually same day
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="modern-card p-4 mb-4 sticky-top" style={{ top: '100px' }}>
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Need Virus Removal?</h3>
                <p className="mb-3">Fast, professional virus removal service</p>
                <div className="mb-3">
                  <strong>📞 Call:</strong> <a href="tel:01474533808" style={{ color: 'var(--accent-green)' }}>01474 533808</a>
                </div>
                <Link to="/contact" className="btn-modern btn-primary w-100 mb-3">
                  Get Help Now
                </Link>
                <Link to="/services" className="btn-modern btn-outline w-100">
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default VirusRemoval;