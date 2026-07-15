import React, { useState, useEffect } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Car, Inquiry } from '../types';
import { LogOut, Plus, Trash2 } from 'lucide-react';

export default function Admin() {
  const [user, setUser] = useState(auth.currentUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error', error);
      alert('Failed to login. Ensure you are an admin.');
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  if (!user || user.email !== 'ogidanrighteous13@gmail.com') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-10 rounded-sm max-w-md w-full text-center">
          <h1 className="font-serif text-3xl text-white mb-2">Admin Portal</h1>
          <p className="text-slate-400 mb-8 text-sm">Authorized personnel only.</p>
          {user ? (
            <div>
              <p className="text-red-400 text-sm mb-4">You are not authorized to view this page.</p>
              <button onClick={handleLogout} className="text-slate-400 hover:text-white underline text-sm">Sign out</button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="w-full bg-white text-slate-950 py-3 font-medium tracking-widest uppercase hover:bg-slate-200 transition-colors"
            >
              Sign In with Google
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-800">
          <div>
            <h1 className="font-serif text-3xl text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Logged in as {user.email}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center text-slate-400 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            <span className="text-sm tracking-widest uppercase">Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Add Car Form */}
          <div className="bg-slate-900 p-8 border border-slate-800 rounded-sm">
            <h2 className="text-xl text-white mb-6 font-medium flex items-center">
              <Plus className="w-5 h-5 mr-2 text-amber-500" /> Add New Vehicle
            </h2>
            <AddCarForm />
          </div>

          {/* Inquiries */}
          <div className="bg-slate-900 p-8 border border-slate-800 rounded-sm">
            <h2 className="text-xl text-white mb-6 font-medium">Recent Inquiries</h2>
            <InquiriesList />
          </div>
        </div>
      </div>
    </div>
  );
}

function AddCarForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    make: '', model: '', year: new Date().getFullYear(), price: 0, status: 'available', imageUrl: '', description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'cars'), {
        ...formData,
        year: Number(formData.year),
        price: Number(formData.price),
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ make: '', model: '', year: new Date().getFullYear(), price: 0, status: 'available', imageUrl: '', description: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      alert('Error adding car');
      setStatus('idle');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Make</label>
          <input required type="text" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Model</label>
          <input required type="text" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Year</label>
          <input required type="number" value={formData.year} onChange={e => setFormData({...formData, year: Number(e.target.value)})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Price ($)</label>
          <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Status</label>
        <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none">
          <option value="available">Available</option>
          <option value="preorder">Preorder</option>
          <option value="sold">Sold</option>
        </select>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Image URL</label>
        <input required type="url" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none" placeholder="https://..." />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Description</label>
        <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-950 border border-slate-800 text-white px-3 py-2 focus:border-amber-500 outline-none resize-none"></textarea>
      </div>
      <button type="submit" disabled={status === 'submitting'} className="w-full bg-amber-600 text-slate-950 font-medium uppercase tracking-widest py-3 mt-4 hover:bg-amber-500 transition-colors disabled:opacity-50">
        {status === 'submitting' ? 'Saving...' : 'Add Vehicle'}
      </button>
      {status === 'success' && <p className="text-green-500 text-sm mt-2 text-center">Vehicle added successfully!</p>}
    </form>
  );
}

function InquiriesList() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Inquiry[] = [];
      snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() } as Inquiry));
      setInquiries(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this inquiry?')) {
      await deleteDoc(doc(db, 'inquiries', id));
    }
  };

  if (loading) return <p className="text-slate-500 text-sm">Loading inquiries...</p>;
  if (inquiries.length === 0) return <p className="text-slate-500 text-sm">No inquiries yet.</p>;

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
      {inquiries.map(inq => (
        <div key={inq.id} className="bg-slate-950 p-4 border border-slate-800 rounded-sm relative group">
          <button 
            onClick={() => handleDelete(inq.id)}
            className="absolute top-4 right-4 text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-white font-medium">{inq.name}</p>
              <p className="text-slate-400 text-xs">{inq.email} • {inq.phone}</p>
            </div>
            <span className="text-slate-600 text-xs">
              {inq.createdAt?.toDate().toLocaleDateString()}
            </span>
          </div>
          {inq.carId && (
            <div className="mb-2">
              <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-1 rounded-sm border border-amber-500/20">
                Inquiring about specific vehicle
              </span>
            </div>
          )}
          <p className="text-slate-300 text-sm bg-slate-900 p-3 mt-2 rounded-sm border border-slate-800">
            {inq.message}
          </p>
        </div>
      ))}
    </div>
  );
}
