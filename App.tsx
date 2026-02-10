
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CMSProvider } from './context/CMSContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { AdminDashboard } from './pages/AdminDashboard';

// Mock simple pages for complete routing
const AboutPage = () => (
  <Layout>
    <div className="pt-40 pb-20 container mx-auto px-4 text-center">
      <h1 className="text-6xl font-serif font-bold mb-8">Our Heritage</h1>
      <p className="max-w-3xl mx-auto text-lg text-stone-600 leading-relaxed">
        Srinivasan's began as a small family kitchen in 1995 with one goal: to serve food that warms the soul. 
        Chef Srinivasan's vision was to bridge the gap between traditional Indian home cooking and high-end restaurant craft. 
        Today, we continue that legacy with the same passion and fresh ingredients.
      </p>
    </div>
  </Layout>
);

const ContactPage = () => (
  <Layout>
    <div className="pt-40 pb-20 container mx-auto px-4 text-center">
      <h1 className="text-6xl font-serif font-bold mb-8">Connect With Us</h1>
      <p className="max-w-3xl mx-auto text-lg text-stone-600 mb-12">
        Have questions about events, catering, or just want to say hi? We'd love to hear from you.
      </p>
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-lg text-left">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
             <input placeholder="Name" className="w-full p-4 bg-stone-50 border rounded-xl" />
             <input placeholder="Email" className="w-full p-4 bg-stone-50 border rounded-xl" />
          </div>
          <input placeholder="Subject" className="w-full p-4 bg-stone-50 border rounded-xl" />
          <textarea placeholder="Message" rows={5} className="w-full p-4 bg-stone-50 border rounded-xl"></textarea>
          <button className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest">Send Message</button>
        </form>
      </div>
    </div>
  </Layout>
);

const BlogPage = () => (
  <Layout>
    <div className="pt-40 pb-20 container mx-auto px-4">
      <h1 className="text-6xl font-serif font-bold text-center mb-16">Culinary Journal</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {[1,2,3].map(i => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
            <img src={`https://picsum.photos/seed/${i}/800/600`} className="h-64 w-full object-cover" alt="Blog post" />
            <div className="p-8 space-y-4">
              <span className="text-amber-600 text-xs font-bold uppercase tracking-widest">Culinary Arts</span>
              <h3 className="text-2xl font-serif font-bold">The Art of Saffron Infusion</h3>
              <p className="text-stone-500 text-sm">Discover how we source and utilize the world's most expensive spice to elevate our dishes...</p>
              <button className="text-stone-900 font-bold text-xs uppercase border-b-2 border-amber-500 pb-1">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Layout>
);

const PrivacyPage = () => (
  <Layout>
    <div className="pt-40 pb-20 container mx-auto px-4 max-w-4xl">
      <h1 className="text-4xl font-serif font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-stone">
        <p>Your privacy is important to us. It is Srinivasan's Restaurant's policy to respect your privacy regarding any information we may collect from you across our website.</p>
        <h2 className="text-2xl font-serif font-bold mt-8 mb-4">1. Information we collect</h2>
        <p>We only ask for personal information when we truly need it to provide a service to you, such as when you make a table reservation. We collect it by fair and lawful means, with your knowledge and consent.</p>
        <h2 className="text-2xl font-serif font-bold mt-8 mb-4">2. Use of Information</h2>
        <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft.</p>
      </div>
    </div>
  </Layout>
);

const TermsPage = () => (
  <Layout>
    <div className="pt-40 pb-20 container mx-auto px-4 max-w-4xl">
      <h1 className="text-4xl font-serif font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-stone">
        <p>By accessing the website at Srinivasan's, you are agreeing to be bound by these terms of service.</p>
        <h2 className="text-2xl font-serif font-bold mt-8 mb-4">1. Use License</h2>
        <p>Permission is granted to temporarily download one copy of the materials on Srinivasan's Restaurant's website for personal, non-commercial transitory viewing only.</p>
      </div>
    </div>
  </Layout>
);

const App: React.FC = () => {
  return (
    <CMSProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<Layout><MenuPage /></Layout>} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reservations" element={<Layout><ReservationsPage /></Layout>} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </Router>
    </CMSProvider>
  );
};

export default App;
