import { Instagram } from 'lucide-react';

export default function FloatingInstagram() {
  const instagramUrl = 'https://www.instagram.com/mehrabmandi/';

  return (
    <a
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed lg:bottom-[92px] bottom-[148px] right-6 z-50 flex items-center justify-center bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(238,42,123,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Follow us on Instagram"
    >
      <span className="absolute right-full mr-3 bg-brand-sec-bg/95 border border-brand-gold/15 text-brand-gold font-sans text-[11px] font-semibold px-3 py-1.5 rounded-sm shadow-xl opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:inline-block">
        Follow on Instagram
      </span>
      <Instagram className="w-6 h-6 text-white" />
      {/* Pulsing ring indicator */}
      <span className="absolute inset-0 rounded-full border border-[#ee2a7b] animate-ping opacity-60 pointer-events-none scale-125"></span>
    </a>
  );
}
