import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      setStatus('error');
    }
  };

  return (
    <div className="w-full pt-20 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-6">Contact Us</h1>
          <div className="w-12 h-0.5 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto font-light">
            Our concierges are ready to assist you with inquiries, test drives, and personalized vehicle sourcing. Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-900 p-8 border border-slate-800 rounded-sm">
              <div className="flex items-start mb-6">
                <Phone className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Phone</h3>
                  <a href="tel:08037702568" className="block text-slate-400 hover:text-amber-500 transition-colors mb-1">0803 770 2568</a>
                  <a href="tel:+4407466596461" className="block text-slate-400 hover:text-amber-500 transition-colors">+44 07466 596461</a>
                </div>
              </div>
              <div className="flex items-start mb-6">
                <Mail className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Email</h3>
                  <a href="mailto:inquiry@tlawautomobiles.com" className="block text-slate-400 hover:text-amber-500 transition-colors">inquiry@tlawautomobiles.com</a>
                </div>
              </div>
              <div className="flex items-start mb-6">
                <MapPin className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Location</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Exclusive Viewing by Appointment Only.<br />
                    Contact our concierge to schedule a private gallery tour.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Business Hours</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900 p-8 md:p-12 border border-slate-800 rounded-sm h-full">
              <h2 className="font-serif text-2xl text-white mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-amber-600 text-slate-950 font-medium tracking-widest uppercase py-4 px-8 hover:bg-amber-500 transition-colors disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                
                {status === 'success' && (
                  <p className="text-green-500 text-sm mt-4">Your message has been sent successfully. We will get back to you shortly.</p>
                )}
                {status === 'error' && (
                  <p className="text-red-500 text-sm mt-4">An error occurred while sending your message. Please try again later.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
