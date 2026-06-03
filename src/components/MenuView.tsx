import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { dishes } from '../data';
import { ShoppingCart, ExternalLink, Leaf, Star, Sparkles, Flame } from 'lucide-react';
import { Dish } from '../types';

export default function MenuView() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Dishes' },
    { id: 'mandi-specials', name: 'Mandi Specials' },
    { id: 'madfoon-mazbi', name: 'Madfoon & Mazbi' },
    { id: 'grills-kebabs', name: 'Grills & Kebabs' },
    { id: 'sides-breads', name: 'Sides & Breads' },
    { id: 'desserts-drinks', name: 'Desserts & Drinks' },
  ];

  const filteredDishes = activeTab === 'all'
    ? dishes
    : dishes.filter(dish => dish.category === activeTab);

  const handleOrder = (dishName: string) => {
    window.open('https://www.zomato.com/kochi/mehrab-mandi-edappally', '_blank');
  };

  return (
    <div className="font-sans text-brand-text min-h-screen pt-28 pb-20 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-10 flex flex-col items-center">
          <span className="text-brand-gold font-serif text-xs tracking-[0.25em] uppercase font-semibold block mb-2">
            The Golden Feast
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-normal text-white leading-tight">
            Our Traditional Yemeni Menu
          </h1>
          <p className="text-brand-muted text-xs sm:text-sm max-w-xl mx-auto mt-4 leading-relaxed">
            Curated with 100% authentic preparations, native Yemeni spices, and cooked underground using centuries-old pit-cooking.
          </p>
          <div className="w-12 h-[1px] bg-brand-gold/25 mt-6"></div>
        </div>

        {/* TWO PROMINENT STICKY ORDER BUTTONS AT THE TOP (Desktop visible specifically, and mobile handles it dynamically) */}
        <div className="bg-[#211C17] border border-brand-gold/15 rounded-lg p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-xl">
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg font-medium text-[#E8DDD0] flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-gold" /> Order Hot & Fresh Instantly!
            </h3>
            <p className="text-[11px] text-brand-muted mt-1">Get authentic mandi delivered straight to your doorstep in Kochi and Kozhikode.</p>
          </div>
          <div className="flex gap-4 w-full sm:w-auto">
            <a
              href="https://www.swiggy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-3 bg-[#FC8019] text-white font-semibold rounded-full text-[11px] uppercase tracking-[1.5px] flex items-center justify-center gap-2 hover:bg-[#eb7410] hover:scale-[1.01] transition-all duration-300 pointer-events-auto shadow-sm"
            >
              Order Swiggy <ShoppingCart className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.zomato.com/kochi/mehrab-mandi-edappally"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-3 bg-[#E23744] text-white font-semibold rounded-full text-[11px] uppercase tracking-[1.5px] flex items-center justify-center gap-2 hover:bg-[#d02c38] hover:scale-[1.01] transition-all duration-300 pointer-events-auto shadow-sm"
            >
              Order Zomato <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="w-full max-w-5xl overflow-x-auto scrollbar-none flex gap-2 sm:gap-4 border-b border-brand-gold/10 pb-4 justify-start sm:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-all duration-300 uppercase cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-brand-gold text-brand-bg font-bold shadow-md scale-102'
                    : 'bg-brand-sec-bg text-brand-muted hover:text-brand-text border border-brand-gold/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <motion.div
                layout
                key={dish.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-[#1E1914] border border-brand-gold/15 rounded-lg overflow-hidden flex flex-col justify-between shadow-lg group hover:border-brand-gold/30 transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-bg">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1914] via-transparent to-transparent"></div>

                  {/* Icon details */}
                  {dish.category === 'mandi-specials' && (
                    <span className="absolute top-4 left-4 bg-brand-bg/90 text-brand-gold text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm border border-brand-gold/20 flex items-center gap-1">
                      <Flame className="w-3 h-3 fill-current" /> Slow Cooked
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-[22px] font-light text-brand-gold group-hover:text-brand-hover-gold transition-colors duration-200">
                      {dish.name}
                    </h3>
                    <p className="text-brand-muted text-xs mt-3 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-gold/15 flex items-center justify-center">
                    <button
                      onClick={() => handleOrder(dish.name)}
                      className="w-full py-2.5 bg-brand-gold hover:bg-brand-hover-gold text-brand-bg font-semibold rounded-full uppercase tracking-wider text-[11px] transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      {dish.price === '₹0 (Free)' ? 'Taste Complimentary' : 'Order'}{' '}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Notes on Yemeni Spiciness */}
        <div className="mt-16 bg-[#181411] border border-brand-gold/15 rounded-lg p-8 max-w-3xl mx-auto text-center shadow-lg">
          <Leaf className="w-7 h-7 text-brand-gold mx-auto mb-4" />
          <h4 className="font-serif text-lg font-normal text-white mb-2">Our Culinary Integrity</h4>
          <p className="text-xs text-brand-muted leading-relaxed">
            Authentic Yemeni food uses delicate spices like cumin, coriander, and black lime to create deep smoke infusions — it is warm and aromatic, never aggressively hot or heavy on chili powders. Enjoy the traditional flavor exactly as it is prepared in Yemen.
          </p>
        </div>

      </div>
    </div>
  );
}
