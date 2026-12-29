import type { Certification } from "@/data/types";
import { ExternalLink } from "./ExternalLink";

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {items.map(({ title, issuer, url }) => (
        <li key={url}>
          <ExternalLink
            href={url}
            className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface p-6 transition hover:border-accent motion-safe:hover:-translate-y-1"
          >
            <span className="font-mono text-xs tracking-wide text-muted uppercase">{issuer}</span>
            <span className="font-semibold">{title}</span>
            <span className="mt-auto text-sm font-medium text-accent">View certificate ↗</span>
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
