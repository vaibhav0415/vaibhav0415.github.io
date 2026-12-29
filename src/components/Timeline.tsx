import type { TimelineEntry } from "@/data/types";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="space-y-6">
      {entries.map(({ title, place, period, detail }) => (
        <li key={`${title}-${place}-${period}`} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <p className="pt-1 font-mono text-sm text-accent sm:pt-6">{period}</p>
          <div className="rounded-2xl border border-l-4 border-border border-l-accent bg-surface p-6">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="font-medium">{place}</p>
            <p className="mt-2 text-sm text-muted">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
