import { motion } from 'motion/react';
import { Star, Coffee, Heart, Landmark, Compass, Quote } from 'lucide-react';
import { ViewType } from '../types';

interface ExperienceViewProps {
  setView: (view: ViewType) => void;
}

export default function ExperienceView({ setView }: ExperienceViewProps) {
  const handleFindBranch = () => {
    setView('branches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-brand-text select-none pb-20">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[70vh] flex items-center justify-center pt-28 overflow-hidden bg-brand-bg">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/arabic_hospitality_hall_1779633548163.png"
            alt="Warm Mandi presentation in our fine-dining hall"
            className="w-full h-full object-cover filter brightness-[0.25] saturate-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-bg/80 to-brand-bg"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <span className="text-brand-gold font-serif text-xs tracking-[0.25em] uppercase mb-4 block">
            The Golden Standard of Hospitality
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-normal text-white tracking-normal leading-tight mb-6 text-balance">
            This is not just a meal. <br />
            <span className="text-brand-gold font-normal italic">This is Arabic hospitality.</span>
          </h1>
          <p className="font-sans text-brand-muted text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            At Mehrab Mandi, the experience begins before the first bite.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold/25 mt-8"></div>
        </div>
      </section>


      {/* SECTION — THE RITUAL */}
      <section className="py-24 bg-brand-sec-bg relative overflow-hidden border-y border-brand-gold/20">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-brand-gold/2 blur-[80px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">Heritage Customs</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4">
              Before your food arrives...
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold/25 mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            
            {/* 1. Welcome Soup */}
            <div className="bg-brand-bg border border-brand-gold/15 rounded-lg p-8 hover:border-brand-gold/30 transition-all duration-300 flex flex-col">
              <span className="text-brand-gold text-4xl font-serif font-black block mb-6">01</span>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Welcome Soup</h3>
              <p className="text-brand-muted text-xs leading-relaxed">
                A warm, spiced broth to open your appetite. Served the moment you sit down.
              </p>
            </div>

            {/* 2. Arabic Salad */}
            <div className="bg-brand-bg border border-brand-gold/15 rounded-lg p-8 hover:border-brand-gold/30 transition-all duration-300 flex flex-col">
              <span className="text-brand-gold text-4xl font-serif font-black block mb-6">02</span>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Arabic Salad</h3>
              <p className="text-brand-muted text-xs leading-relaxed">
                Crisp, fresh, and lightly dressed. A palate cleanser before the main feast.
              </p>
            </div>

            {/* 3. Suleimani Tea */}
            <div className="bg-brand-bg border border-brand-gold/15 rounded-lg p-8 hover:border-brand-gold/30 transition-all duration-300 flex flex-col">
              <span className="text-brand-gold text-4xl font-serif font-black block mb-6">03</span>
              <h3 className="font-serif text-xl font-medium text-brand-gold mb-3 tracking-wide">Suleimani Tea</h3>
              <p className="text-brand-muted text-xs leading-relaxed">
                Spiced Arabic black tea to close your meal. A centuries-old Yemeni tradition.
              </p>
            </div>

          </div>

          <p className="text-center font-serif text-xl text-brand-gold italic tracking-widest leading-relaxed opacity-90">
            "All three. Complimentary. Always."
          </p>

        </div>
      </section>


      {/* SECTION — THE AMBIENCE */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <span className="text-brand-gold font-serif text-xs tracking-[0.25em] uppercase font-semibold block mb-2">Designed for Communion</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-6 leading-tight">
                Dine like royalty.
              </h2>
              <p className="text-brand-muted text-xs sm:text-sm leading-relaxed mb-6">
                Our interiors are inspired by traditional Arabic majlis culture — low seating, warm lighting, and the kind of space designed for long meals and longer conversations.
              </p>
              <div className="w-12 h-[1px] bg-brand-gold/30"></div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-brand-sec-bg shadow-lg">
                <img
                  src="https://cdn.imageurlgenerator.com/uploads/eb44f25b-90d8-4296-b2e6-38cc67c81753.png"
                  alt="Majlis seating setup close block"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-brand-sec-bg shadow-lg translate-y-6">
                <img
                  src="https://cdn.imageurlgenerator.com/uploads/fd18192a-b9e0-4521-bab5-059d0993807a.png"
                  alt="Modern Luxury Dining Hall Lights"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-brand-sec-bg shadow-lg">
                <img
                  src="https://cdn.imageurlgenerator.com/uploads/7cad2442-5371-4aaa-b7e0-31684f72a2f2.png"
                  alt="Family large banquet table"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* SECTION — REVIEWS */}
      <section className="py-24 bg-brand-sec-bg border-t border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-brand-gold uppercase text-[11px] font-medium tracking-[2.5px] block mb-2">Guest Impressions</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4">What Our Guests Say</h2>
            <div className="w-12 h-[1px] bg-brand-gold/25 mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col justify-between relative shadow-lg hover:border-brand-gold/30 transition-all duration-300">
              <div>
                <Quote className="w-7 h-7 text-brand-gold/20 mb-4" />
                <p className="text-brand-text text-sm italic leading-relaxed font-sans">
                  "I've eaten mandi across the Gulf. Mehrab is the first place in India that felt genuinely Yemeni."
                </p>
              </div>
              <p className="mt-6 font-serif text-[11px] font-semibold text-brand-gold uppercase tracking-[1.5px] border-t border-brand-gold/15 pt-4">
                — Kochi guest
              </p>
            </div>

            {/* Review 2 */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col justify-between relative shadow-lg hover:border-brand-gold/30 transition-all duration-300">
              <div>
                <Quote className="w-7 h-7 text-brand-gold/20 mb-4" />
                <p className="text-brand-text text-sm italic leading-relaxed font-sans">
                  "The soup before the meal, the tea after — it felt like being hosted, not just served."
                </p>
              </div>
              <p className="mt-6 font-serif text-[11px] font-semibold text-brand-gold uppercase tracking-[1.5px] border-t border-brand-gold/15 pt-4">
                — Kozhikode guest
              </p>
            </div>

            {/* Review 3 */}
            <div className="bg-brand-bg border border-brand-gold/15 p-8 rounded-lg flex flex-col justify-between relative shadow-lg hover:border-brand-gold/30 transition-all duration-300">
              <div>
                <Quote className="w-7 h-7 text-brand-gold/20 mb-4" />
                <p className="text-brand-text text-sm italic leading-relaxed font-sans">
                  "The rice flavour alone is worth the visit. Light, aromatic, nothing like what you get elsewhere."
                </p>
              </div>
              <p className="mt-6 font-serif text-[11px] font-semibold text-brand-gold uppercase tracking-[1.5px] border-t border-brand-gold/15 pt-4">
                — Food blogger
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* CLOSING CTA */}
      <section className="py-24 bg-brand-bg flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-gold/5 blur-[90px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto px-4 flex flex-col items-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-6 leading-snug">
            Come hungry. Leave with memories.
          </h2>
          <button
            onClick={handleFindBranch}
            className="px-8 py-3.5 bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-semibold rounded-full text-xs uppercase tracking-[2px] transition-all duration-300 shadow-[0_4px_15px_rgba(201,146,42,0.15)] hover:scale-102 cursor-pointer"
          >
            Find a Branch
          </button>
        </div>
      </section>

    </div>
  );
}
