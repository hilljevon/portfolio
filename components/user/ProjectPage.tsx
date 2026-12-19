import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/projects";

export default function ProjectPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="py-16 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="size-4" /> All work
      </Link>

      <header className="mt-10">
        <p className="font-mono text-xs uppercase tracking-wider text-brand">
          {project.category}
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {project.intro}
        </p>

        {project.links && (
          <div className="mt-6 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline underline-offset-4"
              >
                {link.label} <ArrowUpRight className="size-4" />
              </a>
            ))}
          </div>
        )}

        <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-border py-6 text-sm">
          <div>
            <dt className="text-muted-foreground">Organization</dt>
            <dd className="mt-1">{project.org}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Timeline</dt>
            <dd className="mt-1">{project.period}</dd>
          </div>
        </dl>
      </header>

      {project.images?.[0] && (
        <figure className="mt-12">
          <Image
            src={project.images[0].src}
            alt={project.images[0].alt}
            width={project.images[0].width}
            height={project.images[0].height}
            sizes="(min-width: 768px) 720px, 100vw"
            priority
            className="w-full h-auto rounded-lg border border-border"
          />
          {project.images[0].caption && (
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {project.images[0].caption}
            </figcaption>
          )}
        </figure>
      )}

      {project.note && (
        <p className="mt-12 rounded-lg border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
          {project.note}
        </p>
      )}

      <div className="mt-12 space-y-12">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold">{section.heading}</h2>
            <div className="mt-3 space-y-4 leading-relaxed text-foreground/80">
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {project.images?.slice(1).map((image) => (
        <figure key={image.src} className="mt-12">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 720px, 100vw"
            className="mx-auto w-auto max-h-[560px] h-auto rounded-lg border border-border"
          />
          {image.caption && (
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}

      <section className="mt-14">
        <h2 className="text-lg font-semibold">Outcomes</h2>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {project.outcomes.map((outcome) => (
            <li key={outcome} className="py-3 text-foreground/80">
              {outcome}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-lg font-semibold">Stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tool) => (
            <li
              key={tool}
              className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {tool}
            </li>
          ))}
        </ul>
      </section>

      <Link
        href={`/${next.slug}`}
        className="group mt-20 flex items-center justify-between border-t border-border pt-8"
      >
        <span>
          <span className="block text-sm text-muted-foreground">Next project</span>
          <span className="mt-1 block font-medium group-hover:text-brand transition-colors">
            {next.title}
          </span>
        </span>
        <ArrowRight className="size-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-0.5 transition" />
      </Link>
    </article>
  );
}
