import type { Profile } from "@/data/types";
import { CopyButton } from "./CopyButton";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./Reveal";

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16">
      <Reveal>
        <div className="contact-glow rounded-3xl border border-border px-6 py-16 text-center">
          <p className="font-mono text-sm text-accent">Get in touch</p>
          <h2 id="contact-title" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s build something <span className="gradient-text">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">Have a role or a project in mind? Send me an email.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-6 py-3 font-medium break-all text-background hover:opacity-90">
              {profile.email}
            </a>
            <CopyButton text={profile.email} label="Copy email" />
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {profile.links.map(({ label, url }) => (
              <li key={label}>
                <ExternalLink href={url} className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm transition hover:border-accent hover:text-accent motion-safe:hover:-translate-y-0.5">
                  {label} ↗
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
