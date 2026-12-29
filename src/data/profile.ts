import type { Profile, SkillGroup, TimelineEntry } from "./types";

export const profile: Profile = {
  name: "Vaibhav Varshney",
  role: "Full-Stack Developer",
  tagline: "I build reliable backends and clean web interfaces. Build it, test it, ship it.",
  about: [
    "I'm a full-stack developer with a focus on the backend. I enjoy designing APIs, modelling data and connecting them to interfaces that are easy to use.",
    "I've solved 500+ LeetCode problems and was selected for Amazon ML Summer School 2025.",
  ],
  email: "vv944445@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/vaibhav0415" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/vaibhav2721" },
    { label: "LeetCode", url: "https://leetcode.com/vaibhav_0415" },
  ],
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["Go", "Java", "TypeScript", "Python", "C++"] },
  { title: "Frontend", skills: ["React", "Angular", "Next.js", "Tailwind CSS"] },
  { title: "Backend and cloud", skills: ["Node.js", "Express", "AWS Lambda", "API Gateway"] },
  { title: "Data", skills: ["MongoDB", "DynamoDB", "SQL", "Pandas", "scikit-learn"] },
];

export const timeline: TimelineEntry[] = [
  {
    title: "Graduate Trainee Engineer",
    place: "Siemens",
    detail: "Full-stack development with a backend focus.",
  },
  {
    title: "B.Tech, Computer Science and Engineering",
    place: "GLA University",
    detail: "CGPA 8.72",
  },
];
