export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  demoLink: string;
  repoLink: string;
}