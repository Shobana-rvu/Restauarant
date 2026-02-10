
import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, BlogPost, Testimonial, SiteConfig, Reservation, Inquiry } from '../types';
import { DEFAULT_SITE_CONFIG, INITIAL_MENU_ITEMS, INITIAL_BLOG_POSTS, INITIAL_TESTIMONIALS } from '../constants';

interface CMSContextType {
  config: SiteConfig;
  menu: MenuItem[];
  posts: BlogPost[];
  testimonials: Testimonial[];
  reservations: Reservation[];
  inquiries: Inquiry[];
  updateConfig: (newConfig: SiteConfig) => void;
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  addPost: (post: BlogPost) => void;
  updatePost: (post: BlogPost) => void;
  deletePost: (id: string) => void;
  addReservation: (res: Reservation) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  addInquiry: (inquiry: Inquiry) => void;
  deleteInquiry: (id: string) => void;
  addTestimonial: (t: Testimonial) => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('srinivasans_config');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_CONFIG;
  });

  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('srinivasans_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('srinivasans_posts');
    return saved ? JSON.parse(saved) : INITIAL_BLOG_POSTS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('srinivasans_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('srinivasans_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('srinivasans_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('srinivasans_config', JSON.stringify(config));
    localStorage.setItem('srinivasans_menu', JSON.stringify(menu));
    localStorage.setItem('srinivasans_posts', JSON.stringify(posts));
    localStorage.setItem('srinivasans_testimonials', JSON.stringify(testimonials));
    localStorage.setItem('srinivasans_reservations', JSON.stringify(reservations));
    localStorage.setItem('srinivasans_inquiries', JSON.stringify(inquiries));
  }, [config, menu, posts, testimonials, reservations, inquiries]);

  const updateConfig = (newConfig: SiteConfig) => setConfig(newConfig);

  const addMenuItem = (item: MenuItem) => setMenu([...menu, item]);
  const updateMenuItem = (item: MenuItem) => setMenu(menu.map(m => m.id === item.id ? item : m));
  const deleteMenuItem = (id: string) => setMenu(menu.filter(m => m.id !== id));

  const addPost = (post: BlogPost) => setPosts([...posts, post]);
  const updatePost = (post: BlogPost) => setPosts(posts.map(p => p.id === post.id ? post : p));
  const deletePost = (id: string) => setPosts(posts.filter(p => p.id !== id));

  const addReservation = (res: Reservation) => setReservations([...reservations, res]);
  const updateReservationStatus = (id: string, status: Reservation['status']) => 
    setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));

  const addInquiry = (inquiry: Inquiry) => setInquiries([...inquiries, inquiry]);
  const deleteInquiry = (id: string) => setInquiries(inquiries.filter(i => i.id !== id));
  
  const addTestimonial = (t: Testimonial) => setTestimonials([...testimonials, t]);

  return (
    <CMSContext.Provider value={{
      config, menu, posts, testimonials, reservations, inquiries,
      updateConfig, addMenuItem, updateMenuItem, deleteMenuItem,
      addPost, updatePost, deletePost, addReservation, updateReservationStatus,
      addInquiry, deleteInquiry, addTestimonial
    }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
};
