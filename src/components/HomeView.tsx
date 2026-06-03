import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Star, Heart, Flame, ShieldCheck, MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { dishes, reviews } from '../data';
import { ViewType } from '../types';
import VideoPreview from './VideoPreview';
import BrandLogo from './BrandLogo';

interface HomeViewProps {
  setView: (view: ViewType) => void;
  ambienceRef: RefObject<HTMLDivElement | null>;
  footerCtaRef: RefObject<HTMLDivElement | null>;
}

export default function HomeView({ setView, ambienceRef, footerCtaRef }: HomeViewProps) {
  // Filter exact 8 signature dishes requested for Section 3
  const signatureDishesList = [
    'chicken-mandi',
    'mutton-haneeth-rib',
    'chicken-madfoon',
    'chicken-mazbi',
    'mutton-mandi',
    'jojo-kebab',
    'kunafa',
    'malawah-roti'
  ];
  
  const signatureDishes = dishes.filter(d => signatureDishesList.includes(d.id));

  return (
    <div className="font-sans text-brand-text select-none">
      
      {/* SECTION 1 — HERO */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        {/* Full-width food image background with premium cinematic dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/yemeni_feast_hero_banner_1779633522645.png"
            alt="Chicken and Mutton Mandi served Yemeni style"
            className="w-full h-full object-cover scale-105 filter brightness-[0.22] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/50 via-brand-bg/85 to-brand-bg"></div>
          {/* Authentic ambient gold glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Unified stacked brand logo */}
           <div className="text-center mb-8">
  <h1
    className="text-5xl md:text-7xl text-white font-bold"
    style={{ fontFamily: "Cormorant Garamond, serif" }}
  >
    Mehrab Mandi
  </h1>

  <p
    className="text-yellow-400 uppercase tracking-[0.4em] mt-2"
    style={{ fontFamily: "Montserrat, sans-serif" }}
  >
    Yemeni Cuisine
  </p>
</div>

            <span className="text-brand-gold font-serif text-xs md:text-sm tracking-[0.25em] uppercase mb-4 font-medium inline-block border-y border-brand-gold/25 px-5 py-2">
              Authentic Yemeni Preparation
            </span>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-semibold text-white tracking-normal leading-[1.12] mb-6 max-w-4xl text-pretty">
              Authentic Yemeni Mandi, <br />
              <span className="text-brand-gold font-normal italic">Cooked the way it's meant to be.</span>
            </h1>

            <p className="font-sans text-sm sm:text-base md:text-lg text-brand-muted max-w-2xl leading-relaxed mb-10 block">
              Not Kerala-style. Not fast food. Yemeni chefs, traditional methods, real Arabic flavour — right here in Kerala.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
          >
            <button
              onClick={() => setView('menu')}
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-semibold rounded-full text-xs uppercase tracking-[2px] transition-all duration-300 shadow-[0_4px_24px_rgba(201,146,42,0.15)] hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              Order Now
            </button>
            <button
              onClick={() => {
                const menuSec = document.getElementById('signature-dishes-grid');
                if (menuSec) {
                  menuSec.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setView('menu');
                }
              }}
              className="w-full sm:w-auto px-8 py-3.5 border border-brand-gold/50 text-brand-gold hover:text-brand-hover-gold hover:border-brand-hover-gold font-semibold rounded-full text-xs uppercase tracking-[2px] transition-all duration-300 hover:bg-brand-gold/5 cursor-pointer"
            >
              View Menu
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 flex items-center gap-3 text-brand-muted font-serif text-sm tracking-[2px] uppercase border-t border-brand-gold/15 pt-6 px-12"
          >
            <span>Kochi</span>
            <span className="text-brand-gold/30">•</span>
            <span>Kozhikode</span>
          </motion.div>
        </div>

        {/* Bottom decorative wave line */}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-brand-bg to-transparent"></div>
      </section>


      {/* SECTION 2 — COMPLIMENTARY EXPERIENCE */}
      <section className="py-24 bg-brand-sec-bg border-y border-brand-gold/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/3 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2px] mb-2 block">Arabic Hospitality</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 max-w-3xl">
              Every meal begins with warm Arabic hospitality.
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold/30 mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Welcome Soup */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col items-center text-center hover:border-brand-gold/35 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold text-2xl mb-6 group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-300">
                🥣
              </div>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Welcome Soup</h3>
              <p className="text-brand-muted text-xs leading-relaxed max-w-xs">
                A warm, spiced mutton broth to open your appetite. Served the moment you sit down.
              </p>
            </div>

            {/* Arabic Salad */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col items-center text-center hover:border-brand-gold/35 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold text-2xl mb-6 group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-300">
                🥗
              </div>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Arabic Salad</h3>
              <p className="text-brand-muted text-xs leading-relaxed max-w-xs">
                Fresh, crisp chopped cucumber, tomatoes, and parsley tossed lightly in lime dressing.
              </p>
            </div>

            {/* Suleimani Tea */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col items-center text-center hover:border-brand-gold/35 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold text-2xl mb-6 group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-300">
                ☕
              </div>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Suleimani Tea</h3>
              <p className="text-brand-muted text-xs leading-relaxed max-w-xs">
                Warm spiced Arabic black tea infused with real mint and cardamom to perfectly close your meal.
              </p>
            </div>
          </div>

          {/* Subtext */}
          <p className="text-center text-brand-gold font-serif italic text-base mt-12 tracking-widest opacity-90">
            "Served before your meal. On us. Always."
          </p>
        </div>
      </section>


      {/* SECTION 3 — SIGNATURE DISHES */}
      <section id="signature-dishes-grid" className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">Sensational Offerings</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white max-w-4xl mx-auto leading-snug">
              Dishes that have travelled centuries — from the kitchens of Yemen, to your table in Kerala.
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold/25 mt-5"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {signatureDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-brand-sec-bg/85 border border-brand-gold/15 rounded-lg overflow-hidden flex flex-col hover:border-brand-gold/30 transition-all duration-300 group"
              >
                {/* Food Image Wrapper */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>

                {/* Dish info */}
                <div className="p-4 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg md:text-xl font-medium text-brand-gold group-hover:text-brand-hover-gold transition-colors duration-200 line-clamp-1">
                      {dish.name}
                    </h3>
                    <p className="text-brand-muted text-xs md:text-sm mt-2 line-clamp-2 md:line-clamp-3 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setView('menu')}
                    className="mt-4 w-full py-2.5 bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-semibold rounded-full uppercase text-[11px] tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                  >
                    Order Now <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => {
                setView('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 bg-brand-gold text-brand-bg font-semibold rounded-full text-xs uppercase tracking-[2px] transition-all duration-300 hover:bg-brand-hover-gold cursor-pointer inline-flex items-center gap-2 shadow-[0_4px_20px_rgba(201,146,42,0.15)] hover:scale-[1.01]"
            >
              Explore Full Menu
            </button>
          </div>

        </div>
      </section>


      {/* SECTION 4 — AMBIENCE */}
      <section ref={ambienceRef} id="ambience-gallery" className="py-24 bg-brand-sec-bg overflow-hidden relative border-t border-brand-gold/20">
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-gold/2 blur-[90px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">Immersive Spaces</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-2">Dine the Arabic way.</h2>
            <p className="text-brand-muted text-[11px] font-semibold tracking-widest uppercase">
              Majlis seating. Warm lantern light. Family tables.
            </p>
            <div className="w-12 h-[1px] bg-brand-gold/25 mt-4"></div>
          </div>

          {/* Horizontal scroll on mobile */}
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-brand-gold/20 snap-x">
            
            {/* Majlis seating */}
            <div className="min-w-[280px] sm:min-w-[340px] md:flex-1 snap-start bg-brand-bg border border-brand-gold/15 rounded-lg overflow-hidden hover:border-brand-gold/30 transition-all duration-300">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://cdn.corenexis.com/files/c/6393235720.jpg"
                  alt="Traditional Majlis seating"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-medium text-brand-gold">Majlis Floor Seating</h3>
                <p className="text-brand-muted text-xs mt-2 leading-relaxed">
                  Relaxed, low-cushioned Arabic floors where families sit together and feast comfortably out of single shared trays.
                </p>
              </div>
            </div>

            {/* Modern Luxury Dining Hall */}
            <div className="min-w-[280px] sm:min-w-[340px] md:flex-1 snap-start bg-brand-bg border border-brand-gold/15 rounded-lg overflow-hidden hover:border-brand-gold/30 transition-all duration-300">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://cdn.corenexis.com/files/c/4384833720.jpg"
                  alt="Modern Luxury Dining Hall"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-medium text-brand-gold">Modern Luxury Dining Hall</h3>
                <p className="text-brand-muted text-xs mt-2 leading-relaxed">
                  Glowing gold wire cage pendant chandeliers, soft premium velvet seating, and sleek dark blue accents creating an exquisite atmosphere.
                </p>
              </div>
            </div>

            {/* Family tables */}
            <div className="min-w-[280px] sm:min-w-[340px] md:flex-1 snap-start bg-brand-bg border border-brand-gold/15 rounded-lg overflow-hidden hover:border-brand-gold/30 transition-all duration-300">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://cdn.corenexis.com/files/c/7959248720.jpg"
                  alt="Large family eating table"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-medium text-brand-gold">Noble Family Salons</h3>
                <p className="text-brand-muted text-xs mt-2 leading-relaxed">
                  Spacious setups tailored for larger groups or celebrations, designed to ensure peace, comfort, and perfect bonding.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* SECTION — RESTAURANT VIDEO PREVIEWS */}
      <VideoPreview />


      {/* SECTION 5 — TRUST STATS */}
      <section className="py-20 bg-brand-bg border-y border-brand-gold/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="font-serif text-3xl font-normal text-brand-gold">Yemeni Chefs Only</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase mt-2">Native training · No spice shortcuts</p>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-serif text-3xl font-normal text-brand-gold">2 Locations</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase mt-2">Kochi & Kozhikode Flagships</p>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold mb-4">
                <Star className="w-5 h-5" />
              </div>
              <p className="font-serif text-3xl font-normal text-brand-gold">4.1★ Rating</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase mt-2">Highly rated by Arab expats</p>
            </div>

          </div>
        </div>
      </section>


      {/* SECTION 6 — REVIEWS */}
      <section className="py-24 bg-brand-sec-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">Guest Testimonials</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4">What our guests say</h2>
            <div className="w-12 h-[1px] bg-brand-gold/25 mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 relative group"
              >
                {/* Visual Accent */}
                <div className="absolute top-4 right-6 text-brand-gold/10 font-serif text-7xl select-none font-black pointer-events-none group-hover:text-brand-gold/15 transition-colors duration-200">
                  ”
                </div>

                <div className="relative z-10">
                  <div className="flex gap-1 mb-4 text-[#FFC107]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current text-brand-gold" />
                    ))}
                  </div>

                  <p className="text-brand-text text-sm leading-relaxed mb-6 italic font-sans">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-brand-gold/15 pt-4 flex justify-between items-center">
                  <span className="font-serif text-sm font-medium text-brand-gold">
                    {rev.name}
                  </span>
                  <span className="text-[10px] text-brand-muted font-mono tracking-widest uppercase">
                    {rev.source}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* SECTION 7 — FINAL CTA */}
      <section ref={footerCtaRef} id="homepage-cta" className="py-28 bg-[#15110E] relative overflow-hidden border-t border-brand-gold/25">
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-brand-gold/3 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-brand-gold font-serif text-xs tracking-[0.25em] uppercase mb-4 font-semibold block">
            Dine With Us Today
          </span>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-normal text-white tracking-normal leading-tight mb-6">
            Ready to taste the real thing?
          </h2>
          
          <p className="font-sans text-brand-muted text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-12">
            Order now or visit us in Kochi or Kozhikode. Experience Yemeni dining constructed around absolute perfection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Order on Zomato */}
            <a
              href="https://www.zomato.com/kochi/mehrab-mandi-edappally"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#E23744] hover:bg-[#d02c38] text-white font-semibold rounded-full text-xs uppercase tracking-[2px] flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(226,55,68,0.2)] hover:scale-[1.02] transition-all duration-300"
            >
              Order on Zomato <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Order on Swiggy */}
            <a
              href="https://www.swiggy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#FC8019] hover:bg-[#eb7410] text-white font-semibold rounded-full text-xs uppercase tracking-[2px] flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(252,128,25,0.2)] hover:scale-[1.02] transition-all duration-300"
            >
              Order on Swiggy <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Call Us */}
            <a
              href="tel:+919746833388"
              className="w-full sm:w-auto px-8 py-3.5 border border-brand-gold hover:bg-brand-gold hover:text-brand-bg text-brand-gold font-semibold rounded-full text-xs uppercase tracking-[2px] flex items-center justify-center gap-2 hover:scale-[1.02] transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" /> Call Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
