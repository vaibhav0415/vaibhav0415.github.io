import Image from "next/image";
import type { Project } from "@/data/types";
import { ExternalLink } from "./ExternalLink";
import { LivePreview } from "./LivePreview";
import { TagList } from "./TagList";

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, highlights, tech, codeUrl, demoUrl, image } = project;

  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:border-accent hover:shadow-xl hover:shadow-accent/10 motion-safe:hover:-translate-y-1">
      {/* A screenshot, when set, replaces the live preview. */}
      {image ? (
        <Image src={image} alt={`Screenshot of ${title}`} width={640} height={360} className="rounded-lg" />
      ) : (
        demoUrl && <LivePreview title={title} url={demoUrl} />
      )}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-muted">{description}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <div className="mt-auto space-y-4">
        <TagList label={`${title} technologies`} tags={tech} />
        <div className="flex gap-4 text-sm font-medium text-accent">
          <ExternalLink href={codeUrl} className="hover:underline">
            Code<span className="sr-only"> for {title}</span>
          </ExternalLink>
          {demoUrl && (
            <ExternalLink href={demoUrl} className="hover:underline">
              Live demo<span className="sr-only"> of {title}</span>
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
