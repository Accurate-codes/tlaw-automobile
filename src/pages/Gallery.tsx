import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Car, CarStatus } from '../types';
import { X } from 'lucide-react';

export default function Gallery() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | CarStatus>('all');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'cars'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const carData: Car[] = [];
      snapshot.forEach((doc) => {
        carData.push({ id: doc.id, ...doc.data() } as Car);
      });
      setCars(carData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredCars = filter === 'all' ? cars : cars.filter(c => c.status === filter);

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h1 className="font-serif text-4xl text-white mb-2">The Gallery</h1>
            <p className="text-slate-400 font-light">Explore our inventory of available and preorder vehicles.</p>
          </div>
          
          <div className="flex gap-4 mt-6 md:mt-0">
            {['all', 'available', 'preorder', 'sold'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`text-sm tracking-widest uppercase pb-1 border-b-2 transition-colors ${
                  filter === f ? 'border-amber-500 text-amber-500' : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="text-center py-20 border border-slate-800 bg-slate-900/50 rounded-sm">
            <p className="text-slate-500 font-light tracking-wide">No vehicles found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map(car => (
              <div 
                key={car.id} 
                className="group bg-slate-900 border border-slate-800 rounded-sm overflow-hidden cursor-pointer hover:border-slate-700 transition-colors flex flex-col"
                onClick={() => setSelectedCar(car)}
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <div className="absolute top-4 right-4 z-10">
                    <span className={`text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full ${
                      car.status === 'available' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      car.status === 'preorder' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {car.status}
                    </span>
                  </div>
                  <img 
                    src={car.imageUrl} 
                    alt={`${car.make} ${car.model}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-white mb-1">{car.year} {car.make}</h3>
                    <p className="text-slate-400 font-light">{car.model}</p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-800 flex justify-between items-center">
                    <span className="text-amber-500 font-medium tracking-wider">
                      ${car.price.toLocaleString()}
                    </span>
                    <span className="text-xs tracking-widest uppercase text-slate-500 group-hover:text-white transition-colors">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Car Detail Modal */}
      {selectedCar && (
        <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </div>
  );
}

function CarModal({ car, onClose }: { car: Car, onClose: () => void }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    await addDoc(collection(db, 'inquiries'), {
      ...formData,
      carId: car.id,
      message: `I am inquiring about the ${car.year} ${car.make} ${car.model}.`,
      createdAt: serverTimestamp(),
    });
    setStatus('success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-sm w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-950/50 text-white hover:text-amber-500 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="w-full md:w-1/2 h-[40vh] md:h-auto">
          <img src={car.imageUrl} alt={car.model} className="w-full h-full object-cover" />
        </div>
        
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="mb-8">
            <span className={`inline-block text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-4 ${
                car.status === 'available' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                car.status === 'preorder' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {car.status}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">{car.year} {car.make}</h2>
            <p className="text-xl text-slate-400 mb-4">{car.model}</p>
            <p className="text-2xl text-amber-500 font-medium tracking-wider mb-6">
              ${car.price.toLocaleString()}
            </p>
            <p className="text-slate-300 font-light leading-relaxed">
              {car.description}
            </p>
          </div>
          
          <div className="mt-auto pt-8 border-t border-slate-800">
            {status === 'success' ? (
              <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-sm text-center">
                <p className="text-green-400">Inquiry received. A concierge will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-4">
                <h4 className="text-white font-medium uppercase tracking-widest text-sm mb-4">Request Information</h4>
                <input 
                  type="text" 
                  required 
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="email" 
                    required 
                    placeholder="Email"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <input 
                    type="tel" 
                    required 
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-white text-slate-950 uppercase tracking-widest text-sm font-medium py-4 hover:bg-slate-200 transition-colors disabled:opacity-50 mt-4"
                >
                  {status === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
