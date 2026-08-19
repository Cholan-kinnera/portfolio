export interface ProductCaseStudy {
  name: string;
  company: string;
  description: string;
  problem?: string;
  solution?: string;
  features?: string[];
  architecture?: string[];
  aiCapabilities?: string[];
  technologies?: string[];
  vision?: string;
  links?: {
    live?: string;
    github?: string;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SecondaryProject {
  id: string;
  title: string;
  label: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  backendStack: string[];
  frontendStack: string[];
  infraStack: string[];
  links?: {
    live?: string;
    github?: string;
  };
}

export interface PortfolioIdentity {
  name: string;
  primaryRole: string;
  founderRole: string;
  positioning: string;
  tagline: string;
  year: string;
  contacts: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'core' | 'ai' | 'frontend' | 'backend' | 'cloud' | 'database';
  related: string[];
}

export type CursorMode = 'default' | 'view' | 'enter' | 'explore' | 'interact' | 'link' | 'pointer' | 'hidden';

export interface CursorContextState {
  mode: CursorMode;
  text?: string;
  setCursorMode: (mode: CursorMode, text?: string) => void;
  resetCursor: () => void;
}
