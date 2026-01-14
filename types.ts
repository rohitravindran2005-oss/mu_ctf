
export enum Category {
  OSINT = 'OSINT',
  WEB = 'WEB',
  FORENSIC = 'FORENSIC',
  CRYPTO = 'CRYPTO',
  MISC = 'MISC',
  PWN = 'PWN'
}

export interface Challenge {
  id: string;
  title: string;
  points: number;
  category: Category;
  description: string;
  flag: string;
  solved: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
}

export interface Team {
  id: string;
  name: string;
  adminName: string;
  code: string;
  members: string[];
  score: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error';
}
