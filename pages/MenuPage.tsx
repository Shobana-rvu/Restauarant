
import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';

export const MenuPage = () => {
  const { menu } = useCMS();
  const categories = Array.from(new Set(menu.map(item => item.category)));
  const [activeCategory, setActiveCategory] = useState(categories[0] || 'All');

  const filteredMenu = activeCategory === 'All' 
    ? menu 
    : menu.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Culinary Delights</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold">Our Menu</h1>
          <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed">
            Every dish is a masterpiece, crafted with precision and passion. Explore our diverse range of fusion flavors and traditional favorites.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button 
            onClick={() => setActiveCategory('All')}
            className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${activeCategory === 'All' ? 'bg-amber-600 text-white' : 'bg-white text-stone-600 hover:bg-stone-100'}`}
          >
            All Items
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-amber-600 text-white' : 'bg-white text-stone-600 hover:bg-stone-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16 max-w-6xl mx-auto">
          {filteredMenu.map(item => (
            <div key={item.id} className="flex gap-6 group">
              <div className="w-32 h-32 shrink-0 overflow-hidden rounded-2xl">
                <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
              </div>
              <div className="flex-grow space-y-2">
                <div className="flex justify-between items-baseline border-b border-dotted border-stone-300 pb-1">
                  <h3 className="text-xl font-serif font-bold">{item.name}</h3>
                  <span className="text-amber-700 font-bold">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-stone-500 text-sm italic font-light leading-relaxed">{item.description}</p>
                {item.isPopular && (
                  <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] uppercase font-black rounded tracking-widest">
                    Best Seller
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center bg-stone-900 text-white p-12 rounded-3xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Looking for something specific?</h2>
          <p className="text-stone-400 mb-8 max-w-xl mx-auto">We accommodate most dietary requirements including Vegan, Gluten-Free, and Nut Allergies. Please inform your server or mention it in your booking.</p>
          <a href="/#/reservations" className="bg-amber-600 px-10 py-4 rounded-full font-bold uppercase hover:bg-amber-700 transition-all">
            Book a Table to Experience It
          </a>
        </div>
      </div>
    </div>
  );
};
