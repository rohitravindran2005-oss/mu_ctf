
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category, Challenge } from '../types';

const Challenges: React.FC = () => {
  const { challenges, solveChallenge, user } = useApp();
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [flagInput, setFlagInput] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'ALL'>('ALL');

  const filteredChallenges = activeCategory === 'ALL' 
    ? challenges 
    : challenges.filter(c => c.category === activeCategory);

  const categories = ['ALL', ...Object.values(Category)];

  const handleSolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedChallenge) {
      const success = solveChallenge(selectedChallenge.id, flagInput);
      if (success) {
        setFlagInput('');
        setSelectedChallenge(prev => prev ? { ...prev, solved: true } : null);
      }
    }
  };

  if (!user) {
    return (
      <div className="flex-grow flex items-center justify-center flex-col gap-6 px-6 relative overflow-hidden">
        {/* Decorative Background Orbs for Auth State */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
          <div className="relative text-7xl animate-pulse">🔒</div>
        </div>
        <h2 className="text-3xl font-bold text-center tracking-tight">Access Restricted</h2>
        <p className="text-slate-400 text-center max-w-sm leading-relaxed">
          The central node requires authentication. Please log in to decrypt the challenge repository.
        </p>
      </div>
    );
  }

  const solvedCount = challenges.filter(c => c.solved).length;
  const progressPercent = (solvedCount / challenges.length) * 100;

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12 w-full relative">
      {/* BACKGROUND DECORATIONS: Orbiting Orbs & Floating Shapes */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Orbiting Orb 1 */}
        <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_#3b6cff]"></div>
        </div>
        {/* Orbiting Orb 2 */}
        <div className="absolute bottom-[15%] right-[10%] w-96 h-96 rounded-full border border-secondary/10 animate-[spin_35s_linear_infinite_reverse]">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-secondary rounded-full shadow-[0_0_20px_#8b5cf6]"></div>
        </div>
        {/* Abstract Geometric Accents */}
        <div className="absolute top-[40%] right-[-5%] w-64 h-64 bg-primary/5 rotate-45 blur-2xl animate-pulse-slow"></div>
        <div className="absolute bottom-[5%] left-[10%] w-48 h-48 bg-secondary/5 -rotate-12 blur-3xl animate-pulse-slow"></div>
        
        {/* Fine-line Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      {/* Page Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-12 h-[1px] bg-blue-500/50"></span>
            <span className="text-xs font-bold tracking-[0.3em] text-blue-400 uppercase">Operation Center</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter">
            Mission <span className="text-primary">Board</span>
          </h1>
          <p className="text-slate-500 max-w-md">Decrypt vulnerabilities and secure flags to climb the global rankings.</p>
        </div>

        <div className="w-full md:w-auto min-w-[300px] glass-panel p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" /></svg>
          </div>
          <div className="flex justify-between items-end mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Progress</span>
            <span className="text-xl font-black text-primary">{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <p className="mt-3 text-[10px] text-slate-500 font-medium">SYSTEM STATUS: <span className="text-emerald-400">OPERATIONAL</span></p>
        </div>
      </div>

      {/* Modern Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-4 no-scrollbar relative z-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all duration-300 border uppercase tracking-widest whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-primary border-primary/50 text-white shadow-[0_0_25px_rgba(59,108,255,0.4)]' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
        {filteredChallenges.map(ch => (
          <div
            key={ch.id}
            onClick={() => setSelectedChallenge(ch)}
            className={`group relative flex flex-col glass-panel p-1 rounded-[2.5rem] transition-all duration-500 cursor-pointer overflow-hidden ${
              ch.solved 
                ? 'border-emerald-500/20 bg-emerald-500/[0.02]' 
                : 'hover:border-primary/40 hover:bg-primary/[0.02] hover:-translate-y-2'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            
            <div className="p-7 flex flex-col h-full z-10">
              <div className="flex justify-between items-start mb-6">
                <div className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${
                  ch.solved ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' : 'border-primary/30 text-primary bg-primary/5'
                }`}>
                  {ch.category}
                </div>
                {ch.solved && (
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                    ✓
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors leading-tight">
                {ch.title}
              </h3>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1">
                  {[...Array(Math.min(5, Math.ceil(ch.points / 100)))].map((_, i) => (
                    <div key={i} className={`w-1.5 h-1.5 rounded-full ${ch.solved ? 'bg-emerald-500/30' : 'bg-primary/30'}`}></div>
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Security Grade</span>
              </div>

              <div className="mt-auto flex items-end justify-between">
                <div>
                  <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">
                    {ch.points}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 ml-1">PTS</span>
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  ch.solved ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-white/20 group-hover:bg-primary group-hover:text-white group-hover:rotate-45 shadow-lg group-hover:shadow-primary/30'
                }`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </div>
              </div>
            </div>

            <div className="absolute right-[-10%] bottom-[-10%] text-[80px] font-black opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none select-none">
              {ch.id}
            </div>
          </div>
        ))}
      </div>

      {/* Challenge Detail Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-950/90 backdrop-blur-xl">
          <div className="w-full max-w-3xl glass-panel rounded-[3rem] shadow-2xl relative overflow-hidden animate-subtle-float">
            {/* Background Halo */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
            
            <button 
              onClick={() => setSelectedChallenge(null)}
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-xl transition-all z-20"
            >
              ✕
            </button>
            
            <div className="p-8 md:p-14 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary tracking-widest uppercase">
                  {selectedChallenge.category}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Node: #{selectedChallenge.id}</span>
              </div>

              <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">{selectedChallenge.title}</h3>
              
              <div className="flex items-center gap-8 mb-10 pb-8 border-b border-white/5">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Value</span>
                  <span className="text-2xl font-black text-primary">{selectedChallenge.points} <span className="text-xs">PTS</span></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Status</span>
                  <span className={`text-sm font-bold flex items-center gap-2 ${selectedChallenge.solved ? 'text-emerald-400' : 'text-amber-400'}`}>
                    <div className={`w-2 h-2 rounded-full animate-pulse ${selectedChallenge.solved ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                    {selectedChallenge.solved ? 'BREACHED' : 'ENCRYPTED'}
                  </span>
                </div>
              </div>

              <div className="mb-10">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-1">Intel Summary</h4>
                <div className="bg-slate-900/50 rounded-[2rem] p-8 border border-white/5 leading-relaxed text-slate-300 text-lg">
                   {selectedChallenge.description}
                </div>
              </div>

              {selectedChallenge.solved ? (
                <div className="p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-[2rem] flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(16,185,129,0.4)]">✓</div>
                  <div>
                    <h5 className="text-xl font-bold text-emerald-400">Node Breached</h5>
                    <p className="text-slate-400 text-sm">You have successfully captured this flag and secured the data stream.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSolve} className="space-y-4">
                  <div className="group relative">
                    <div className="absolute -inset-1 bg-neon-gradient rounded-3xl blur opacity-25 group-focus-within:opacity-100 transition duration-1000"></div>
                    <input 
                      type="text"
                      placeholder="Enter Decrypted Flag (e.g. FLAG{...})"
                      value={flagInput}
                      onChange={(e) => setFlagInput(e.target.value)}
                      className="relative w-full bg-slate-950 border border-white/10 rounded-2xl px-8 py-5 focus:outline-none focus:border-primary text-white font-mono text-lg transition-all"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn-neon w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest active:scale-[0.98]"
                  >
                    Submit Authorization
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenges;
