export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  keyFeatures: string[];
  architectureNotes?: string;
  category: 'automation' | 'systems' | 'infra' | 'all';
}

export interface JournalLog {
  id: string;
  timestamp: string;
  category: 'system' | 'automation' | 'optimization' | 'design';
  title: string;
  description: string;
  details?: string;
  stats?: { label: string; value: string }[];
}

export interface TechItem {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  category: 'languages' | 'frameworks' | 'databases' | 'automation' | 'tools';
  description: string;
  metrics?: string;
}

export type ActiveTab = 'work' | 'tech' | 'journal' | 'contact';
