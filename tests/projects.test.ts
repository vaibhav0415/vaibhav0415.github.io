import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";

// Guards the file that gets edited whenever a project is added.
describe("project data", () => {
  it("has unique titles", () => {
    const titles = projects.map((project) => project.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it.each(projects)("$title has complete, valid details", (project) => {
    expect(project.description).not.toBe("");
    expect(project.highlights.length).toBeGreaterThan(0);
    expect(project.tech.length).toBeGreaterThan(0);
    for (const url of [project.codeUrl, project.demoUrl]) {
      if (url !== undefined) expect(new URL(url).protocol).toBe("https:");
    }
    if (project.image) {
      expect(existsSync(join(process.cwd(), "public", project.image))).toBe(true);
    }
  });
});
