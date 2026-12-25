import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Process from './components/Process';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Videos from './components/Videos';
import Commission from './components/Commission';
import Footer from './components/Footer';
import GalleryPage from './pages/GalleryPage';
import AdminPage from './pages/AdminPage';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Videos />
      <Gallery />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <Commission />
    </>
  );
}

export default function App() {
  return (
    <div className="bg-[#080604] text-[#f5ead8]">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      <Footer />
      <a
        href="https://wa.me/919538720907?text=Hi%20there%2C%20I%20visited%20your%20website%20and%20have%20a%20query."
        className="fixed bottom-4 right-4 z-50 rounded-full p-2 transition-all duration-300 hover:scale-125"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/WhatsApp.webp" alt="Chat on WhatsApp" className="w-10 h-10 object-contain" />
      </a>
    </div>
  );
}
