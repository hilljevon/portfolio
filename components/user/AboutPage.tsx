import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/projects";

export default function AboutPage() {
  return (
    <article className="py-20 sm:py-28">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">About</h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
        <p>
          I didn&apos;t start in software. I studied biological science at UC Irvine and
          spent my first years in healthcare on the operations side, where a lot of the
          day went to moving data between spreadsheets and systems by hand.
        </p>
        <p>
          I started writing scripts to take some of that work off people&apos;s plates.
          Nobody asked me to; I proposed the tools and built them end to end. They turned
          into web apps the case management team used every day, and leadership created a
          Software Analyst role so I could keep building. That led to my current position
          as an IT Applications Engineer II at Kaiser Permanente.
        </p>
        <p>
          Today my work is split between building and everything around it. On one side:
          Python and TypeScript tooling, vendor API integrations, and data pipelines. On
          the other: site surveys, requirements sessions with clinical and facilities
          teams, training, documentation, and incident response. I do my best work where
          those two overlap, translating what an operations team needs into something an
          engineer can build, and then building it.
        </p>
        <p>
          I&apos;m also completing an M.S. in Computer Science at Georgia Tech, with
          coursework in machine learning and health informatics.
        </p>
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Get in touch
        </h2>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <a
            href={`mailto:${contact.email}`}
            className="text-brand hover:underline underline-offset-4"
          >
            {contact.email}
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-brand hover:underline underline-offset-4"
          >
            LinkedIn <ArrowUpRight className="size-4" />
          </a>
          <Link href="/#work" className="text-brand hover:underline underline-offset-4">
            See my work
          </Link>
        </div>
      </div>
    </article>
  );
}
