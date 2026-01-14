
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, Team, Challenge, Category, Notification } from '../types';

interface AppState {
  user: User | null;
  team: Team | null;
  challenges: Challenge[];
  scoreboard: Team[];
  notifications: Notification[];
  login: (email: string) => void;
  register: (userData: Omit<User, 'id'>) => void;
  logout: () => void;
  createTeam: (name: string, adminName: string) => void;
  joinTeam: (name: string, code: string) => void;
  solveChallenge: (id: string, flag: string) => boolean;
  addNotification: (message: string, type: 'success' | 'error') => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const initialChallenges: Challenge[] = [
  { id: '1', title: 'Source Leak', points: 100, category: Category.WEB, description: 'Find the hidden flag in the source code of the homepage.', flag: 'FLAG{view_source_is_key}', solved: false },
  { id: '2', title: 'Base Logic', points: 150, category: Category.CRYPTO, description: 'Decode this: RkxBR3tiYXNlNjRfcmV2ZWFsZWQ0M30=', flag: 'FLAG{base64_revealed43}', solved: false },
  { id: '3', title: 'Header Hunt', points: 200, category: Category.WEB, description: 'The server response might have something interesting.', flag: 'FLAG{x_custom_header_found}', solved: false },
  { id: '4', title: 'EXIF Probe', points: 250, category: Category.FORENSIC, description: 'Check the metadata of the provided image.', flag: 'FLAG{gps_metadata_leaked}', solved: false },
  { id: '5', title: 'Stack Overflow', points: 500, category: Category.PWN, description: 'Exploit the buffer overflow to gain access.', flag: 'FLAG{pwn_master_2024}', solved: false },
  { id: '6', title: 'Twitter Dig', points: 100, category: Category.OSINT, description: 'An admin recently posted a screenshot. Can you find the flag?', flag: 'FLAG{tweet_leak_found}', solved: false },
];

const initialScoreboard: Team[] = [
  { id: 't1', name: 'NullPointers', adminName: 'Alice', code: 'NP-123', members: ['Alice', 'Bob'], score: 1200 },
  { id: 't2', name: 'CyberKnights', adminName: 'Charlie', code: 'CK-456', members: ['Charlie'], score: 1100 },
  { id: 't3', name: 'RootAccess', adminName: 'Eve', code: 'RA-789', members: ['Eve', 'Mallory'], score: 950 },
  { id: 't4', name: 'ShadowRun', adminName: 'Trent', code: 'SR-000', members: ['Trent'], score: 800 },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [team, setTeam] = useState<Team | null>(null);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [scoreboard, setScoreboard] = useState<Team[]>(initialScoreboard);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: 'success' | 'error') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const login = (email: string) => {
    const mockUser: User = { id: 'u1', name: 'Candidate', email, phone: '123456789', college: 'Tech University' };
    setUser(mockUser);
    addNotification('Logged in successfully', 'success');
  };

  const register = (userData: Omit<User, 'id'>) => {
    setUser({ ...userData, id: Date.now().toString() });
    addNotification('Registered successfully', 'success');
  };

  const logout = () => {
    setUser(null);
    setTeam(null);
    addNotification('Logged out', 'success');
  };

  const createTeam = (name: string, adminName: string) => {
    const newTeam: Team = {
      id: Date.now().toString(),
      name,
      adminName,
      code: Math.random().toString(36).substring(2, 8).toUpperCase(),
      members: [adminName],
      score: 0
    };
    setTeam(newTeam);
    setScoreboard(prev => [...prev, newTeam].sort((a, b) => b.score - a.score));
    addNotification('Team created!', 'success');
  };

  const joinTeam = (name: string, code: string) => {
    const existingTeam = scoreboard.find(t => t.name === name && t.code === code);
    if (existingTeam) {
      setTeam({ ...existingTeam, members: [...existingTeam.members, user?.name || 'New Member'] });
      addNotification(`Joined ${name}`, 'success');
    } else {
      addNotification('Invalid team details', 'error');
    }
  };

  const solveChallenge = (id: string, flag: string) => {
    const challenge = challenges.find(c => c.id === id);
    if (!challenge || challenge.solved) return false;

    if (challenge.flag === flag) {
      setChallenges(prev => prev.map(c => c.id === id ? { ...c, solved: true } : c));
      if (team) {
        const updatedScore = team.score + challenge.points;
        setTeam(prev => prev ? { ...prev, score: updatedScore } : null);
        setScoreboard(prev => prev.map(t => t.id === team.id ? { ...t, score: updatedScore } : t).sort((a, b) => b.score - a.score));
      }
      addNotification(`Correct! +${challenge.points} points`, 'success');
      return true;
    } else {
      addNotification('Incorrect flag. Try again.', 'error');
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      user, team, challenges, scoreboard, notifications,
      login, register, logout, createTeam, joinTeam, solveChallenge, addNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
