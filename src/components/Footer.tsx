import { Instagram, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { ViewType } from '../types';
import BrandLogo from './BrandLogo';

interface FooterProps {
  setView: (view: ViewType) => void;
  scrollToAmbience: () => void;
  scrollToFooterCTA: () => void;
}

export default function Footer({ setView, scrollToAmbience, scrollToFooterCTA }: FooterProps) {
  const handleLinkClick = (view: ViewType) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGalleryClick = () => {
    setView('home');
    setTimeout(() => {
      scrollToAmbience();
    }, 100);
  };

  const handleOrderClick = () => {
    setView('menu');
    setTimeout(() => {
      scrollToFooterCTA();
    }, 100);
  };

  return (
    <footer id="main-footer" className="bg-[#13100D] border-t border-brand-gold/20 text-brand-text pt-16 pb-26 md:pb-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <BrandLogo layout="horizontal" size="sm" />
          <p className="text-brand-gold font-serif font-light italic text-sm tracking-wide mt-1">
            "Authentic Yemeni Mandi · Kerala"
          </p>
          <p className="text-brand-muted text-xs leading-relaxed max-w-sm mt-2">
            Experience 100% authentic Yemeni Mandi prepared by native Yemeni chefs using ancient underground slow-cooking methods. Pure heritage, zero shortcuts.
          </p>
          <div className="flex gap-4 mt-4">
            <a
              href="https://www.instagram.com/mehrabmandi/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-brand-sec-bg border border-brand-gold/15 rounded-full text-brand-gold hover:text-brand-hover-gold hover:border-brand-gold/30 hover:scale-105 transition-all duration-300"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Kochi Branch Column */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-brand-gold">Kochi Branch</span>
            <div className="w-8 h-[1px] bg-brand-gold/25"></div>
          </div>
          <div className="flex flex-col gap-3 text-xs text-brand-muted">
            <div className="flex gap-2">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed">Opposite Oberon Mall, Ernakulam, Kochi, Kerala 682016</p>
            </div>
            <div className="flex gap-2 items-center">
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <a href="tel:+919746833388" className="hover:text-brand-hover-gold transition-colors font-medium">
                +91 97468 33388
              </a>
            </div>
            <div className="flex gap-2 items-center">
              <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <p>Everyday: 11:00 AM - 11:00 PM</p>
            </div>
            <div className="mt-2 text-[10px] bg-brand-gold/5 border border-brand-gold/20 text-brand-gold rounded-sm px-2.5 py-1 w-fit font-medium uppercase tracking-wider">
              Flagship Branch
            </div>
          </div>
        </div>

        {/* Kozhikode Branch Column */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-brand-gold">Kozhikode Branch</span>
            <div className="w-8 h-[1px] bg-brand-gold/25"></div>
          </div>
          <div className="flex flex-col gap-3 text-xs text-brand-muted">
            <div className="flex gap-2">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed">Near Civil Station, Kozhikode, Kerala 673001</p>
            </div>
            <div className="flex gap-2 items-center">
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <a href="tel:+918943113388" className="hover:text-brand-hover-gold transition-colors font-medium">
                +91 89431 13388
              </a>
            </div>
            <div className="flex gap-2 items-center">
              <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <p>Everyday: 11:00 AM - 11:00 PM</p>
            </div>
            <div className="mt-2 text-[10px] bg-brand-gold/5 border border-brand-gold/20 text-brand-gold rounded-sm px-2.5 py-1 w-fit font-medium uppercase tracking-wider">
              Strong delivery coverage
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-brand-gold">Quick Links</span>
            <div className="w-8 h-[1px] bg-brand-gold/25"></div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs text-brand-muted font-medium">
            <button
              onClick={() => handleLinkClick('home')}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Home <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
            <button
              onClick={() => handleLinkClick('menu')}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Menu <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
            <button
              onClick={() => handleLinkClick('the-experience')}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Experience <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
            <button
              onClick={() => handleLinkClick('branches')}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Branches <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
            <button
              onClick={handleGalleryClick}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Gallery <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
            <button
              onClick={handleOrderClick}
              className="text-left hover:text-brand-hover-gold transition-colors py-1 flex items-center gap-1 cursor-pointer"
            >
              Order Now <ArrowUpRight className="w-3 h-3 text-brand-gold/40" />
            </button>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-brand-gold/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-brand-muted">
        <p>© 2025 Mehrab Mandi. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <span className="text-red-600">❤</span> for the love of Yemeni Gastronomy.
        </p>
      </div>
    </footer>
  );
}
