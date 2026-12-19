import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact, projects } from "@/lib/projects";

const experience = [
  {
    company: "Kaiser Permanente",
    location: "Los Angeles, CA",
    roles: [
      {
        title: "IT Applications Engineer II",
        period: "Nov 2025 – Present",
        detail:
          "Integration, automation, and implementation for a $25M+ RTLS and environmental monitoring rollout across Southern California. Python and PowerShell tooling against vendor APIs and Active Directory, site surveys, playbooks, and stakeholder training.",
      },
      {
        title: "Software Analyst",
        period: "Jan 2023 – Nov 2025",
        detail:
          "Proposed and built internal tools for inpatient case management: an ML prioritization API, a clinical analytics platform that replaced SAS and Power BI reporting, and documentation automation.",
      },
    ],
  },
  {
    company: "TD Cardiac Electrophysiology",
    location: "",
    roles: [
      {
        title: "Scribe / IT",
        period: "Jun 2020 – Dec 2022",
        detail:
          "Built and maintained the clinic's patient-facing web portal; supported documentation and record workflows in Epic.",
      },
    ],
  },
  {
    company: "Universal Electronics Inc.",
    location: "",
    roles: [
      {
        title: "IT Service Desk",
        period: "Aug 2018 – Feb 2021",
        detail:
          "Triaged hardware, software, and security tickets in ServiceNow for engineering teams; wrote troubleshooting and security procedures.",
      },
    ],
  },
];

const skills = [
  {
    group: "Languages",
    items: "Python, TypeScript, JavaScript, SQL, PowerShell, Bash, C++",
  },
  {
    group: "Web & Backend",
    items: "React, Next.js, Node.js, Spring Boot, REST APIs, PostgreSQL, Playwright, Git, CI/CD",
  },
  {
    group: "Data & ML",
    items: "pandas, PyTorch, TensorFlow, scikit-learn, ClinicalBERT, Snorkel, PyHealth",
  },
  {
    group: "Solution Delivery",
    items:
      "Requirements and workflow analysis, solution design, site surveys, stakeholder training, technical documentation, incident management",
  },
  {
    group: "Platforms",
    items: "Securitas MobileView, AwarePoint RTLS/EMS, ServiceNow, Epic, Active Directory",
  },
];

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 font-mono text-xs uppercase tracking-wider text-muted-foreground"
    >
      {children}
    </h2>
  );
}

export default function Page() {
  return (
    <>
      {/* Intro */}
      <section className="pt-20 pb-16 sm:pt-28">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Jevon Hill</h1>
        <p className="mt-4 text-xl sm:text-2xl leading-snug text-foreground/85 max-w-2xl">
          Software and solutions engineer. I build integrations, automation, and data
          tools for healthcare operations.
        </p>
        <p className="mt-6 leading-relaxed text-muted-foreground max-w-2xl">
          I&apos;m an IT Applications Engineer II at Kaiser Permanente. Most of my work
          starts with a conversation with clinical, pharmacy, or facilities teams about
          what&apos;s slowing them down, and ends with a tool they use every day: API
          integrations, compliance audits, and web apps built in Python, TypeScript, and
          SQL. I&apos;m also completing an M.S. in Computer Science at Georgia Tech.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1 text-brand hover:underline underline-offset-4"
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
        </div>
      </section>

      {/* Work */}
      <section className="py-12">
        <SectionHeading id="work">Selected work</SectionHeading>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/${project.slug}`} className="group block py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium group-hover:text-brand transition-colors">
                    {project.title}
                    <ArrowUpRight className="inline size-4 ml-1 -translate-y-px opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    {project.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{project.org}</p>
                <p className="mt-3 leading-relaxed text-foreground/80">{project.summary}</p>
                <p className="mt-3 font-mono text-xs text-muted-foreground">
                  {project.stack.slice(0, 5).join(" · ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section className="py-12">
        <SectionHeading id="experience">Experience</SectionHeading>
        <div className="mt-6 space-y-10">
          {experience.map((job) => (
            <div key={job.company}>
              <h3 className="font-medium">
                {job.company}
                {job.location && (
                  <span className="font-normal text-muted-foreground"> · {job.location}</span>
                )}
              </h3>
              <div className="mt-3 space-y-5">
                {job.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="text-foreground/90">{role.title}</span>
                      <span className="shrink-0 text-muted-foreground tabular-nums">
                        {role.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {role.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="py-12">
        <SectionHeading id="skills">Skills</SectionHeading>
        <dl className="mt-6 space-y-4 text-sm">
          {skills.map((skill) => (
            <div key={skill.group} className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-6">
              <dt className="font-medium">{skill.group}</dt>
              <dd className="leading-relaxed text-muted-foreground">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Education */}
      <section className="py-12">
        <SectionHeading id="education">Education</SectionHeading>
        <div className="mt-6 space-y-4 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <span>
              <span className="font-medium">Georgia Institute of Technology</span>
              <span className="text-muted-foreground"> · M.S. Computer Science (OMSCS)</span>
            </span>
            <span className="shrink-0 text-muted-foreground">Expected 2029</span>
          </div>
          <div>
            <span className="font-medium">University of California, Irvine</span>
            <span className="text-muted-foreground"> · B.S. Biological Science</span>
          </div>
        </div>
      </section>
    </>
  );
}
