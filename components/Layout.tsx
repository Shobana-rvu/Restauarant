
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Instagram, Facebook, Twitter, ChefHat, Calendar } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

const Navbar = () => {
  const { config } = useCMS();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link to="/" className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-stone-900' : 'text-white'}`}>
          {config.name}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-amber-600 ${
                scrolled ? (location.pathname === link.path ? 'text-amber-700' : 'text-stone-700') : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/reservations" 
            className={`px-6 py-2 rounded-full text-sm font-bold uppercase transition-all ${
              scrolled ? 'bg-stone-900 text-white hover:bg-stone-700' : 'bg-white text-stone-900 hover:bg-stone-100'
            }`}
          >
            Book a Table
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-stone-900' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-stone-800 border-b border-stone-100 pb-2"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/reservations" 
              onClick={() => setIsOpen(false)}
              className="bg-stone-900 text-white py-3 rounded-lg font-bold text-center flex items-center justify-center gap-2"
            >
              <Calendar size={18} /> Book a Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  const { config } = useCMS();
  return (
    <footer className="bg-stone-900 text-stone-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-bold text-white">{config.name}</h2>
          <p className="text-stone-400 max-w-xs">{config.tagline}</p>
          <div className="flex space-x-4">
            <a href={config.social.instagram} className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
            <a href={config.social.facebook} className="hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
            <a href={config.social.twitter} className="hover:text-amber-500 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
        
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/menu" className="hover:text-white transition-colors">Our Menu</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
            <li><Link to="/reservations" className="hover:text-white transition-colors">Reservations</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Contact Info</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-amber-500 mt-1" />
              <span>{config.contact.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="text-amber-500 mt-1" />
              <span>{config.contact.email}</span>
            </li>
            <li className="flex items-start gap-3">
              <ChefHat size={18} className="text-amber-500 mt-1" />
              <span>{config.contact.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Opening Hours</h3>
          <p className="text-sm leading-relaxed">{config.contact.hours}</p>
          <div className="mt-6">
            <Link to="/reservations" className="inline-block border border-amber-500 text-amber-500 px-6 py-2 rounded hover:bg-amber-500 hover:text-white transition-all text-sm font-bold">
              Reserve Online
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-8 mt-20 pt-8 border-t border-stone-800 flex flex-col md:row items-center justify-between gap-4 text-xs text-stone-500">
        <p>&copy; {new Date().getFullYear()} {config.name} Restaurant. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-stone-300">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-stone-300">Terms of Service</Link>
          <Link to="/admin" className="hover:text-stone-300">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
