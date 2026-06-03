import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { ViewType } from '../types';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  scrollToAmbience: () => void;
  scrollToFooterCTA: () => void;
}

export default function Navbar({ currentView, setView, scrollToAmbience, scrollToFooterCTA }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (view: ViewType) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGalleryClick = () => {
    setView('home');
    setIsOpen(false);
    setTimeout(() => {
      scrollToAmbience();
    }, 100);
  };

  const handleOrderClick = () => {
    setView('menu');
    setIsOpen(false);
    setTimeout(() => {
      scrollToFooterCTA();
    }, 100);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.6)] border-b border-brand-gold/25 py-3'
          : 'bg-brand-bg/20 backdrop-blur-sm border-b border-brand-gold/10 py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="focus:outline-none cursor-pointer"
        >
          <BrandLogo layout="horizontal" size="sm" />
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-sans text-xs tracking-[1.5px] font-medium text-brand-text">
          <button
            onClick={() => handleLinkClick('home')}
            className={`cursor-pointer transition-all duration-200 py-1 hover:text-brand-hover-gold uppercase ${
              currentView === 'home' ? 'text-brand-gold border-b border-brand-gold font-semibold' : 'text-brand-text'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick('menu')}
            className={`cursor-pointer transition-all duration-200 py-1 hover:text-brand-hover-gold uppercase ${
              currentView === 'menu' ? 'text-brand-gold border-b border-brand-gold font-semibold' : 'text-brand-text'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => handleLinkClick('the-experience')}
            className={`cursor-pointer transition-all duration-200 py-1 hover:text-brand-hover-gold uppercase ${
              currentView === 'the-experience' ? 'text-brand-gold border-b border-brand-gold font-semibold' : 'text-brand-text'
            }`}
          >
            The Experience
          </button>
          <button
            onClick={() => handleLinkClick('branches')}
            className={`cursor-pointer transition-all duration-200 py-1 hover:text-brand-hover-gold uppercase ${
              currentView === 'branches' ? 'text-brand-gold border-b border-brand-gold font-semibold' : 'text-brand-text'
            }`}
          >
            Branches
          </button>
          <button
            onClick={handleGalleryClick}
            className="cursor-pointer transition-all duration-200 py-1 hover:text-brand-hover-gold uppercase text-brand-text"
          >
            Gallery
          </button>
          <button
            onClick={handleOrderClick}
            className="cursor-pointer bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-bold px-6 py-2.5 rounded-full uppercase text-[11px] tracking-[1.5px] flex items-center gap-1.5 shadow-[0_4px_12px_rgba(201,146,42,0.25)] hover:scale-105 transition-all duration-300"
          >
            Order Online <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-brand-gold focus:outline-none hover:text-brand-hover-gold transition-colors duration-200"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Drawer (Slide-Down Navigation) */}
      <div
        className={`lg:hidden fixed left-0 w-full bg-brand-sec-bg/95 backdrop-blur-lg border-b border-brand-gold/10 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'top-[65px] opacity-100 max-h-[450px] py-6 shadow-2xl' : 'top-[-500px] opacity-0 max-h-0'
        }`}
      >
        <div className="flex flex-col gap-4 px-6 text-base tracking-wider text-brand-text">
          <button
            onClick={() => handleLinkClick('home')}
            className={`text-left py-2 border-b border-brand-text/5 hover:text-brand-hover-gold uppercase ${
              currentView === 'home' ? 'text-brand-gold font-bold pl-2 border-l-2 border-brand-gold' : ''
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick('menu')}
            className={`text-left py-2 border-b border-brand-text/5 hover:text-brand-hover-gold uppercase ${
              currentView === 'menu' ? 'text-brand-gold font-bold pl-2 border-l-2 border-brand-gold' : ''
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => handleLinkClick('the-experience')}
            className={`text-left py-2 border-b border-brand-text/5 hover:text-brand-hover-gold uppercase ${
              currentView === 'the-experience' ? 'text-brand-gold font-bold pl-2 border-l-2 border-brand-gold' : ''
            }`}
          >
            The Experience
          </button>
          <button
            onClick={() => handleLinkClick('branches')}
            className={`text-left py-2 border-b border-brand-text/5 hover:text-brand-hover-gold uppercase ${
              currentView === 'branches' ? 'text-brand-gold font-bold pl-2 border-l-2 border-brand-gold' : ''
            }`}
          >
            Branches
          </button>
          <button
            onClick={handleGalleryClick}
            className="text-left py-2 border-b border-brand-text/5 hover:text-brand-hover-gold uppercase"
          >
            Gallery
          </button>
          <button
            onClick={handleOrderClick}
            className="mt-2 w-full text-center bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-bold py-3 px-6 rounded-full uppercase text-xs tracking-[1.5px] flex items-center justify-center gap-1.5 transition-all duration-300"
          >
            Order Online <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
