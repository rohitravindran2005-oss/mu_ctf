
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-24 min-h-[80vh]">
      <div className="inline-block px-4 py-1.5 glass-panel rounded-full text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-12 animate-subtle-float">
        System Protocol: Activated
      </div>

      <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-10 leading-none">
        THE NEXT <br/>
        <span className="text-glow bg-clip-text text-transparent bg-neon-gradient">EVOLUTION</span>
      </h1>

      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-16 leading-relaxed font-medium">
        Enter a hyper-realistic digital sandbox designed for the world's most elite cybersecurity specialists. Decrypt, exploit, and conquer.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        <Link to="/challenges" className="btn-neon px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest scale-100 hover:scale-105 active:scale-95 transition-all">
          Launch Console
        </Link>
        <Link to="/about" className="glass-panel px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all">
          Protocol Info
        </Link>
      </div>

      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-4">
        {[
          { title: "Real-time Intelligence", desc: "Live-updating nodes with adaptive difficulty.", label: "OSINT" },
          { title: "Hardware PWN", desc: "Low-level exploitation in simulated environments.", label: "PWN" },
          { title: "Neural Scoreboard", desc: "Advanced metrics and predictive rankings.", label: "AI" }
        ].map((item, idx) => (
          <div key={idx} className="glass-panel p-10 rounded-[32px] text-left group hover:border-primary/40 transition-all">
            <div className="text-xs font-bold text-primary mb-4 tracking-[0.3em] uppercase">{item.label}</div>
            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
