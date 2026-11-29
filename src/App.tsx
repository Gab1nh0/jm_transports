import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/navbar';
import { Hero } from './components/heroSection';
import { SocialPill } from './components/SocialPill';
import { ServicesSection } from './components/ServicesSection';
import Tours from './components/TourCard';
import { FleetSection } from './components/FleetSection';
import Footer from './components/footer';

/** Página de inicio. */
function App() {
  const location = useLocation();

  // Si llegamos desde otra página con { state: { scrollTo: '#seccion' } }, hacer scroll a esa sección
  useEffect(() => {
    const scrollTo = location.state?.scrollTo;
    if (!scrollTo) return;

    const timeout = setTimeout(() => {
      document.querySelector(scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
    return () => clearTimeout(timeout);
  }, [location.state]);

  return (
    <div>
      <Navbar />
      <Hero />
      <SocialPill />
      <ServicesSection />
      <Tours />
      <FleetSection />
      <Footer />
    </div>
  );
}

export default App;
