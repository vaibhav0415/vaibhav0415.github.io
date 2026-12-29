import type { Certification, Profile, SkillGroup, TimelineEntry } from "./types";

export const profile: Profile = {
  name: "Vaibhav Varshney",
  role: "Full-Stack Developer",
  tagline: "I build reliable backends and clean web interfaces. Build it, test it, ship it.",
  about: [
    "I'm a full-stack developer with a focus on the backend. I enjoy designing APIs, modelling data and connecting them to interfaces that are easy to use.",
    "I've solved 500+ LeetCode problems and was selected for Amazon ML Summer School 2025.",
  ],
  email: "vv944445@gmail.com",
  // Follows the GitHub profile picture, so changing it there updates the site.
  photo: "https://github.com/vaibhav0415.png?size=480",
  resumeUrl: "https://drive.google.com/file/d/1klafYWQfC6-Som-TndVIAxJBtnJqv4e0/view",
  links: [
    { label: "GitHub", url: "https://github.com/vaibhav0415" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/vaibhav2721" },
    { label: "LeetCode", url: "https://leetcode.com/vaibhav_0415" },
    { label: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/vaibhav_0415" },
  ],
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", icon: "code", skills: ["Go", "Java", "TypeScript", "JavaScript", "Python", "C++"] },
  { title: "Frontend", icon: "layout", skills: ["React", "Angular", "Next.js", "Tailwind CSS"] },
  { title: "Backend and cloud", icon: "server", skills: ["REST APIs", "Node.js", "Express", "AWS Lambda", "API Gateway"] },
  { title: "Data", icon: "database", skills: ["MongoDB", "DynamoDB", "SQL", "Pandas", "scikit-learn"] },
  {
    title: "Tools and CS fundamentals",
    icon: "tools",
    skills: ["Git", "GitHub", "Swagger", "Bruno", "Data Structures and Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const timeline: TimelineEntry[] = [
  {
    title: "Graduate Trainee Engineer",
    place: "Siemens",
    period: "Aug 2026 – Present",
    detail: "Full-stack development with a backend focus.",
  },
  {
    title: "B.Tech, Computer Science and Engineering",
    place: "GLA University",
    period: "Sep 2022 – May 2026",
    detail: "CGPA 8.72",
  },
];

export const certifications: Certification[] = [
  {
    title: "Amazon ML Summer School 2025",
    issuer: "Amazon",
    url: "https://drive.google.com/file/d/1mwBbyitLdi4oxTNMP_Rl74tUH4ZC4V7I/view",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/specialization/FS10MELKWAZE",
  },
  {
    title: "Complete Machine Learning and Data Science",
    issuer: "GeeksforGeeks",
    url: "https://www.geeksforgeeks.org/certificate/ed50241a7401cda881f191f9b073d272",
  },
];
