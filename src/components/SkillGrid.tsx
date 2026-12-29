import type { SkillGroup } from "@/data/types";
import { SkillIcon } from "./SkillIcon";
import { TagList } from "./TagList";

export function SkillGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {groups.map(({ title, icon, skills }) => (
        <div
          key={title}
          // A lone card in the last row stretches across both columns.
          className="space-y-4 rounded-2xl border border-border bg-surface p-6 transition hover:border-accent hover:shadow-lg hover:shadow-accent/10 motion-safe:hover:-translate-y-1 sm:last:odd:col-span-2"
        >
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-accent/15 p-2 text-accent">
              <SkillIcon name={icon} />
            </span>
            <h3 className="font-semibold">{title}</h3>
          </div>
          <TagList label={title} tags={skills} />
        </div>
      ))}
    </div>
  );
}
