"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// The theme script only needs to run from the pre-built HTML. Marking it as
// data in the browser avoids React's "script tag" warning.
const scriptProps = typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false} scriptProps={scriptProps}>
      {children}
    </NextThemesProvider>
  );
}
