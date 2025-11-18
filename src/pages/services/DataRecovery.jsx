import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

function DataRecovery() {
  return (
    <>
      <SEO 
        title="Data Recovery Gravesend | Lost File Recovery & Hard Drive Repair"
        description="Professional data recovery services in Gravesend. Recover lost files, photos, documents from damaged hard drives. No data, no fee. Call 01474 533808."
        keywords="data recovery gravesend, hard drive recovery kent, lost file recovery, photo recovery gravesend"
        canonical="/services/data-recovery"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Data Recovery" }
        ]}
      />
      <div className="service-detail-page" style={{ backgroundColor: '#0A0A0A', minHeight: '100vh', paddingTop: '100px' }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb" style={{ backgroundColor: 'transparent' }}>
              <li className="breadcrumb-item"><Link to="/" style={{ color: 'var(--accent-green)' }}>Home</Link></li>
              <li className="breadcrumb-item"><Link to="/services" style={{ color: 'var(--accent-green)' }}>Services</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Data Recovery</li>
            </ol>
          </nav>

          <div className="row">
            <div className="col-lg-8">
              <h1 className="mb-4">Data Recovery Services in Gravesend</h1>
              
              <div className="modern-card p-4 mb-4">
                <h2 className="h3 mb-3" style={{ color: 'var(--accent-green)' }}>Professional Data Recovery Solutions</h2>
                <p>
                  Lost important files? Don't panic! Enter Computers specializes in data recovery from all 
                  types of storage devices. Our Gravesend data recovery experts have successfully recovered 
                  millions of files for customers throughout Kent.
                </p>
                <p>
                  With our advanced data recovery tools and clean room facilities, we can recover data from 
                  damaged, corrupted, or failed hard drives, SSDs, USB drives, and memory cards. We operate 
                  on a "No Data, No Fee" policy - you only pay if we successfully recover your files.
                </p>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>What We Can Recover</h3>
                <div className="row">
                  <div className="col-md-6">
                    <h4 className="h5">File Types:</h4>
                    <ul className="service-list">
                      <li>✓ Documents (Word, Excel, PDF)</li>
                      <li>✓ Photos & Videos</li>
                      <li>✓ Music & Audio Files</li>
                      <li>✓ Email & Databases</li>
                      <li>✓ Accounting Files</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h4 className="h5">Storage Devices:</h4>
                    <ul className="service-list">
                      <li>✓ Hard Drives (HDD)</li>
                      <li>✓ Solid State Drives (SSD)</li>
                      <li>✓ USB Flash Drives</li>
                      <li>✓ Memory Cards (SD, CF)</li>
                      <li>✓ External Hard Drives</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Common Data Loss Scenarios</h3>
                <ul>
                  <li><strong>Accidental Deletion:</strong> Accidentally deleted files or emptied recycle bin</li>
                  <li><strong>Hardware Failure:</strong> Clicking hard drives, dead drives, or read/write errors</li>
                  <li><strong>Logical Damage:</strong> Corrupted files, formatted drives, or partition loss</li>
                  <li><strong>Physical Damage:</strong> Dropped devices, water damage, or fire damage</li>
                  <li><strong>Virus Attack:</strong> Ransomware, malware, or virus corruption</li>
                </ul>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Our Data Recovery Process</h3>
                <div className="timeline">
                  <div className="timeline-item mb-3">
                    <h4>1. Free Evaluation</h4>
                    <p>Bring your device to our Gravesend shop for a free assessment. We'll diagnose the issue and provide a quote.</p>
                  </div>
                  <div className="timeline-item mb-3">
                    <h4>2. Recovery Attempt</h4>
                    <p>Our technicians use specialized tools to recover your data safely without further damage.</p>
                  </div>
                  <div className="timeline-item mb-3">
                    <h4>3. File Verification</h4>
                    <p>We verify recovered files and show you a file list before you commit to payment.</p>
                  </div>
                  <div className="timeline-item">
                    <h4>4. Data Transfer</h4>
                    <p>Your recovered data is transferred to a new storage device of your choice.</p>
                  </div>
                </div>
              </div>

              <div className="modern-card p-4 mb-4">
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Why Choose Enter Computers for Data Recovery?</h3>
                <ul>
                  <li><strong>No Data, No Fee:</strong> You only pay if we successfully recover your files</li>
                  <li><strong>High Success Rate:</strong> Over 95% success rate on recoverable drives</li>
                  <li><strong>Fast Service:</strong> Most recoveries completed within 24-48 hours</li>
                  <li><strong>Secure & Confidential:</strong> Your data privacy is our top priority</li>
                  <li><strong>Fixed Pricing:</strong> Transparent pricing with no hidden charges</li>
                  <li><strong>Local Service:</strong> Conveniently located in Gravesend town centre</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="modern-card p-4 mb-4 sticky-top" style={{ top: '100px' }}>
                <h3 className="mb-3" style={{ color: 'var(--accent-green)' }}>Emergency Data Recovery</h3>
                <p className="mb-3">Lost critical data? We offer emergency same-day service!</p>
                <div className="mb-3">
                  <strong>📞 Call Now:</strong> <a href="tel:01474533808" style={{ color: 'var(--accent-green)' }}>01474 533808</a>
                </div>
                <div className="mb-3">
                  <strong>📍 Location:</strong> 203 Parrock Street, Gravesend, DA12 1EW
                </div>
                <div className="mb-3">
                  <strong>⏰ Hours:</strong> Mon-Sat 10am-6pm
                </div>
                <Link to="/contact" className="btn-modern btn-primary w-100 mb-3">
                  Get Free Evaluation
                </Link>
                <Link to="/services" className="btn-modern btn-outline w-100">
                  View All Services
                </Link>
              </div>

              <div className="modern-card p-4 mb-4">
                <h4 className="mb-3" style={{ color: 'var(--accent-green)' }}>Pricing Guide</h4>
                <ul className="list-unstyled">
                  <li className="mb-2">💾 <strong>USB/Memory Card:</strong> From £45</li>
                  <li className="mb-2">💻 <strong>Hard Drive (Logical):</strong> From £95</li>
                  <li className="mb-2">🔧 <strong>Hard Drive (Physical):</strong> From £195</li>
                  <li className="mb-2">⚡ <strong>SSD Recovery:</strong> From £145</li>
                </ul>
                <p className="small text-muted">*Final price depends on damage severity and data amount</p>
              </div>

              <div className="modern-card p-4">
                <h4 className="mb-3" style={{ color: 'var(--accent-green)' }}>Data Recovery Tips</h4>
                <ul className="small">
                  <li>Stop using the device immediately</li>
                  <li>Don't attempt DIY recovery software</li>
                  <li>Keep the device in a safe place</li>
                  <li>Note what happened before data loss</li>
                  <li>Contact us as soon as possible</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DataRecovery;