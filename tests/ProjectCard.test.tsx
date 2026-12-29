import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/data/types";

const project: Project = {
  title: "Demo",
  description: "A demo project",
  highlights: ["One highlight"],
  tech: ["React"],
  codeUrl: "https://example.com/code",
  demoUrl: "https://example.com/demo",
};

afterEach(cleanup);

describe("ProjectCard", () => {
  it("shows the project with safe external links", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Demo" })).toBeDefined();
    const demo = screen.getByRole("link", { name: /live demo/i });
    expect(demo.getAttribute("href")).toBe(project.demoUrl);
    expect(demo.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("hides the demo link and screenshot when not provided", () => {
    render(<ProjectCard project={{ ...project, demoUrl: undefined }} />);

    expect(screen.queryByRole("link", { name: /live demo/i })).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("ProjectCard preview", () => {
  it("lazy-loads the live site only when there is a demo", () => {
    const { rerender } = render(<ProjectCard project={project} />);
    const frame = screen.getByTitle("Preview of Demo");
    expect(frame.getAttribute("src")).toBe(project.demoUrl);
    expect(frame.getAttribute("loading")).toBe("lazy");

    rerender(<ProjectCard project={{ ...project, demoUrl: undefined }} />);
    expect(screen.queryByTitle("Preview of Demo")).toBeNull();
  });
});

describe("ProjectCard preview accessibility", () => {
  it("keeps the embedded site outside the link and hidden from screen readers", () => {
    render(<ProjectCard project={project} />);
    const frame = screen.getByTitle("Preview of Demo");

    expect(frame.closest("a")).toBeNull();
    expect(frame.getAttribute("aria-hidden")).toBe("true");
    expect(frame.hasAttribute("inert")).toBe(true);
    expect(screen.getByRole("link", { name: "Open Demo" }).getAttribute("href")).toBe(project.demoUrl);
  });
});
