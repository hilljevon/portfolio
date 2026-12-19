import Link from "next/link";
import { contact } from "@/lib/projects";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6 text-sm">
        <Link href="/" className="font-semibold tracking-tight">
          Jevon Hill
        </Link>
        <div className="flex items-center gap-4 sm:gap-6 text-muted-foreground">
          <Link href="/#work" className="hover:text-foreground transition-colors">
            Work
          </Link>
          <Link href="/#experience" className="hover:text-foreground transition-colors">
            Experience
          </Link>
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <a href={`mailto:${contact.email}`} className="hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
