import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "@/components/CopyButton";

afterEach(cleanup);

describe("CopyButton", () => {
  it("copies the text and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

    render(<CopyButton text="me@example.com" label="Copy email" />);
    fireEvent.click(screen.getByRole("button"));

    expect(writeText).toHaveBeenCalledWith("me@example.com");
    expect(await screen.findByText("Copied ✓")).toBeDefined();
  });
});
