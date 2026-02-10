
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  content: string;
  source: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  published: boolean;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read';
  createdAt: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  social: {
    instagram: string;
    facebook: string;
    twitter: string;
  };
  sections: {
    hero: boolean;
    about: boolean;
    menu: boolean;
    recommendations: boolean;
    testimonials: boolean;
    blog: boolean;
    faq: boolean;
  };
  seo: {
    title: string;
    description: string;
  };
}
