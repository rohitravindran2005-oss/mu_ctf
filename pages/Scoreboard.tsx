
import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Scoreboard: React.FC = () => {
  const { scoreboard } = useApp();
  
  // Sort and take top 10
  const topTeams = [...scoreboard]
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  const chartData = topTeams.map(t => ({
    name: t.name,
    score: t.score
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass px-4 py-2 border border-white/10 rounded-xl">
          <p className="text-sm font-bold text-white">{label}</p>
          <p className="text-xs text-blue-400 font-mono">{payload[0].value} points</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 w-full space-y-12">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">Hall of Fame</h2>
        <p className="text-slate-500">Live rankings of the top digital warriors.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top 3 Podium */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xl font-bold px-4">Elite Tier</h3>
          <div className="space-y-4">
            {topTeams.slice(0, 3).map((team, idx) => (
              <div key={team.id} className="glass p-6 rounded-[32px] border border-white/10 flex items-center gap-6 relative overflow-hidden group">
                {/* Ranking Num */}
                <div className={`text-4xl font-black italic opacity-20 absolute -right-2 -bottom-2 ${
                   idx === 0 ? 'text-yellow-400' : idx === 1 ? 'text-slate-300' : 'text-orange-400'
                }`}>0{idx + 1}</div>
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
                  idx === 0 ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 shadow-[0_0_20px_rgba(234,179,8,0.1)]' :
                  idx === 1 ? 'bg-slate-300/10 text-slate-300 border border-slate-300/20' :
                  'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                }`}>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                </div>
                
                <div>
                  <h4 className="text-xl font-bold">{team.name}</h4>
                  <p className="text-sm text-slate-500">{team.members.length} members</p>
                </div>
                
                <div className="ml-auto text-right">
                  <p className="text-2xl font-black text-white">{team.score}</p>
                  <p className="text-[10px] uppercase tracking-tighter text-slate-500 font-bold">PTS</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Graph and List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 rounded-[40px] border border-white/10 h-[400px]">
            <h3 className="text-xl font-bold mb-8">Score Distribution</h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 0 ? '#3b82f6' : index === 1 ? '#8b5cf6' : '#6366f1'} 
                      fillOpacity={1 - (index * 0.08)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass rounded-[40px] border border-white/10 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/5">
                  <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Rank</th>
                  <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Squad</th>
                  <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Admin</th>
                  <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {topTeams.map((team, idx) => (
                  <tr key={team.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="px-8 py-5 font-mono text-slate-400">#{idx + 1}</td>
                    <td className="px-8 py-5 font-bold text-lg">{team.name}</td>
                    <td className="px-8 py-5 text-slate-500">{team.adminName}</td>
                    <td className="px-8 py-5 text-right font-black text-blue-400">{team.score}</td>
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
