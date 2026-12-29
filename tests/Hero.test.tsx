import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Hero } from "@/components/Hero";
import { profile } from "@/data/profile";

afterEach(cleanup);

describe("Hero", () => {
  it("links to the résumé only when a link is set", () => {
    const { rerender } = render(<Hero profile={{ ...profile, resumeUrl: undefined }} />);
    expect(screen.queryByRole("link", { name: "Résumé" })).toBeNull();

    rerender(<Hero profile={{ ...profile, resumeUrl: "https://example.com/cv" }} />);
    expect(screen.getByRole("link", { name: "Résumé" }).getAttribute("href")).toBe("https://example.com/cv");
  });
});
