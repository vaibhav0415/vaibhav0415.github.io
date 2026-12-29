import { ExternalLink } from "./ExternalLink";

/** A browser-style window showing the deployed site, with its address. */
export function LivePreview({ title, url }: { title: string; url: string }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border">
      <div className="truncate border-b border-border px-3 py-1.5 font-mono text-xs text-muted">
        {new URL(url).hostname}
      </div>
      <div className="relative aspect-video overflow-hidden bg-background">
        {/* Rendered at 4x and scaled down, so the site shows its desktop layout.
            Decorative only: hidden from screen readers, and inert so the embedded
            site cannot take focus and scroll this page. */}
        <iframe
          src={url}
          title={`Preview of ${title}`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          inert
          sandbox="allow-scripts allow-same-origin"
          className="pointer-events-none absolute top-0 left-0 h-[400%] w-[400%] origin-top-left scale-25"
        />
      </div>
      {/* The link covers the preview instead of wrapping the iframe. */}
      <ExternalLink href={url} aria-label={`Open ${title}`} className="absolute inset-0 rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent" />
    </div>
  );
}
