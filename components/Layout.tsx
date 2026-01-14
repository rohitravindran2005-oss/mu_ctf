
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, notifications } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Challenges', path: '/challenges' },
    { name: 'Scoreboard', path: '/scoreboard' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col relative overflow-hidden">
      {/* Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform">
            N
          </div>
          <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            NEON<span className="text-blue-500">CTF</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-blue-400 ${location.pathname === link.path ? 'text-blue-400' : 'text-slate-400'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Dashboard
              </Link>
              <button 
                onClick={() => { logout(); navigate('/'); }}
                className="px-4 py-2 text-sm font-medium bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-5 py-2 text-sm font-medium bg-blue-600 rounded-full hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col pt-4">
        {children}
      </main>

      {/* Notifications */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-[60]">
        {notifications.map(n => (
          <div 
            key={n.id} 
            className={`glass px-6 py-4 rounded-xl border-l-4 shadow-2xl animate-slide-in-right ${
              n.type === 'success' ? 'border-l-emerald-500' : 'border-l-rose-500'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${n.type === 'success' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]'}`}></div>
              <p className="text-sm font-medium">{n.message}</p>
            </div>
          </div>
        ))}
      </div>

      <footer className="glass border-t border-white/5 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm">
            © 2024 NEON CTF. For educational purposes only.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Terms</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
