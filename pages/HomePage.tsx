
import React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';
import { ArrowRight, Star, Quote, Clock, MapPin, ChefHat } from 'lucide-react';

export const HomePage = () => {
  const { config, menu, testimonials, posts } = useCMS();
  const popularItems = menu.filter(item => item.isPopular);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      {config.sections.hero && (
        <section className="relative h-screen flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000" 
              className="w-full h-full object-cover" 
              alt="Hero Background" 
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="relative container mx-auto px-4 text-center text-white space-y-8 max-w-4xl">
            <span className="inline-block px-4 py-1 rounded-full border border-amber-500 text-amber-500 text-xs font-bold uppercase tracking-widest animate-pulse">
              Authentic Dining Experience
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold leading-tight">
              {config.tagline}
            </h1>
            <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
              Where sophisticated ambiance meets centuries-old culinary heritage, reimagined for the modern palate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/reservations" className="bg-amber-600 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-amber-700 transition-all flex items-center justify-center gap-2">
                Book Your Table <ArrowRight size={18} />
              </Link>
              <Link to="/menu" className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-10 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-white hover:text-stone-900 transition-all">
                View Menu
              </Link>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/50">
            <div className="w-px h-12 bg-white/20"></div>
            <span className="text-[10px] uppercase mt-2 tracking-widest">Scroll</span>
          </div>
        </section>
      )}

      {/* About Section */}
      {config.sections.about && (
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=800" className="rounded-2xl h-64 w-full object-cover mt-8" alt="Chef preparing food" />
                <img src="https://images.unsplash.com/photo-1550966842-2849a2249822?q=80&w=800" className="rounded-2xl h-64 w-full object-cover" alt="Dining room" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-stone-900 text-white p-8 rounded-2xl hidden lg:block max-w-xs shadow-2xl">
                <ChefHat className="text-amber-500 mb-4" size={40} />
                <p className="text-lg font-serif italic mb-2">"Cooking is a language that expresses harmony and love."</p>
                <p className="text-sm font-bold text-amber-500">- Chef Srinivasan</p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight">Crafting Memories Since 1995</h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                At Srinivasan's, we believe that dining is not just about the food—it's an immersive cultural journey. Founded on the principles of hospitality and excellence, we combine locally sourced organic ingredients with traditional family recipes passed down through generations.
              </p>
              <div className="space-y-4 pt-4">
                {[
                  "Ethically Sourced Local Produce",
                  "Traditional Stone-Ground Spices",
                  "Modern Fine Dining Environment",
                  "Award Winning Culinary Team"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                      <Star size={14} fill="currentColor" />
                    </div>
                    <span className="font-medium text-stone-800">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <Link to="/about" className="inline-flex items-center gap-2 text-stone-900 font-bold uppercase tracking-wider group">
                  Learn More About Us <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recommended Dishes */}
      {config.sections.recommendations && (
        <section className="py-24 bg-stone-50">
          <div className="container mx-auto px-4 md:px-8 text-center mb-16">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Chef's Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">Popular Recommendations</h2>
          </div>
          <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-8">
            {popularItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl transition-all duration-500">
                <div className="h-72 overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-stone-900 px-4 py-1 rounded-full text-sm font-bold">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <span className="text-xs uppercase font-bold text-amber-600 tracking-wider">{item.category}</span>
                  <h3 className="text-2xl font-serif font-bold group-hover:text-amber-700 transition-colors">{item.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
                  <Link to="/menu" className="inline-flex items-center gap-2 pt-4 text-xs font-black uppercase tracking-widest hover:text-amber-600">
                    Discover More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reservation CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1551632432-c7d419a0a4fb?q=80&w=2000" className="w-full h-full object-cover" alt="Interior" />
          <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center space-y-8 max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">Ready for an Unforgettable Gastronomic Experience?</h2>
          <p className="text-lg text-stone-300 max-w-2xl mx-auto font-light">
            Whether it's a romantic evening, a family gathering, or a corporate event, our team is dedicated to providing excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <Link to="/reservations" className="bg-amber-600 text-white px-12 py-5 rounded-full font-bold uppercase tracking-wide hover:bg-amber-700 transition-all">
              Book Your Table Now
            </Link>
            <Link to="/contact" className="border border-white/30 text-white px-12 py-5 rounded-full font-bold uppercase tracking-wide hover:bg-white hover:text-stone-900 transition-all">
              Private Events Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {config.sections.testimonials && (
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-1">
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Feedback</span>
              <h2 className="text-4xl font-serif font-bold mt-4 mb-6 leading-tight">What Our Guests Are Saying</h2>
              <div className="flex items-center gap-2 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} className="fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-stone-500 leading-relaxed">
                Consistently rated 5 stars for our flavor profile, hospitality, and elegant ambiance.
              </p>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-stone-50 p-8 rounded-3xl space-y-4">
                  <Quote size={32} className="text-amber-200" />
                  <p className="text-stone-700 italic leading-relaxed">"{t.content}"</p>
                  <div>
                    <h4 className="font-bold text-stone-900">{t.author}</h4>
                    <span className="text-xs text-stone-500 uppercase font-bold tracking-widest">{t.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Map & Info */}
      <section className="h-[500px] relative bg-stone-200">
        {/* Real mapping integration would go here. For now, a visual placeholder */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000')] bg-center bg-cover opacity-50 grayscale"></div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-lg w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold">Visit Us</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={18} className="text-amber-600 mt-1 shrink-0" />
                  <span>{config.contact.address}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Clock size={18} className="text-amber-600 mt-1 shrink-0" />
                  <span>{config.contact.hours}</span>
                </div>
              </div>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-block bg-stone-900 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-stone-800 transition-colors"
              >
                Get Directions
              </a>
            </div>
            <div className="hidden md:block">
              <img src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=800" className="rounded-xl h-40 w-full object-cover" alt="Restaurant Exterior" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
