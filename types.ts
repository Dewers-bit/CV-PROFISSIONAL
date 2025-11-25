import { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  level?: string;
  icon?: LucideIcon;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  type: 'Academic' | 'AI' | 'Web' | 'Marketing';
}

export interface Certification {
  institution: string;
  course: string;
  year?: string;
  details?: string;
}

export interface SocialStat {
  label: string;
  value: string;
  description: string;
}