import type { SkillIconName } from "@/data/types";

const paths: Record<SkillIconName, string> = {
  code: "M8 6 2 12l6 6M16 6l6 6-6 6",
  layout: "M3 4h18v16H3zM3 9h18M9 9v11",
  server: "M3 4h18v7H3zM3 13h18v7H3zM7 7.5h.01M7 16.5h.01",
  database: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  tools: "M14 7a4 4 0 0 0 5 5l-8 8a2.8 2.8 0 0 1-4-4l8-8M14 7l3-3a5 5 0 0 0-3 8",
};

export function SkillIcon({ name }: { name: SkillIconName }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d={paths[name]} />
    </svg>
  );
}
