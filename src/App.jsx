import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import AcademicNavbar from './components/AcademicNavbar'; // Import the new navbar
import Footer from './components/Footer';
import Home from './Home';
import Vision from './pages/Vision';
import Mission from './pages/Mission';
import Aims from './pages/Aims';
import Organogram from './pages/Organogram';
import ProgramsPage from './pages/Programs';
import About from './pages/About';
import Academic from './components/academic';
import DonationPage from './components/payment';
import MediaPage from './components/media';
import Slide from './components/slides';
import MediaSlidesPage from './components/mediaslide';

// 1. Create a Navigation Switcher Layout component
function AppLayout() {
  const location = useLocation();

  // Check if the current route path starts with or is exactly /academic
  const isAcademicRoute = location.pathname.startsWith('/academic');

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      {/* Conditionally swap the navbar depending on the route path */}
      {isAcademicRoute ? <AcademicNavbar /> : <Navbar />}

      {/* Adjust padding-top on main layout if navbars use fixed positioning */}
      <main className={`flex-grow ${isAcademicRoute ? 'pt-0' : 'pt-0'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academic" element={<Academic />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/aims" element={<Aims />} />
          <Route path="/about" element={<About />} />
          <Route path="/organogram" element={<Organogram />} />
          <Route path="/program" element={<ProgramsPage />} />
          <Route path="/academic/payment" element={<DonationPage />} />
          <Route path="/academic/media" element={<MediaPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/mediaslide" element={<MediaSlidesPage />} />
          <Route path="/slides" element={<Slide />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

// 2. Keep the main App entry cleanly handling the Router context wrapper
function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;