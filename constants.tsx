
import { MenuItem, BlogPost, Testimonial, SiteConfig } from './types';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  name: "Srinivasan's",
  tagline: "Modern Fusion, Timeless Tradition",
  brandColors: {
    primary: "#1c1917", // stone-900
    secondary: "#f5f5f4", // stone-100
    accent: "#b45309", // amber-700
  },
  contact: {
    address: "123 Culinary Way, Gastronomy District, City 560001",
    phone: "+1 (555) 123-4567",
    email: "reservations@srinivasans.com",
    hours: "Mon-Sun: 11:00 AM - 11:00 PM",
  },
  social: {
    instagram: "https://instagram.com/srinivasans",
    facebook: "https://facebook.com/srinivasans",
    twitter: "https://twitter.com/srinivasans",
  },
  sections: {
    hero: true,
    about: true,
    menu: true,
    recommendations: true,
    testimonials: true,
    blog: true,
    faq: true,
  },
  seo: {
    title: "Srinivasan's Restaurant | Exquisite Indian Fusion Dining",
    description: "Experience the perfect blend of traditional Indian flavors and modern culinary techniques at Srinivasan's. Book your table online today."
  }
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Truffle Butter Chicken",
    description: "Classic murgh makhani infused with black truffle oil and finished with edible flowers.",
    price: 24.99,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=800",
    isPopular: true
  },
  {
    id: "2",
    name: "Saffron Risotto Biryani",
    description: "Arborio rice slow-cooked with aromatic spices, saffron, and seasonal vegetables.",
    price: 21.50,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1543352658-927044a89fa5?q=80&w=800",
    isPopular: true
  },
  {
    id: "3",
    name: "Calamari Tempura with Curry Aioli",
    description: "Crispy calamari rings served with a spicy madras curry flavored mayonnaise.",
    price: 14.00,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800"
  },
  {
    id: "4",
    name: "Gulab Jamun Cheesecake",
    description: "Baked New York style cheesecake with embedded gulab jamun pieces and rose syrup.",
    price: 12.00,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800",
    isPopular: true
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Secret Behind Our Signature Spices",
    slug: "secret-behind-signature-spices",
    excerpt: "Discover the journey of our hand-picked spices from the hills of Kerala to your plate.",
    content: "Spices are the soul of Indian cuisine. At Srinivasan's, we believe in sourcing only the finest whole spices...",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800",
    date: "2024-03-15",
    author: "Chef Srinivasan",
    published: true
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    author: "James Wilson",
    rating: 5,
    content: "The Truffle Butter Chicken is a game changer. Hands down the best meal I've had in years.",
    source: "Google Reviews"
  },
  {
    id: "2",
    author: "Elena Rodriguez",
    rating: 5,
    content: "Elegant atmosphere and impeccable service. Perfect for our anniversary celebration.",
    source: "TripAdvisor"
  }
];
