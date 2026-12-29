import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { TagList } from "@/components/TagList";
import { Tilt } from "@/components/Tilt";
import { Timeline } from "@/components/Timeline";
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
          <Timeline entries={timeline} />
        </Section>

        <Section id="certifications" title="Certifications">
          <Certifications items={certifications} />
        </Section>

        <Contact profile={profile} />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {profile.name}
      </footer>
    </>
  );
}
