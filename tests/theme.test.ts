import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function palette(selector: string): Record<string, string> {
  const block = css.split(`\n${selector} {`)[1].split("}")[0];
  return Object.fromEntries([...block.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// 4.5:1 is the WCAG AA minimum for normal text.
describe.each([":root", ".dark"])("%s theme contrast", (selector) => {
  const colors = palette(selector);

  it.each(["foreground", "muted", "accent", "accent-soft"])("%s text is readable", (name) => {
    for (const background of [colors.background, colors.surface]) {
      expect(contrast(colors[name], background)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
