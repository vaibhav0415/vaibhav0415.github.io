import Image from "next/image";
import icon from "@/app/icon.svg";
import { ThemeToggle } from "./ThemeToggle";

const sections = ["about", "skills", "projects", "experience", "certifications", "contact"];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <a href="#top" aria-label="Back to top" className="transition duration-500 motion-safe:hover:[transform:rotateY(360deg)]">
          <Image src={icon} alt="" width={36} height={36} />
        </a>
        <ul className="order-last flex w-full flex-wrap justify-center gap-x-4 gap-y-1 text-sm capitalize md:order-none md:w-auto md:gap-x-6">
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
