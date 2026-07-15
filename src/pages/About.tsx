import React from 'react';
import { Shield, Star, Clock, Award } from 'lucide-react';
import showroomImage from '../assets/images/hero_car_1784074460351.jpg'; // Using hero image as placeholder for showroom

export default function About() {
  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={showroomImage} 
            alt="Tlaw Automobiles Showroom" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">About Tlaw Automobiles</h1>
          <p className="text-lg text-amber-500 tracking-widest uppercase font-medium">Excellence in Motion</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">Our Legacy</h2>
              <div className="w-12 h-0.5 bg-amber-600 mb-8"></div>
              <p className="text-slate-400 mb-6 leading-relaxed font-light">
                At Tlaw Automobiles, we believe that driving is more than just transportation; it is an experience, a statement, and a passion. Founded with the vision of providing the ultimate automotive experience, we curate the world's most exclusive luxury and exotic vehicles for discerning collectors and enthusiasts.
              </p>
              <p className="text-slate-400 leading-relaxed font-light">
                Our commitment goes beyond simply selling cars. We build relationships based on trust, transparency, and a shared love for automotive excellence. From the moment you step into our virtual or physical showroom, our dedicated concierges are at your service to ensure your journey is as seamless and exceptional as the vehicles we offer.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 p-8 text-center border border-slate-800 rounded-sm">
                <Shield className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Quality Assured</h3>
                <p className="text-slate-500 text-xs">Every vehicle undergoes rigorous inspection.</p>
              </div>
              <div className="bg-slate-900 p-8 text-center border border-slate-800 rounded-sm translate-y-8">
                <Star className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Premium Selection</h3>
                <p className="text-slate-500 text-xs">Only the finest models make it to our gallery.</p>
              </div>
              <div className="bg-slate-900 p-8 text-center border border-slate-800 rounded-sm">
                <Clock className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">24/7 Concierge</h3>
                <p className="text-slate-500 text-xs">Always available for our esteemed clients.</p>
              </div>
              <div className="bg-slate-900 p-8 text-center border border-slate-800 rounded-sm translate-y-8">
                <Award className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Global Reach</h3>
                <p className="text-slate-500 text-xs">International sourcing and delivery available.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
