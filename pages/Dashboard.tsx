
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const Dashboard: React.FC = () => {
  const { user, team, createTeam, joinTeam } = useApp();
  const [view, setView] = useState<'main' | 'create' | 'join'>('main');
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');

  if (!user) return <div className="text-center py-20 text-slate-400">Please login to view dashboard.</div>;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createTeam(teamName, user.name);
    setView('main');
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    joinTeam(teamName, teamCode);
    setView('main');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 w-full">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 rounded-3xl bg-blue-600/20 flex items-center justify-center text-3xl">👤</div>
        <div>
          <h2 className="text-3xl font-bold">{user.name}</h2>
          <p className="text-slate-500">{user.college}</p>
        </div>
      </div>

      {!team ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {view === 'main' && (
            <>
              <button 
                onClick={() => setView('create')}
                className="glass p-12 rounded-[40px] border border-white/5 hover:border-blue-500/30 transition-all text-left group"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">➕</div>
                <h3 className="text-2xl font-bold mb-2">Create Team</h3>
                <p className="text-slate-400">Be the leader. Start your own squad and invite friends.</p>
              </button>
              <button 
                onClick={() => setView('join')}
                className="glass p-12 rounded-[40px] border border-white/5 hover:border-purple-500/30 transition-all text-left group"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">🔗</div>
                <h3 className="text-2xl font-bold mb-2">Join Team</h3>
                <p className="text-slate-400">Enter a code and join an existing elite squad.</p>
              </button>
            </>
          )}

          {view === 'create' && (
            <div className="col-span-2 glass p-10 rounded-[40px] border border-white/10">
              <h3 className="text-2xl font-bold mb-6">Create New Squad</h3>
              <form onSubmit={handleCreate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Squad Name</label>
                  <input 
                    type="text" required value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 text-white"
                    placeholder="CyberPhantoms"
                  />
                </div>
                <div className="flex gap-4">
                  <button type="submit" className="flex-grow py-4 bg-blue-600 rounded-2xl font-bold hover:bg-blue-500 transition-all">Establish Team</button>
                  <button type="button" onClick={() => setView('main')} className="px-8 py-4 glass border border-white/10 rounded-2xl font-bold">Back</button>
                </div>
              </form>
            </div>
          )}

          {view === 'join' && (
            <div className="col-span-2 glass p-10 rounded-[40px] border border-white/10">
              <h3 className="text-2xl font-bold mb-6">Join Existing Squad</h3>
              <form onSubmit={handleJoin} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Squad Name</label>
                    <input 
                      type="text" required value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Join Code</label>
                    <input 
                      type="text" required value={teamCode}
                      onChange={(e) => setTeamCode(e.target.value)}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-purple-500 text-white"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button type="submit" className="flex-grow py-4 bg-purple-600 rounded-2xl font-bold hover:bg-purple-500 transition-all">Link Up</button>
                  <button type="button" onClick={() => setView('main')} className="px-8 py-4 glass border border-white/10 rounded-2xl font-bold">Back</button>
                </div>
              </form>
            </div>
          )}
        </div>
      ) : (
        <div className="glass p-10 rounded-[40px] border border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-10 border-b border-white/5">
            <div>
              <p className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-1">TEAM SQUAD</p>
              <h3 className="text-4xl font-bold">{team.name}</h3>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-1">SCORE</p>
              <div className="text-4xl font-black text-white text-glow">{team.score}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Active Members
              </h4>
              <div className="space-y-3">
                {team.members.map((m, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs">👤</div>
                    <span className="font-medium">{m}</span>
                    {m === team.adminName && <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/20">ADMIN</span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass p-6 rounded-3xl border border-white/5">
              <h4 className="text-lg font-bold mb-4">Team Info</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Invite Code</p>
                  <div className="flex items-center gap-3">
                    <code className="text-xl font-mono text-blue-400 bg-blue-400/10 px-3 py-1 rounded-lg">{team.code}</code>
                    <button onClick={() => { navigator.clipboard.writeText(team.code); }} className="text-xs text-slate-400 hover:text-white transition-colors">Copy</button>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Squad ID</p>
                  <p className="font-mono text-sm text-slate-400">#CTF-{team.id.substring(0, 8)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
