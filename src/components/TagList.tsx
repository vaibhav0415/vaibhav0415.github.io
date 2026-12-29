export function TagList({ label, tags }: { label: string; tags: string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}
