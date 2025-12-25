import { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Hero from './components/Hero';
import About from './components/About';
import MenuPreview from './components/MenuPreview';
import WhyLoveUs from './components/WhyLoveUs';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import Navigation from './components/Navigation';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <WhyLoveUs />
        <Gallery />
        <Location />
        <Reviews />
      </main>
      <Footer />
      <SpeedInsights />
    </div>
  );
}

export default App;
