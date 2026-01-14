
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-20 lg:py-32">
      {/* Hero Badge */}
      <div className="mb-8 animate-float">
        <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest uppercase">
          Next Gen Cyber Defense
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8">
        Unlock the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-400 text-glow">Cyber Frontier</span>
      </h1>

      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
        Join the world's most advanced Capture The Flag platform. Test your skills, collaborate with teams, and rise to the top of the leaderboard in a high-stakes digital arena.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Link 
          to="/challenges" 
          className="group relative px-10 py-4 bg-blue-600 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(37,99,235,0.4)]"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
          Explore Challenges
        </Link>
        <Link 
          to="/register" 
          className="px-10 py-4 glass rounded-full font-bold text-lg border border-white/10 hover:bg-white/5 transition-all hover:border-white/20"
        >
          Join Competition
        </Link>
      </div>

      {/* Visual Elements */}
      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {[
          { title: "Global Scoreboard", desc: "Real-time ranking of the world's best cyber talents.", icon: "🏆" },
          { title: "Advanced PWN", desc: "Complex scenarios designed by industry security veterans.", icon: "⚡" },
          { title: "Enterprise Grade", desc: "Built with the same tech stack as high-performance SaaS.", icon: "💎" }
        ].map((item, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-2 group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
