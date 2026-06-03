import { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FloatingInstagram from './components/FloatingInstagram';
import MobileBottomBar from './components/MobileBottomBar';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import ExperienceView from './components/ExperienceView';
import BranchesView from './components/BranchesView';
import { ViewType } from './types';

export default function App() {
  const [currentView, setView] = useState<ViewType>('home');
  const ambienceRef = useRef<HTMLDivElement | null>(null);
  const footerCtaRef = useRef<HTMLDivElement | null>(null);

  // Sync hash links with state views automatically
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#menu') {
        setView('menu');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#experience' || hash === '#the-experience') {
        setView('the-experience');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#branches') {
        setView('branches');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#gallery') {
        setView('home');
        setTimeout(() => {
          scrollToAmbience();
        }, 150);
      } else {
        setView('home');
        window.scrollTo({ top: 0 });
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToAmbience = () => {
    if (ambienceRef.current) {
      ambienceRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (currentView !== 'home') {
      setView('home');
      setTimeout(() => {
        ambienceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  };

  const scrollToFooterCTA = () => {
    if (footerCtaRef.current) {
      footerCtaRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (currentView !== 'home') {
      setView('home');
      setTimeout(() => {
        footerCtaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text font-sans flex flex-col justify-between selection:bg-brand-gold selection:text-brand-bg">
      {/* Sticky top Navigation bar */}
      <Navbar
        currentView={currentView}
        setView={setView}
        scrollToAmbience={scrollToAmbience}
        scrollToFooterCTA={scrollToFooterCTA}
      />

      {/* Primary Sub-View Router */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView
            setView={setView}
            ambienceRef={ambienceRef}
            footerCtaRef={footerCtaRef}
          />
        )}
        {currentView === 'menu' && <MenuView />}
        {currentView === 'the-experience' && <ExperienceView setView={setView} />}
        {currentView === 'branches' && <BranchesView />}
      </main>

      {/* Footer component */}
      <Footer
        setView={setView}
        scrollToAmbience={scrollToAmbience}
        scrollToFooterCTA={scrollToFooterCTA}
      />

      {/* Floating contact widget */}
      <FloatingWhatsApp />
      <FloatingInstagram />

      {/* Sticky footer action buttons on mobile */}
      <MobileBottomBar currentView={currentView} setView={setView} />
    </div>
  );
}
