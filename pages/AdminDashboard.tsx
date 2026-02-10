
import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { 
  Settings, Package, Calendar, MessageSquare, Image as ImageIcon, 
  BarChart3, Plus, Trash2, Edit3, Check, X, LogOut, ChevronRight,
  Save, Globe, Layout as LayoutIcon, Star
} from 'lucide-react';

export const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const { 
    config, updateConfig, menu, addMenuItem, deleteMenuItem, 
    reservations, updateReservationStatus, inquiries, deleteInquiry,
    posts, testimonials, addTestimonial
  } = useCMS();

  // Simple Login
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100 p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full text-center space-y-8">
          <div className="w-20 h-20 bg-stone-900 text-white rounded-full flex items-center justify-center mx-auto">
            <Settings size={40} />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-serif font-bold">Admin Portal</h1>
            <p className="text-stone-500">Please enter your password to continue</p>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === 'admin123') setIsAuthenticated(true);
            else alert('Incorrect password');
          }} className="space-y-4">
            <input 
              type="password" 
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-stone-800 transition-all">
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Reservations', value: reservations.length, icon: Calendar, color: 'bg-blue-50 text-blue-600' },
                { label: 'Menu Items', value: menu.length, icon: Package, color: 'bg-amber-50 text-amber-600' },
                { label: 'Inquiries', value: inquiries.length, icon: MessageSquare, color: 'bg-green-50 text-green-600' },
                { label: 'Testimonials', value: testimonials.length, icon: Star, color: 'bg-purple-50 text-purple-600' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Calendar size={20} /> Recent Bookings</h3>
                <div className="space-y-4">
                  {reservations.slice(-5).reverse().map(res => (
                    <div key={res.id} className="flex justify-between items-center p-4 bg-stone-50 rounded-xl">
                      <div>
                        <p className="font-bold text-stone-900">{res.name}</p>
                        <p className="text-xs text-stone-500">{res.date} • {res.time} • {res.guests} Guests</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        res.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                        res.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><MessageSquare size={20} /> Latest Inquiries</h3>
                <div className="space-y-4">
                  {inquiries.slice(-5).reverse().map(inq => (
                    <div key={inq.id} className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-bold text-stone-900">{inq.name}</p>
                        <p className="text-[10px] text-stone-400">{new Date(inq.createdAt).toLocaleDateString()}</p>
                      </div>
                      <p className="text-sm text-stone-600 line-clamp-1">{inq.message}</p>
                    </div>
                  ))}
                  {inquiries.length === 0 && <p className="text-stone-400 italic text-center py-8">No inquiries yet</p>}
                </div>
              </div>
            </div>
          </div>
        );

      case 'reservations':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-stone-50 border-b border-stone-100">
                <tr>
                  <th className="p-4 font-bold text-xs uppercase tracking-widest text-stone-500">Customer</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-widest text-stone-500">Details</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-widest text-stone-500">Status</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-widest text-stone-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {reservations.map(res => (
                  <tr key={res.id}>
                    <td className="p-4">
                      <p className="font-bold">{res.name}</p>
                      <p className="text-xs text-stone-400">{res.email}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm">{res.date} at {res.time}</p>
                      <p className="text-xs text-stone-400">{res.guests} people</p>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                        res.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {res.status === 'pending' && (
                          <button 
                            onClick={() => updateReservationStatus(res.id, 'confirmed')}
                            className="p-1.5 bg-green-500 text-white rounded hover:bg-green-600"
                          >
                            <Check size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => updateReservationStatus(res.id, 'cancelled')}
                          className="p-1.5 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-serif font-bold border-b border-stone-100 pb-2">General Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-stone-400">Restaurant Name</label>
                    <input 
                      className="w-full mt-1 p-3 bg-stone-50 border border-stone-100 rounded-lg"
                      value={config.name}
                      onChange={(e) => updateConfig({ ...config, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-stone-400">Tagline</label>
                    <input 
                      className="w-full mt-1 p-3 bg-stone-50 border border-stone-100 rounded-lg"
                      value={config.tagline}
                      onChange={(e) => updateConfig({ ...config, tagline: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-serif font-bold border-b border-stone-100 pb-2">Contact Info</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-stone-400">Address</label>
                    <input 
                      className="w-full mt-1 p-3 bg-stone-50 border border-stone-100 rounded-lg"
                      value={config.contact.address}
                      onChange={(e) => updateConfig({ ...config, contact: { ...config.contact, address: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-stone-400">Hours</label>
                    <input 
                      className="w-full mt-1 p-3 bg-stone-50 border border-stone-100 rounded-lg"
                      value={config.contact.hours}
                      onChange={(e) => updateConfig({ ...config, contact: { ...config.contact, hours: e.target.value } })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-serif font-bold border-b border-stone-100 pb-2">Homepage Sections</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.keys(config.sections).map(section => (
                  <label key={section} className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl cursor-pointer hover:bg-stone-100 transition-colors">
                    <input 
                      type="checkbox"
                      className="w-5 h-5 accent-amber-600"
                      checked={config.sections[section as keyof typeof config.sections]}
                      onChange={() => updateConfig({
                        ...config,
                        sections: {
                          ...config.sections,
                          [section]: !config.sections[section as keyof typeof config.sections]
                        }
                      })}
                    />
                    <span className="capitalize text-sm font-bold text-stone-700">{section}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return <div className="p-12 text-center text-stone-400 italic">Module coming soon...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col p-6 space-y-8">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-amber-600 text-white rounded-xl flex items-center justify-center font-serif text-xl font-bold">S</div>
          <div>
            <h2 className="text-white font-bold leading-none">{config.name}</h2>
            <span className="text-[10px] uppercase font-black tracking-widest text-amber-600">Admin</span>
          </div>
        </div>

        <nav className="flex-grow space-y-2">
          {[
            { id: 'overview', icon: BarChart3, label: 'Dashboard' },
            { id: 'reservations', icon: Calendar, label: 'Reservations' },
            { id: 'menu', icon: Package, label: 'Menu Manager' },
            { id: 'blog', icon: Edit3, label: 'Journal/Posts' },
            { id: 'media', icon: ImageIcon, label: 'Media Library' },
            { id: 'settings', icon: Settings, label: 'Site Settings' },
            { id: 'seo', icon: Globe, label: 'SEO Config' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id ? 'bg-amber-600 text-white' : 'hover:bg-stone-800'
              }`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-red-500/10 hover:text-red-500 transition-all text-stone-500"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10 h-screen overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-serif font-bold text-stone-900 capitalize">{activeTab}</h1>
            <p className="text-stone-500">Manage your restaurant operations and website content.</p>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm">
              <Plus size={18} /> Create New
            </button>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};
