
export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  stack: string[];
  description: string[];
}

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface CaseStudy {
  title: string;
  link?: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack?: string[];
  image?: string;
  architecture?: {
    caption: string;
    steps: ArchitectureStep[];
  };
}

export interface Project {
  title: string;
  platform: string;
  categories: ('flutter' | 'kotlin' | 'go' | 'web')[];
  description: string;
  tags: string[];
  link?: string;
  liveSite?: string;
  github?: string;
  playStore?: string;
  mavenCentral?: string;
  marketplace?: string;
  details: string[];
  video?: string;
  thumbnail?: string;
  image?: string;
  caseStudy?: CaseStudy;
}

export interface SkillCategory {
  category: string;
  summary: string;
  skills: string[];
}

export interface BlogPost {
  title: string;
  link: string;
  thumbnail: string;
  description: string;
  date: string;
}
