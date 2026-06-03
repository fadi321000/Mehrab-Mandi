import { MapPin, Phone, Star, Compass, ShoppingCart, ExternalLink, HelpCircle } from 'lucide-react';
import { branches } from '../data';

export default function BranchesView() {
  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone.replace(/\s+/g, '')}`;
  };

  const handleDirections = (address: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <div className="font-sans text-brand-text min-h-screen pt-28 pb-20 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-brand-gold font-serif text-xs tracking-[0.25em] uppercase font-semibold block mb-2">
            Locate Us
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-normal text-white leading-tight">
            Our Branches
          </h1>
          <p className="text-brand-muted text-xs sm:text-sm max-w-xl mx-auto mt-4 leading-relaxed">
            Step into the nearest Mehrab Mandi for a genuine Yemeni culinary session, or order hot and aromatic meals straight home.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold/25 mt-6"></div>
        </div>

        {/* Side-by-side or stacked on mobile cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {branches.map((branch) => {
            const isKochi = branch.id === 'kochi';

            return (
              <div
                key={branch.id}
                className={`flex flex-col justify-between bg-brand-sec-bg border rounded-lg overflow-hidden transition-all duration-300 relative ${
                  isKochi
                    ? 'border-brand-gold shadow-md scale-[1.01]'
                    : 'border-brand-gold/15 shadow-sm'
                }`}
              >
                {/* Highlight banner for flagship */}
                {isKochi && (
                  <div className="absolute top-0 left-0 right-0 bg-brand-gold text-brand-bg text-center py-1 text-[11px] font-semibold tracking-[2px] uppercase shadow-sm">
                    Flagship Destination
                  </div>
                )}

                {/* Card Container padding top adjusted if flagship */}
                <div className={`p-6 sm:p-8 flex-1 flex flex-col gap-6 ${isKochi ? 'pt-10' : 'pt-8'}`}>
                  
                  {/* Header info */}
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] bg-brand-gold/10 border border-brand-gold/25 text-brand-gold font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider inline-block mb-3">
                        {branch.tag}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-light text-white">
                        {branch.name}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1 bg-brand-bg border border-brand-gold/15 rounded-sm px-3 py-1.5 shrink-0">
                      <Star className="w-4 h-4 fill-current text-brand-gold" />
                      <span className="text-xs font-semibold text-brand-gold">{branch.rating.replace('★', '')}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-4 text-xs text-brand-muted border-y border-brand-gold/15 py-5">
                    <div className="flex gap-3">
                      <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{branch.address}</p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <a href={`tel:${branch.phone}`} className="hover:text-brand-hover-gold transition-colors font-medium text-brand-text">
                        {branch.phone}
                      </a>
                    </div>
                  </div>

                  {/* Google Maps embed placeholder */}
                  <div className="w-full aspect-[16/9] rounded-lg overflow-hidden border border-brand-gold/15 shadow-inner bg-brand-bg bg-opacity-40">
                    <iframe
                      title={`${branch.name} Map`}
                      src={branch.mapIframeSrc}
                      className="w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[85%] grayscale"
                      allowFullScreen
                      loading="lazy"
                    ></iframe>
                  </div>

                </div>

                {/* Direct buttons */}
                <div className="bg-[#1C1814] p-6 sm:p-8 flex flex-col sm:grid sm:grid-cols-2 gap-3 border-t border-brand-gold/15">
                  <button
                    onClick={() => handleCall(branch.phone)}
                    className="w-full py-2.5 border border-brand-gold text-brand-gold font-semibold text-[11px] uppercase tracking-[1.5px] rounded-full hover:bg-brand-gold hover:text-brand-bg transition-all duration-300 cursor-pointer"
                  >
                    Call Now
                  </button>
                  <button
                    onClick={() => handleDirections(branch.address)}
                    className="w-full py-2.5 bg-brand-gold/10 border border-brand-gold/25 hover:border-brand-gold text-brand-gold font-semibold text-[11px] uppercase tracking-[1.5px] rounded-full hover:bg-brand-gold/20 transition-all duration-300 cursor-pointer"
                  >
                    Get Directions
                  </button>
                  <a
                    href={branch.zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-[#E23744] hover:bg-[#d02c38] text-white font-semibold text-[10px] uppercase tracking-[1.5px] rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-all duration-300 cursor-pointer text-center"
                  >
                    Order on Zomato <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.swiggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-[#FC8019] hover:bg-[#eb7410] text-white font-semibold text-[10px] uppercase tracking-[1.5px] rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-all duration-300 cursor-pointer text-center"
                  >
                    Order on Swiggy <ShoppingCart className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Below branches CTA */}
        <div className="mt-16 bg-[#181411] border border-brand-gold/15 rounded-lg p-8 max-w-2xl mx-auto text-center flex flex-col items-center gap-4 shadow-lg">
          <div className="p-3 bg-brand-gold/10 rounded-full text-brand-gold">
            {/* Custom support icon */}
            <svg
              className="w-5 h-5 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <p className="text-xs text-brand-muted leading-relaxed font-sans max-w-sm">
            Can't decide? Call us directly and we'll help you find the nearest branch, confirm table availability, or take custom catering bookings.
          </p>
          <a
            href="tel:+919746833388"
            className="text-brand-gold font-serif font-light hover:text-brand-hover-gold text-xl border-b border-brand-gold/30 pb-0.5 mt-1 flex items-center gap-2 tracking-wide transition-colors"
          >
            +91 97468 33388
          </a>
        </div>

      </div>
    </div>
  );
}
