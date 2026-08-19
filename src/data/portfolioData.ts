import type { PortfolioIdentity, ProductCaseStudy, SecondaryProject, ExperienceItem, SkillNode } from '../types';

export const portfolioIdentity: PortfolioIdentity = {
  name: 'Cholan Kinnera',
  primaryRole: 'AI-Focused Full Stack Developer',
  founderRole: 'Founder — CRLabs AI',
  positioning: 'AI × Full Stack × Cloud',
  tagline: 'Building software products and exploring AI, cloud infrastructure, and modern engineering systems.',
  year: '2026',
  contacts: {
    github: 'https://github.com/Cholan-kinnera',
    linkedin: 'https://www.linkedin.com/in/cholan-abhaynadh-kinnera01',
    email: 'cholankinnera0415@gmail.com',
  },
};

export const crlabsData = {
  name: 'CRLabs AI',
  role: 'Founder — Cholan Kinnera',
  positioning: 'An AI venture exploring how intelligent software can move beyond assistance and into action.',
  description: 'Founded by Cholan Kinnera to pioneer software delivery intelligence and autonomous developer workflows.',
};

export const akesisData: ProductCaseStudy = {
  name: 'Akesis',
  company: 'CRLabs AI',
  description: 'Akesis is an AI-driven engineering platform for understanding software delivery workflows, diagnosing problems, and automating the path from failure to resolution.',
  problem: 'Software delivery pipelines require repetitive manual triage when builds break, causing release delays and engineering friction.',
  solution: 'Built under CRLabs AI, Akesis explores how intelligent systems can actively participate in the software delivery lifecycle.',
  features: [
    'Automated CI/CD error diagnosis and log pattern recognition',
    'Containerized diagnostic execution and patch verification',
    'Contextual anomaly detection across build artifacts',
    'Self-healing pipeline automation and release gate clearance',
  ],
  aiCapabilities: [
    'Log telemetry pattern classification',
    'Automated root-cause diagnostic synthesis',
    'Self-contained sandbox patch testing',
  ],
  technologies: [
    'Python',
    'LLM Models',
    'Neural Networks',
    'Docker',
    'Cloud CI/CD',
  ],
  vision: 'Engineering intelligent systems that actively participate in the modern software delivery lifecycle.',
  links: {},
};

export const nexusPMData: SecondaryProject = {
  id: 'nexus-pm',
  title: 'Nexus PM',
  label: 'PROJECT / 02',
  tagline: 'Enterprise-grade project and task management system with high-throughput API architecture.',
  description: 'A robust, production-style software platform demonstrating full-stack engineering discipline: secure authentication, role-based access control, caching layers, and containerized deployment.',
  features: [
    'JWT Authentication with secure Refresh Token Rotation',
    'Granular Role-Based Access Control (RBAC)',
    'Project & Task Lifecycle Management with Comments & Notifications',
    'Comprehensive Audit Activity Logs & Real-Time Dashboard Analytics',
    'AI-powered task summarization and prioritization support',
    'Redis caching layer for high-frequency dashboard queries',
  ],
  technologies: [
    'React',
    'TypeScript',
    'FastAPI',
    'PostgreSQL',
    'SQLAlchemy',
    'Redis',
    'JWT',
    'Docker',
    'Vercel',
    'Render',
    'Supabase',
    'Upstash',
  ],
  frontendStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  backendStack: ['FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'JWT Auth'],
  infraStack: ['Docker', 'Docker Compose', 'Render', 'Supabase', 'Upstash'],
};

export const gbjBuzzExperience: ExperienceItem = {
  company: 'GBJ Buzz Private Limited',
  role: 'Full Stack Developer Intern — AI Focus',
  period: '2026',
  type: 'Professional Experience',
  description: 'Stepping into professional software engineering: collaborating in multi-developer team environments, architecting scalable backend APIs, containerizing services, and optimizing database pipelines.',
  highlights: [
    'Engineered production-grade RESTful APIs and backend services using modern full-stack workflows',
    'Integrated Docker and Docker Compose for streamlined development environments and containerized service isolation',
    'Optimized relational database schemas and queries using PostgreSQL and layered Redis caching for performant data access',
    'Applied Git/GitHub branch-based review cycles and team engineering standards',
  ],
  technologies: [
    'Full Stack Development',
    'AI Integrations',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Docker Compose',
    'APIs',
    'Git & GitHub',
  ],
};

export const connectedSkills: SkillNode[] = [
  { id: 'fastapi', name: 'FastAPI', category: 'backend', related: ['python', 'sqlalchemy', 'postgresql', 'docker'] },
  { id: 'react', name: 'React', category: 'frontend', related: ['typescript', 'vite', 'tailwind', 'framer-motion'] },
  { id: 'python', name: 'Python', category: 'core', related: ['fastapi', 'llms', 'neural-networks', 'docker'] },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', related: ['sqlalchemy', 'redis', 'docker', 'supabase'] },
  { id: 'redis', name: 'Redis', category: 'database', related: ['fastapi', 'postgresql', 'upstash'] },
  { id: 'docker', name: 'Docker', category: 'cloud', related: ['docker-compose', 'fastapi', 'postgresql', 'aws'] },
  { id: 'aws', name: 'AWS', category: 'cloud', related: ['s3', 'cloudfront', 'route53', 'docker'] },
  { id: 'llms', name: 'LLM Systems', category: 'ai', related: ['neural-networks', 'python', 'akesis'] },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', related: ['react', 'vite', 'tailwind'] },
];
