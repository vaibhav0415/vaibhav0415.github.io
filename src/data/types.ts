export interface Project {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  codeUrl: string;
  demoUrl?: string;
  /** Path inside /public, for example "/projects/taskflow.png". */
  image?: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  about: string[];
  email: string;
  /** Image URL or path inside /public. Initials are shown until this is set. */
  photo?: string;
  /** Shareable link. The résumé button is hidden until this is set. */
  resumeUrl?: string;
  links: { label: string; url: string }[];
}

export type SkillIconName = "code" | "layout" | "server" | "database" | "tools";

export interface SkillGroup {
  title: string;
  icon: SkillIconName;
  skills: string[];
}

export interface TimelineEntry {
  title: string;
  place: string;
  period: string;
  detail: string;
}

export interface Certification {
  title: string;
  issuer: string;
  url: string;
}
