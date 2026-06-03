import { Phone, ShoppingCart, ExternalLink } from 'lucide-react';
import { ViewType } from '../types';

interface MobileBottomBarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

export default function MobileBottomBar({ currentView, setView }: MobileBottomBarProps) {
  const handleCall = () => {
    window.location.href = 'tel:+919746833388';
  };

  const handleZomato = () => {
    window.open('https://www.zomato.com/kochi/mehrab-mandi-edappally', '_blank');
  };

  const handleSwiggy = () => {
    window.open('https://www.swiggy.com/kochi', '_blank');
  };

  return (
    <div className="lg:hidden fixed bottom-1 left-0 right-0 z-40 px-3 pb-2 font-sans flex transition-all duration-300 pointer-events-none">
      <div className="w-full bg-[#181411]/90 backdrop-blur-md border border-brand-gold/15 rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.8)] p-2.5 flex gap-2 pointer-events-auto items-center justify-between">
        {currentView === 'menu' ? (
          <>
            {/* Swiggy Button */}
            <button
              onClick={handleSwiggy}
              className="flex-1 bg-[#FC8019] text-white font-semibold py-3 px-3 rounded-full text-[10px] uppercase tracking-[1.5px] flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer hover:opacity-90 active:scale-95 transition-all duration-150"
            >
              Order Swiggy <ShoppingCart className="w-4 h-4" />
            </button>
            {/* Zomato Button */}
            <button
              onClick={handleZomato}
              className="flex-1 bg-[#E23744] text-white font-semibold py-3 px-3 rounded-full text-[10px] uppercase tracking-[1.5px] flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer hover:opacity-90 active:scale-95 transition-all duration-150"
            >
              Order Zomato <ExternalLink className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            {/* Call button */}
            <button
              onClick={handleCall}
              className="flex-1 bg-brand-sec-bg border border-brand-gold/30 text-brand-gold font-semibold py-3 px-3 rounded-full text-[10px] uppercase tracking-[1.5px] flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer hover:bg-brand-gold hover:text-brand-bg active:scale-95 transition-all duration-150"
            >
              <Phone className="w-4 h-4" /> Call Kochi
            </button>
            {/* Zomato ordering button */}
            <button
              onClick={handleZomato}
              className="flex-1 bg-brand-gold text-brand-bg font-semibold py-3 px-3 rounded-full text-[10px] uppercase tracking-[1.5px] flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer hover:bg-brand-hover-gold active:scale-95 transition-all duration-150"
            >
              Order Now <ExternalLink className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
