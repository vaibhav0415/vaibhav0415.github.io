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
  /** Path inside /public. Initials are shown until this is set. */
  photo?: string;
  links: { label: string; url: string }[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface TimelineEntry {
  title: string;
  place: string;
  detail: string;
}
