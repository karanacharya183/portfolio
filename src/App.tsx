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

export default function App() {
  return (
    <div className="bg-[#080604] text-[#f5ead8]">
      <Navbar />
      <Hero />
      <About />
      <Videos />
      <Gallery />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <Commission />
      <Footer />
    </div>
  );
}
