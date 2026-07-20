export interface NavigationItem {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "Github" | "Linkedin" | "Mail";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  via?: string;
  period: string;
  location: string;
  current?: boolean;
  description: string[];
  projects?: string[];
  technologies: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: number;
  title: string;
  context: string;
  description: string;
  technologies: string[];
  links?: ProjectLink[];
}

export interface Education {
  institution: string;
  program: string;
  period: string;
  detail?: string;
}

export interface Organization {
  role: string;
  organization: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  profileImage: string;
  summary: string;
}
