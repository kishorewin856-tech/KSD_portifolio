import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import WhyChooseUs from './sections/WhyChooseUs';
import Contact from './sections/Contact';
import { useLenisScroll } from './hooks/useLenisScroll';

export default function App() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState('');
  const { scrollToTop } = useLenisScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Services onSelectService={setSelectedWebsiteType} />
        <Portfolio />
        <WhyChooseUs />
        <Contact preselectedType={selectedWebsiteType} />
      </main>

      <Footer />
      <ScrollToTop onScrollTop={scrollToTop} />
    </MotionConfig>
  );
}
