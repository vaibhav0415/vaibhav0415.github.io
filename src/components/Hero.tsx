import Image from "next/image";
import type { Profile } from "@/data/types";
import { ExternalLink } from "./ExternalLink";

export function Hero({ profile }: { profile: Profile }) {
  const initials = profile.name.split(" ").map((word) => word[0]).join("");

  return (
    <section className="flex flex-col-reverse items-center gap-10 py-20 sm:flex-row sm:justify-between">
      <div className="rise space-y-5 text-center sm:text-left">
        <p className="font-mono text-sm text-accent">{profile.role}</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="max-w-xl text-lg text-muted">{profile.tagline}</p>
        <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
          <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-medium text-background hover:opacity-90">
            View projects
          </a>
          <a href="#contact" className="rounded-full border border-border px-6 py-3 font-medium hover:border-accent">
            Contact me
          </a>
          {profile.resumeUrl && (
            <ExternalLink href={profile.resumeUrl} className="rounded-full border border-border px-6 py-3 font-medium hover:border-accent">
              Résumé
            </ExternalLink>
          )}
        </div>
      </div>
      {profile.photo ? (
        <Image src={profile.photo} alt={profile.name} width={224} height={224} priority className="rise size-40 shrink-0 rounded-full border-2 border-accent object-cover sm:size-56" />
      ) : (
        <div aria-hidden className="rise flex size-40 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-surface text-5xl font-bold sm:size-56">
          {initials}
        </div>
      )}
    </section>
  );
}
