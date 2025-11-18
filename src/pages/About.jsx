// src/pages/About.jsx
import React from 'react';
import SEO from '../components/SEO';

function About() {
  const milestones = [
    { year: '2014', title: 'Founded', description: 'Started serving Gravesend community' },
    { year: '2016', title: 'Expanded', description: 'Added custom PC building services' },
    { year: '2018', title: 'Digital Services', description: 'Launched web development division' },
    { year: '2024', title: 'Leading Provider', description: 'Top IT services in Kent' },
  ];

  return (
    <>
      <SEO 
        title="About Us - Computer Repair Experts"
        description="Enter Computers has been Gravesend's trusted computer repair shop since 2014. Expert technicians, fast service, affordable prices."
        keywords="about Enter Computers, computer shop history, IT support team Gravesend"
        canonical="/about"
      />
      <div
        className="about-page"
      style={{
        backgroundImage: 'url("/about-image.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.9)',
          minHeight: '100vh',
          padding: '100px 0 50px',
        }}
      >
        <div className="container">
          <h1 className="text-center mb-5 animate-fadeInUp">About Enter Computers</h1>
          
          {/* Main Content */}
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="modern-card glass-effect p-5 animate-fadeInUp">
                <p className="fs-5 mb-4">
                  Enter Computers is a leading computer repair and IT solutions provider based in Gravesend, Kent. 
                  With over a decade of experience, we specialize in professional laptop repair, desktop computer repair, 
                  data recovery, virus removal, and hardware upgrades.
                </p>
                <p className="fs-5 mb-4">
                  Our certified technicians also build custom PCs tailored for both gaming and office environments, 
                  ensuring high performance at competitive prices. We are dedicated to offering comprehensive IT support 
                  for both residential and business clients.
                </p>
                <p className="fs-5">
                  In addition to expert computer repair services, we provide cloud services, network installations, 
                  and digital solutions to help you stay ahead in the fast-paced digital world.
                </p>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="row justify-content-center mt-5">
            <div className="col-lg-8">
              <div className="gradient-border animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <div className="modern-card text-center p-5">
                  <h2 className="mb-4">Our Mission</h2>
                  <p className="fs-5" style={{ color: '#E0E0E0' }}>
                    To deliver reliable, affordable, and cutting-edge technology solutions that empower 
                    our customers to achieve more. Whether you need urgent repairs, routine maintenance, 
                    or strategic IT consulting, we have the expertise and experience to serve all your 
                    technology needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-5 pt-5">
            <h2 className="text-center mb-5 animate-fadeInUp">Our Journey</h2>
            <div className="row g-4">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="col-md-6 col-lg-3">
                  <div 
                    className="service-card h-100 text-center animate-fadeInUp" 
                    style={{ animationDelay: `${idx * 0.1 + 0.5}s` }}
                  >
                    <h3 className="text-primary mb-3">{milestone.year}</h3>
                    <h5 className="mb-3">{milestone.title}</h5>
                    <p className="small" style={{ color: '#E0E0E0' }}>{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="row mt-5 pt-5">
            <div className="col-12">
              <h2 className="text-center mb-5 animate-fadeInUp">Why Choose Us</h2>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="glass-effect p-4 h-100 animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
                    <div className="text-center mb-3" style={{ fontSize: '3rem' }}>⚡</div>
                    <h5 className="text-center mb-3">Fast Service</h5>
                    <p className="text-center" style={{ color: '#E0E0E0' }}>
                      Quick turnaround times with most repairs completed within 24-48 hours
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="glass-effect p-4 h-100 animate-fadeInUp" style={{ animationDelay: '1s' }}>
                    <div className="text-center mb-3" style={{ fontSize: '3rem' }}>✅</div>
                    <h5 className="text-center mb-3">Certified Experts</h5>
                    <p className="text-center" style={{ color: '#E0E0E0' }}>
                      Qualified technicians with certifications from major technology vendors
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="glass-effect p-4 h-100 animate-fadeInUp" style={{ animationDelay: '1.1s' }}>
                    <div className="text-center mb-3" style={{ fontSize: '3rem' }}>💷</div>
                    <h5 className="text-center mb-3">Affordable Pricing</h5>
                    <p className="text-center" style={{ color: '#E0E0E0' }}>
                      Competitive rates with transparent pricing and no hidden charges
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default About;