import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: string;
  layout?: string;
  showText?: boolean;
  background?: string;
}

export default function BrandLogo({
  className = '',
  showText = true,
}: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-14 h-14 rounded-full overflow-hidden border border-yellow-500">
        <img
          src="https://cdn.imageurlgenerator.com/uploads/3fbdb9c3-78de-4f04-bfc4-69f9353783fe.jpg"
          alt="Mehrab Mandi"
          className="w-full h-full object-cover"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <h2
            className="text-white font-bold leading-none"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.8rem',
            }}
          >
            Mehrab Mandi
          </h2>

          <span
            className="tracking-[0.25em] text-yellow-400 uppercase"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.75rem',
            }}
          >
            Yemeni Cuisine
          </span>
        </div>
      )}
    </div>
  );
}