import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";

const sections = ["about", "skills", "projects", "experience", "contact"];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <a href="#top" aria-label="Back to top" className="transition duration-500 motion-safe:hover:[transform:rotateY(360deg)]">
          <Image src="/icon.svg" alt="" width={36} height={36} />
        </a>
        <ul className="order-last flex w-full justify-between text-sm capitalize sm:order-none sm:w-auto sm:gap-6">
          {sections.map((section) => (
            <li key={section}>
              <a href={`#${section}`} className="text-muted hover:text-accent">
                {section}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
