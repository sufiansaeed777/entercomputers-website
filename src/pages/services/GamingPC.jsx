import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

function GamingPC() {
  return (
    <>
      <SEO 
        title="Gaming PC Builder Gravesend | Custom Gaming Computer Builds Kent"
        description="Custom gaming PC builds in Gravesend. RTX 4090, RGB builds, liquid cooling. Professional gaming computer assembly from £599. Call 01474 533808."
        keywords="gaming pc builder gravesend, custom gaming pc kent, gaming computer build, rgb gaming pc gravesend"
        canonical="/services/gaming-pc"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Gaming PC Builds" }
        ]}
      />
      <div className="service-detail-page" style={{ backgroundColor: '#0A0A0A', minHeight: '100vh', paddingTop: '100px' }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb" style={{ backgroundColor: 'transparent' }}>
              <li className="breadcrumb-item"><Link to="/" style={{ color: 'var(--accent-green)' }}>Home</Link></li>
              <li className="breadcrumb-item"><Link to="/services" style={{ color: 'var(--accent-green)' }}>Services</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Gaming PC Builds</li>
            </ol>
          </nav>

          <div className="row">
            <div className="col-lg-8">
              <h1 className="mb-4">Custom Gaming PC Builder in Gravesend</h1>
              
              <div className="modern-card p-4 mb-4">
                <h2 className="h3 mb-3" style={{ color: 'var(--accent-green)' }}>🎮 Professional Gaming PC Builds</h2>
                <p>
                  Enter Computers is Gravesend's premier custom gaming PC builder. We specialize in creating 
                  high-performance gaming rigs tailored to your exact needs and budget. From entry-level 
                  eSports machines to extreme 4K gaming beasts, we build it all.
                </p>
                <p>
                  Our gaming PC specialists stay up-to-date with the latest hardware trends, ensuring your 
                  custom build delivers maximum FPS, stunning visuals, and future-proof performance. Every 
                  gaming PC we build includes professional cable management, optimized cooling, and a 
                  comprehensive warranty.
                </p>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Pre-Configured Gaming PC Builds</h3>
                
                <div className="gaming-build mb-4 p-3" style={{ border: '1px solid var(--accent-green)', borderRadius: '10px' }}>
                  <h4>⚡ Entry Gaming Build - £599</h4>
                  <ul className="mb-0">
                    <li>AMD Ryzen 5 5600 / Intel Core i5-12400F</li>
                    <li>NVIDIA RTX 4060 8GB / AMD RX 7600</li>
                    <li>16GB DDR4 3200MHz RGB RAM</li>
                    <li>500GB NVMe SSD</li>
                    <li>550W 80+ Bronze PSU</li>
                    <li>RGB Gaming Case with Tempered Glass</li>
                  </ul>
                  <p className="mb-0 mt-2"><strong>Perfect for:</strong> 1080p High Settings, eSports, Streaming</p>
                </div>

                <div className="gaming-build mb-4 p-3" style={{ border: '1px solid var(--accent-green)', borderRadius: '10px' }}>
                  <h4>🚀 Performance Build - £999</h4>
                  <ul className="mb-0">
                    <li>AMD Ryzen 7 7700X / Intel Core i7-13700K</li>
                    <li>NVIDIA RTX 4070 12GB</li>
                    <li>32GB DDR5 5600MHz RGB RAM</li>
                    <li>1TB NVMe Gen4 SSD</li>
                    <li>750W 80+ Gold Modular PSU</li>
                    <li>Premium RGB Case + AIO Liquid Cooling</li>
                  </ul>
                  <p className="mb-0 mt-2"><strong>Perfect for:</strong> 1440p Ultra, VR Gaming, Content Creation</p>
                </div>

                <div className="gaming-build mb-4 p-3" style={{ border: '1px solid var(--accent-green)', borderRadius: '10px' }}>
                  <h4>💎 Ultimate Build - £1999+</h4>
                  <ul className="mb-0">
                    <li>AMD Ryzen 9 7950X / Intel Core i9-13900K</li>
                    <li>NVIDIA RTX 4090 24GB</li>
                    <li>64GB DDR5 6000MHz RGB RAM</li>
                    <li>2TB NVMe Gen4 SSD + 4TB HDD</li>
                    <li>1000W 80+ Platinum PSU</li>
                    <li>Premium Case + Custom Loop Cooling</li>
                  </ul>
                  <p className="mb-0 mt-2"><strong>Perfect for:</strong> 4K Ultra, Ray Tracing, Professional Workloads</p>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Custom Build Options</h3>
                <div className="row">
                  <div className="col-md-6">
                    <h4 className="h5">Performance Options:</h4>
                    <ul className="service-list">
                      <li>✓ Latest Intel & AMD Processors</li>
                      <li>✓ NVIDIA RTX 40-Series GPUs</li>
                      <li>✓ High-Speed DDR5 Memory</li>
                      <li>✓ NVMe Gen4/5 SSDs</li>
                      <li>✓ Custom Overclocking</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h4 className="h5">Aesthetic Options:</h4>
                    <ul className="service-list">
                      <li>✓ Full RGB Lighting Sync</li>
                      <li>✓ Custom Cable Sleeving</li>
                      <li>✓ Tempered Glass Cases</li>
                      <li>✓ Liquid Cooling (AIO/Custom)</li>
                      <li>✓ Vertical GPU Mounting</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Our Gaming PC Build Process</h3>
                <ol>
                  <li className="mb-2"><strong>Consultation:</strong> Discuss your gaming needs, preferred titles, and budget</li>
                  <li className="mb-2"><strong>Component Selection:</strong> We recommend the best parts for your requirements</li>
                  <li className="mb-2"><strong>Professional Assembly:</strong> Expert build with premium thermal paste and cable management</li>
                  <li className="mb-2"><strong>Testing & Optimization:</strong> Stress testing, driver updates, and performance tuning</li>
                  <li className="mb-2"><strong>Delivery & Setup:</strong> Collection or local delivery with optional home setup</li>
                </ol>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Why Build with Enter Computers?</h3>
                <ul>
                  <li><strong>Expert Knowledge:</strong> 10+ years building gaming PCs in Gravesend</li>
                  <li><strong>Quality Parts:</strong> Only genuine components from authorized distributors</li>
                  <li><strong>Competitive Pricing:</strong> Better value than pre-built systems</li>
                  <li><strong>Local Support:</strong> Ongoing support and upgrades available</li>
                  <li><strong>Warranty:</strong> 2-year warranty on all builds</li>
                  <li><strong>Fast Turnaround:</strong> Most builds completed within 3-5 days</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="modern-card p-4 mb-4 sticky-top" style={{ top: '100px' }}>
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Start Your Build</h3>
                <p className="mb-3">Ready to build your dream gaming PC?</p>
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
                  Get Custom Quote
                </Link>
                <Link to="/services" className="btn-modern btn-outline w-100">
                  View All Services
                </Link>
              </div>

              <div className="modern-card p-4 mb-4">
                <h4 className="mb-3" style={{ color: 'var(--accent-green)' }}>Popular Upgrades</h4>
                <ul className="list-unstyled">
                  <li className="mb-2">🌈 <strong>RGB Everything:</strong> +£50-200</li>
                  <li className="mb-2">❄️ <strong>Liquid Cooling:</strong> +£80-300</li>
                  <li className="mb-2">⚡ <strong>Faster Storage:</strong> +£50-150</li>
                  <li className="mb-2">🎮 <strong>Gaming Peripherals:</strong> From £30</li>
                  <li className="mb-2">🖥️ <strong>Gaming Monitors:</strong> From £150</li>
                </ul>
              </div>

              <div className="modern-card p-4">
                <h4 className="mb-3" style={{ color: 'var(--accent-green)' }}>Finance Available</h4>
                <p className="small">
                  Spread the cost of your gaming PC with our finance options. 
                  0% interest available on builds over £500.
                </p>
                <p className="small">
                  <strong>Example:</strong> £999 build = £83/month over 12 months
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default GamingPC;