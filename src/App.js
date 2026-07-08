import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Mission from './components/Mission';
import Services from './components/Services';
import FeatureWaermepumpe from './components/FeatureWaermepumpe';
import Stats from './components/Stats';
import Certifications from './components/Certifications';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Icon from './components/Icon';

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Nach oben scrollen"
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-sm bg-nole-green text-ink-900 shadow-lift transition-all duration-300 ease-premium ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon name="arrow-down" size={20} className="rotate-180" />
    </button>
  );
}

export default function App() {
  useEffect(() => {
    let cancelled = false;
    const init = (attempt = 0) => {
      if (cancelled) return;
      if (window.AOS) {
        window.AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 90 });
        setTimeout(() => window.AOS && window.AOS.refresh(), 600);
      } else if (attempt < 20) {
        setTimeout(() => init(attempt + 1), 100);
      } else {
        // CDN failed to load — reveal all content so nothing stays hidden
        document.documentElement.classList.add('no-aos');
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Mission />
        <Services />
        <FeatureWaermepumpe />
        <Stats />
        <Certifications />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
