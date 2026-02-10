
import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { Calendar, Users, Clock, MessageSquare, CheckCircle } from 'lucide-react';

export const ReservationsPage = () => {
  const { addReservation, config } = useCMS();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      addReservation({
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 container mx-auto px-4 max-w-2xl text-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl space-y-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-4xl font-serif font-bold">Request Received</h1>
          <p className="text-stone-600 leading-relaxed">
            Thank you, {formData.name.split(' ')[0]}! Your reservation request for {formData.guests} guests on {formData.date} at {formData.time} has been sent. We'll confirm via email shortly.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-stone-900 text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-stone-800 transition-colors"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4 max-w-3xl mx-auto">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Reservations</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold">Secure Your Table</h1>
          <p className="text-stone-500 leading-relaxed">
            Please fill out the form below. For groups larger than 8, please contact us directly at {config.contact.phone}.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Reservation Info */}
          <div className="space-y-12">
            <div className="bg-stone-900 text-white p-10 rounded-3xl space-y-8">
              <h2 className="text-3xl font-serif font-bold">Booking Policies</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Clock className="text-amber-500 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold">Cancellation</h4>
                    <p className="text-stone-400 text-sm">Please cancel at least 4 hours in advance to avoid a no-show fee.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="text-amber-500 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold">Large Groups</h4>
                    <p className="text-stone-400 text-sm">Groups of 6+ will have an automatic 15% service charge added.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Calendar className="text-amber-500 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold">Special Occasions</h4>
                    <p className="text-stone-400 text-sm">Celebrating? Mention it in the notes and we'll prepare something special.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold">Opening Hours</h3>
              <p className="text-stone-600">{config.contact.hours}</p>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-lg space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Number of Guests</label>
                <select 
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.guests}
                  onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})}
                >
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} Guests</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Time</label>
                <input 
                  type="time" 
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-700">Special Notes</label>
              <textarea 
                rows={3}
                placeholder="Birthdays, dietary requirements, or preferred seating..."
                className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-5 rounded-xl font-bold uppercase tracking-widest transition-all ${loading ? 'bg-stone-400 cursor-not-allowed' : 'bg-amber-600 text-white hover:bg-amber-700'}`}
            >
              {loading ? 'Processing...' : 'Request Reservation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
