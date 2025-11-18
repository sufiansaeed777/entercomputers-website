import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import LaptopRepair from './pages/services/LaptopRepair';
import DataRecovery from './pages/services/DataRecovery';
import GamingPC from './pages/services/GamingPC';
import VirusRemoval from './pages/services/VirusRemoval';
import ComputerUpgrades from './pages/services/ComputerUpgrades';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
          {/* Skip Navigation Link for Accessibility */}
          <a href="#main-content" className="skip-link">Skip to main content</a>
          
          {/* Navigation at top */}
          <Navbar />

          {/* Main content area */}
          <main id="main-content" className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/laptop-repair" element={<LaptopRepair />} />
              <Route path="/services/data-recovery" element={<DataRecovery />} />
              <Route path="/services/gaming-pc" element={<GamingPC />} />
              <Route path="/services/virus-removal" element={<VirusRemoval />} />
              <Route path="/services/computer-upgrades" element={<ComputerUpgrades />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          {/* Sticky Footer */}
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
