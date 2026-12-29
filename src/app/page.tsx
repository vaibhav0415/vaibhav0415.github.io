import { ExternalLink } from "@/components/ExternalLink";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Tilt } from "@/components/Tilt";
import { TagList } from "@/components/TagList";
import { certifications, profile, skillGroups, timeline } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="mx-auto w-full max-w-5xl px-6">
        <Hero profile={profile} />

        <Section id="about" title="About me">
          <div className="max-w-2xl space-y-4 text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map(({ title, skills }) => (
              <div key={title} className="space-y-3 rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-semibold">{title}</h3>
                <TagList label={title} tags={skills} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Tilt key={project.title}>
                <ProjectCard project={project} />
              </Tilt>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience and education">
          <ol className="space-y-8 border-l border-border pl-6">
            {timeline.map(({ title, place, period, detail }) => (
              <li key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-accent">
                  {place} · {period}
                </p>
                <p className="text-sm text-muted">{detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="space-y-3">
            {certifications.map(({ title, issuer, url }) => (
              <li key={url}>
                <ExternalLink href={url} className="font-medium hover:text-accent">
                  {title}
                </ExternalLink>
                <span className="text-muted"> · {issuer}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Get in touch">
          <p className="mb-6 text-muted">Have a role or a project in mind? Send me an email.</p>
          <a href={`mailto:${profile.email}`} className="inline-block rounded-full bg-accent px-6 py-3 font-medium text-background hover:opacity-90">
            {profile.email}
          </a>
          <ul className="mt-6 flex flex-wrap gap-6">
            {profile.links.map(({ label, url }) => (
              <li key={label}>
                <ExternalLink href={url} className="text-muted hover:text-accent">
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {profile.name}
      </footer>
    </>
  );
}
