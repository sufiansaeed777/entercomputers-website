import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

function ComputerUpgrades() {
  return (
    <>
      <SEO 
        title="Computer Upgrades Gravesend | PC & Laptop Upgrades Kent"
        description="Professional computer upgrade services in Gravesend. RAM, SSD, graphics card upgrades. Speed up your PC or laptop. Call 01474 533808."
        keywords="computer upgrades gravesend, pc upgrades kent, laptop upgrade, ssd upgrade gravesend, ram upgrade"
        canonical="/services/computer-upgrades"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Computer Upgrades" }
        ]}
      />
      <div className="service-detail-page" style={{ backgroundColor: '#0A0A0A', minHeight: '100vh', paddingTop: '100px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb" style={{ backgroundColor: 'transparent' }}>
              <li className="breadcrumb-item"><Link to="/" style={{ color: 'var(--accent-green)' }}>Home</Link></li>
              <li className="breadcrumb-item"><Link to="/services" style={{ color: 'var(--accent-green)' }}>Services</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Computer Upgrades</li>
            </ol>
          </nav>

          <div className="row">
            <div className="col-lg-8">
              <h1 className="mb-4">Computer & Laptop Upgrades in Gravesend</h1>
              
              <div className="modern-card p-4 mb-4">
                <h2 className="h3 mb-3" style={{ color: 'var(--accent-green)' }}>Speed Up Your Computer</h2>
                <p>
                  Is your computer running slow? Before buying a new one, consider an upgrade! 
                  Enter Computers provides professional PC and laptop upgrade services in Gravesend.
                </p>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Popular Upgrades</h3>
                <div className="row">
                  <div className="col-md-6">
                    <h4 className="h5">Hardware Upgrades:</h4>
                    <ul className="service-list">
                      <li>✓ SSD Installation (massive speed boost)</li>
                      <li>✓ RAM Memory Upgrade</li>
                      <li>✓ Graphics Card Upgrade</li>
                      <li>✓ Power Supply Upgrade</li>
                      <li>✓ CPU Cooler Installation</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h4 className="h5">Benefits:</h4>
                    <ul className="service-list">
                      <li>✓ 10x faster boot times with SSD</li>
                      <li>✓ Run multiple programs smoothly</li>
                      <li>✓ Better gaming performance</li>
                      <li>✓ Extend computer lifespan</li>
                      <li>✓ Cost-effective solution</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Upgrade Pricing</h3>
                <ul>
                  <li><strong>SSD Upgrade:</strong> From £65 (including 240GB SSD)</li>
                  <li><strong>RAM Upgrade:</strong> From £45 (including 8GB RAM)</li>
                  <li><strong>Graphics Card:</strong> From £150 (depending on model)</li>
                  <li><strong>Installation Only:</strong> £25 (if you provide parts)</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="modern-card p-4 mb-4 sticky-top" style={{ top: '100px' }}>
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Upgrade Your PC Today</h3>
                <p className="mb-3">Free consultation and quote</p>
                <div className="mb-3">
                  <strong>📞 Call:</strong> <a href="tel:01474533808" style={{ color: 'var(--accent-green)' }}>01474 533808</a>
                </div>
                <Link to="/contact" className="btn-modern btn-primary w-100 mb-3">
                  Get Upgrade Quote
                </Link>
                <div className="mt-3">
                  <h4 className="h6">Related Services:</h4>
                  <Link to="/services/laptop-repair" className="d-block mb-2" style={{ color: 'var(--accent-green)' }}>
                    → Laptop Repair
                  </Link>
                  <Link to="/services/gaming-pc" className="d-block" style={{ color: 'var(--accent-green)' }}>
                    → Gaming PC Builds
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ComputerUpgrades;