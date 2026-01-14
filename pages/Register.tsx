
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', college: '' });
  const { register } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(formData);
    navigate('/');
  };

  return (
    <div className="flex-grow flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        <div className="glass p-10 rounded-[40px] border border-white/10 shadow-2xl relative">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-2">Create Account</h2>
            <p className="text-slate-500">Join the next evolution of cybersecurity.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-400 mb-2 px-1">Full Name</label>
              <input 
                type="text" required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white"
                placeholder="John Doe"
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-400 mb-2 px-1">Phone Number</label>
              <input 
                type="tel" required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white"
                placeholder="+1 234 567 890"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-2 px-1">Email Address</label>
              <input 
                type="email" required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white"
                placeholder="name@company.com"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-2 px-1">College/University</label>
              <input 
                type="text" required
                value={formData.college}
                onChange={(e) => setFormData({...formData, college: e.target.value})}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white"
                placeholder="Institute of Technology"
              />
            </div>

            <button 
              type="submit" 
              className="col-span-2 mt-4 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-bold text-lg hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
            >
              Start Your Journey
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
