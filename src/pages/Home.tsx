import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import heroImage from '../assets/images/hero_car_1784074460351.jpg';
import sedanImage from '../assets/images/car_sedan_1784074495767.jpg';
import suvImage from '../assets/images/car_suv_1784074505399.jpg';
import sportsImage from '../assets/images/car_sports_1784074515211.jpg';

export default function Home() {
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
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury Car" 
            className="w-full h-full object-cover object-center scale-105 animate-[ken-burns_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/80"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="font-serif text-5xl md:text-7xl text-white font-normal tracking-tight mb-6 opacity-0 animate-[fade-in-up_1s_ease-out_0.2s_forwards]">
            The Pinnacle of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">Automotive Excellence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 tracking-wide font-light opacity-0 animate-[fade-in-up_1s_ease-out_0.4s_forwards] max-w-2xl mx-auto">
            Curating the world's most exclusive luxury and exotic vehicles for discerning collectors and enthusiasts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0 animate-[fade-in-up_1s_ease-out_0.6s_forwards]">
            <Link 
              to="/gallery" 
              className="group flex items-center gap-2 bg-amber-600 text-slate-950 px-8 py-4 rounded-sm font-medium tracking-widest uppercase hover:bg-amber-500 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              Explore Gallery
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce text-slate-500">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="py-32 bg-slate-950 relative border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">A Curated Collection</h2>
            <div className="w-12 h-0.5 bg-amber-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Executive Luxury", img: sedanImage, desc: "Command the road with unparalleled comfort and prestige." },
              { title: "Exotic Performance", img: sportsImage, desc: "Pure adrenaline meets breathtaking aerodynamic design." },
              { title: "Commanding SUVs", img: suvImage, desc: "Versatility without compromise. The ultimate statement." }
            ].map((category, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="overflow-hidden rounded-sm aspect-[4/5] relative mb-6">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={category.img} 
                    alt={category.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-serif text-white mb-2">{category.title}</h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed">{category.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/gallery" className="inline-block border-b border-amber-600 text-amber-500 hover:text-amber-400 hover:border-amber-400 transition-colors pb-1 tracking-widest uppercase text-sm font-medium">
              View Full Inventory
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Our Services</h2>
            <div className="w-12 h-0.5 bg-amber-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Vehicle Sales", desc: "Access to the world's most exclusive and sought-after luxury vehicles." },
              { title: "Custom Preorders", desc: "Tailor-made specifications built directly from the manufacturer to your exact desires." },
              { title: "Consignment", desc: "Premium marketing and discreet sales services for your current luxury assets." },
              { title: "Financing", desc: "Bespoke financial solutions tailored to high-net-worth individuals." }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-sm hover:border-amber-600/50 transition-colors">
                <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-4">{service.title}</h3>
                <p className="text-slate-400 font-light text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Dealer Inquiry */}
      <section className="py-32 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 p-10 md:p-16 border border-slate-800 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl text-white mb-3">Direct Dealer Inquiry</h2>
              <p className="text-slate-400 font-light text-sm">
                Connect directly with our concierges. Whether you're seeking to purchase from our gallery or placing a custom preorder, we are at your service.
              </p>
            </div>
            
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
                    className="w-full bg-slate-900 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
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
                    className="w-full bg-slate-900 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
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
                  className="w-full bg-slate-900 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 text-white px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  placeholder="I am interested in..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-white text-slate-950 font-medium tracking-widest uppercase py-4 hover:bg-slate-200 transition-colors disabled:opacity-50"
              >
                {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
              </button>
              
              {status === 'success' && (
                <p className="text-center text-green-500 text-sm mt-4">Inquiry sent successfully. We will contact you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-center text-red-500 text-sm mt-4">Something went wrong. Please try again or call us.</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
