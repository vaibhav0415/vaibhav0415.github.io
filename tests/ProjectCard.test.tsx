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
