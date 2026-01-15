
import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Scoreboard: React.FC = () => {
  const { scoreboard } = useApp();
  const topTeams = [...scoreboard].sort((a, b) => b.score - a.score).slice(0, 10);
  const chartData = topTeams.map(t => ({ name: t.name, score: t.score }));

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 w-full space-y-20">
      <div className="text-center">
        <h2 className="text-6xl font-black tracking-tighter mb-4 italic">COMMANDER BOARD</h2>
        <p className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Global Ranking Status</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Elite Operations</h3>
          {topTeams.slice(0, 3).map((team, idx) => (
            <div key={team.id} className={`glass-panel p-8 rounded-[32px] flex items-center gap-6 relative group transition-all ${
              idx === 0 ? 'border-primary shadow-[0_0_30px_rgba(59,108,255,0.2)]' : 'hover:border-white/20'
            }`}>
               <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black ${
                  idx === 0 ? 'bg-primary/20 text-primary' : 'bg-white/5 text-slate-400'
               }`}>
                  {idx + 1}
               </div>
               <div>
                  <h4 className="text-xl font-bold">{team.name}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{team.members.length} Agents</p>
               </div>
               <div className="ml-auto text-right">
                  <div className="text-2xl font-black">{team.score}</div>
                  <div className="text-[10px] font-bold text-primary uppercase">Points</div>
               </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-10">
          <div className="glass-panel p-10 rounded-[40px] h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0f1f', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#3b6cff', fontWeight: 'bold' }}
                />
                <Bar dataKey="score" radius={[12, 12, 0, 0]}>
                  {chartData.map((_, index) => (
                    <Cell fill={index === 0 ? '#3b6cff' : '#8b5cf6'} fillOpacity={1 - (index * 0.1)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-panel rounded-[40px] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Rank</th>
                  <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Squadron</th>
                  <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-right">Intel Score</th>
                </tr>
              </thead>
              <tbody>
                {topTeams.map((team, idx) => (
                  <tr key={team.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-10 py-6 font-mono text-slate-500 text-sm">#{idx + 1}</td>
                    <td className="px-10 py-6 font-bold text-lg">{team.name}</td>
                    <td className="px-10 py-6 text-right font-black text-primary text-xl">{team.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
