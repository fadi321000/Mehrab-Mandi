import { Phone } from 'lucide-react';

export default function FloatingWhatsApp() {
  const phoneNumber = '919746833388';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello%20Mehrab%20Mandi%2C%20I%20would%20like%20to%20place%20an%20order%21`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed lg:bottom-6 bottom-20 right-6 z-50 flex items-center justify-center bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Contact us on WhatsApp"
    >
      <span className="absolute right-full mr-3 bg-brand-sec-bg/95 border border-brand-gold/15 text-brand-gold font-sans text-[11px] font-semibold px-3 py-1.5 rounded-sm shadow-xl opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:inline-block">
        Order on WhatsApp
      </span>
      {/* WhatsApp SVG Icon */}
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.012 2c-5.512 0-9.993 4.478-9.993 9.99 0 1.942.525 3.826 1.512 5.518L2 22l4.63-.1.1.1.01.01c1.614.992 3.497 1.493 5.418 1.493 5.513 0 9.988-4.472 9.988-10.01C22.018 6.478 17.525 2 12.012 2zm6.273 13.978c-.28.784-1.385 1.442-1.902 1.512-.392.053-.9.1-2.583-.605a11.192 11.192 0 01-4.887-4.305c-.933-1.242-1.491-2.617-1.491-4.04 0-1.547.812-2.31 1.092-2.59.28-.28.616-.363.812-.363.196 0 .392.003.56.012.18-.009.418-.083.655.485.247.595.84 2.05.912 2.2.073.15.122.325.02.525-.1.2-.15.353-.303.525-.15.18-.323.4-.46.516-.16.14-.325.293-.14.613a9.23 9.23 0 001.693 2.1c.71.63 1.293 1.05 2.054 1.347.24.093.42.043.58-.12.19-.19.82-.953.924-1.28.1-.326.242-.25.438-.174.196.075 1.25.59 1.46.689.213.1.353.15.405.234.052.093.052.54-.128 1.026z" />
      </svg>
      {/* Pulsing ring indicator */}
      <span className="absolute inset-0 rounded-full border border-[#25D366] animate-ping opacity-60 pointer-events-none scale-125"></span>
    </a>
  );
}
