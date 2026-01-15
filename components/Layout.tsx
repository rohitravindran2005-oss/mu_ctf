
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, notifications } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen text-white flex flex-col relative">
      {/* Dynamic Background Mesh */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
      </div>

      <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 btn-neon rounded-xl flex items-center justify-center font-black text-xl italic">N</div>
          <span className="text-2xl font-extrabold tracking-tighter text-glow">
            NEON<span className="text-primary font-light">CTF</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {['Home', 'About', 'Challenges', 'Scoreboard'].map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={`text-sm font-bold uppercase tracking-widest transition-all ${
                location.pathname === (item === 'Home' ? '/' : `/${item.toLowerCase()}`) 
                ? 'text-primary' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white">Dash</Link>
              <button onClick={() => { logout(); navigate('/'); }} className="px-6 py-2 glass-panel rounded-full text-xs font-bold hover:bg-white/5">Exit</button>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white">Login</Link>
              <Link to="/register" className="btn-neon px-8 py-2.5 rounded-full text-sm font-bold">Join Now</Link>
            </div>
          )}
        </div>
      </nav>

      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {/* Modern Notifications */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-[100]">
        {notifications.map(n => (
          <div key={n.id} className="glass-panel p-5 rounded-2xl border-l-4 border-l-primary shadow-2xl min-w-[300px] animate-bounce-in">
            <p className="text-sm font-bold tracking-tight">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Layout;
