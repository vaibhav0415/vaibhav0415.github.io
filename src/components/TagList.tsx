export function TagList({ label, tags }: { label: string; tags: string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-medium text-foreground">
          {tag}
        </li>
      ))}
    </ul>
  );
}
