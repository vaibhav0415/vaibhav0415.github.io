import type { Project } from "./types";

// To add a project, append an entry here. The page creates its card.
export const projects: Project[] = [
  {
    title: "TaskFlow",
    description: "Project and task management for small teams, with a Kanban board and dashboard.",
    highlights: [
      "Owner, admin, member and viewer roles",
      "Drag-and-drop board, comments and activity history",
      "Email verification and project invites",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Zod"],
    codeUrl: "https://github.com/vaibhav0415/taskflow",
    demoUrl: "https://taskflow-olive-chi.vercel.app",
  },
  {
    title: "BrandSpark AI",
    description: "Generates content ideas, hashtags and posting times for Instagram and LinkedIn.",
    highlights: [
      "Ideas in English, Hindi or Hinglish",
      "API key stays on the server",
      "CSV export of saved results",
    ],
    tech: ["React", "TypeScript", "Vite", "Groq", "Vercel Functions"],
    codeUrl: "https://github.com/vaibhav0415/BrandSpark-AI",
    demoUrl: "https://brand-spark-ai-three.vercel.app",
  },
  {
    title: "Cravio",
    description: "Full-stack food ordering app with online payments and an admin panel.",
    highlights: [
      "Server-verified Razorpay payments and Cash on Delivery",
      "Prices calculated on the server",
      "Admin panel for menu and order status",
    ],
    tech: ["React", "Express", "MongoDB", "JWT", "Razorpay"],
    codeUrl: "https://github.com/vaibhav0415/CRAVIO-food-delivery-App",
    demoUrl: "https://cravio-web.vercel.app",
  },
];
