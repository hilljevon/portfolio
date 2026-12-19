export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  org: string;
  role: string;
  period: string;
  category: string;
  summary: string;
  intro: string;
  links?: { label: string; href: string }[];
  images?: ProjectImage[];
  note?: string;
  sections: { heading: string; body: string[] }[];
  outcomes: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "rtls-integration",
    title: "RTLS & Environmental Monitoring Rollout",
    org: "Kaiser Permanente",
    role: "IT Applications Engineer II",
    period: "2025 – Present",
    category: "Integration · Implementation",
    summary:
      "Implementation lead and automation for a $25M+ Southern California move from AwarePoint to Securitas MobileView, covering 1,500+ monitored clinical assets.",
    intro:
      "Kaiser Permanente is replacing its legacy AwarePoint monitoring with Securitas MobileView, a NIST-compliant RTLS and environmental monitoring platform, across Southern California. I handle the technical integration and sustainment reporting, and I work directly with the clinical, pharmacy, and facilities teams who rely on the alerts.",
    note: "Internal tooling. Code and screenshots can't be shared, but I'm happy to walk through the architecture.",
    sections: [
      {
        heading: "The problem",
        body: [
          "Refrigerators holding medications and vaccines, operating rooms, and oncology units all have temperature compliance requirements. Each monitored asset needs the right alerts, routed to the right people, with a clear escalation path.",
          "Configuration and audit data lived in a vendor portal. Checking it meant exporting reports by hand and cross-referencing them against staff lists, so gaps were easy to miss.",
        ],
      },
      {
        heading: "Implementation",
        body: [
          "Led site surveys in San Diego and wrote the operational playbooks and training that clinical leaders use for alert governance, reporting, and asset ownership.",
          "Redesigned temperature-alert escalation tiers and recipient routing across two Orange County service areas (600–800 monitored assets), with workflows tailored to oncology, inpatient pharmacies, pediatric vaccine storage, and operating rooms.",
        ],
      },
      {
        heading: "Automation",
        body: [
          "Built a modular Python CLI on top of a shared REST API client for MobileView. It pulls asset inventory, sensor telemetry, and event logs into standardized Excel workbooks for field engineers, replacing manual portal exports.",
          "Wrote pandas audit pipelines against the AwarePoint API that scan 1,500+ assets for missed daily temperature logs. The first run flagged nearly 300 assets with no corrective-action or offline-device alerts configured.",
          "Automated alert-recipient management with Python, PowerShell, and Playwright: alert groups are reconciled against Active Directory distribution lists, recipients are batch-provisioned, and orphaned or empty groups are flagged.",
          "Built a web reporting dashboard that generates and distributes live rollout metrics to engineering leadership.",
        ],
      },
      {
        heading: "Support",
        body: [
          "Resolved 250+ MobileView incidents in ServiceNow, working across Facilities Engineering, pharmacy, and clinical operations on sensor connectivity, access, and routing issues. Identified and escalated a server-side failure that was disrupting monitoring across multiple regional service areas.",
        ],
      },
    ],
    outcomes: [
      "1,500+ clinical assets audited automatically",
      "~300 assets with missing alert coverage flagged and corrected",
      "250+ incidents resolved across facilities, pharmacy, and clinical teams",
      "Escalation routing redesigned for 600–800 assets in two service areas",
    ],
    stack: [
      "Python",
      "pandas",
      "PowerShell",
      "Playwright",
      "REST APIs",
      "Active Directory",
      "Securitas MobileView",
      "AwarePoint",
      "ServiceNow",
    ],
  },
  {
    slug: "case-priority-app",
    title: "Case Prioritization Model & API",
    org: "Kaiser Permanente",
    role: "Software Analyst",
    period: "2025",
    category: "Machine Learning · Full Stack",
    summary:
      "A TensorFlow inference API and Next.js front end that ranks 500+ inpatient cases each morning, cutting manual review from 90 minutes to 15.",
    intro:
      "Case management leadership triaged every inpatient case by hand each morning. I worked with the team to turn that review into a scored, ranked list they could act on, backed by a model trained on their own historical decisions.",
    images: [
      {
        src: "/triage-mlTraining-snip.png",
        alt: "TensorFlow model training code",
        width: 2920,
        height: 1448,
        caption: "Model training and feature configuration.",
      },
      {
        src: "/case_learn_snippet.png",
        alt: "FastAPI prediction endpoint code",
        width: 1280,
        height: 1624,
        caption: "Prediction endpoint: validates the census payload, loads the model, scores each case.",
      },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "The department carries 500+ inpatient cases on any given day, far more than staff can review in depth. Leadership went through a spreadsheet of 30+ fields per case (hospital, level of care, diagnosis, anticipated disposition) to decide where to focus, which took about 90 minutes every morning.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "Trained a TensorFlow model on historical assignment decisions to produce a priority score between 0 and 1 for each case. Preprocessing in pandas handles rule-based filtering and normalization; categorical fields like facility and diagnosis are one-hot encoded.",
          "Precision, recall, and F1 held in the 90–95% range on held-out data.",
          "The model is served through a Python API deployed on Railway with CI/CD. A Next.js front end parses the daily census export with ExcelJS, sends it for scoring, and returns a ranked list.",
        ],
      },
      {
        heading: "Result",
        body: [
          "Morning review dropped from about 90 minutes to 15. The scores also give leadership a consistent, auditable basis for how cases are prioritized.",
        ],
      },
    ],
    outcomes: [
      "83% less manual review time (90 → 15 minutes)",
      "500+ inpatient cases scored daily",
      "90–95% precision, recall, and F1",
      "Automated deploys via CI/CD on Railway",
    ],
    stack: ["TensorFlow", "Python", "pandas", "Next.js", "TypeScript", "ExcelJS", "Railway"],
  },
  {
    slug: "analytic-platform",
    title: "Clinical Analytics Platform",
    org: "Kaiser Permanente",
    role: "Software Analyst",
    period: "2025",
    category: "Data Engineering · Full Stack",
    summary:
      "Replaced static SAS and Power BI reporting with a PostgreSQL-backed web platform for live filtering and self-service case analysis.",
    intro:
      "Leadership reporting depended on static SAS and Power BI reports and a set of disconnected Excel census trackers. I gathered reporting requirements across departments and built one platform to replace them.",
    links: [{ label: "Live demo (sample data)", href: "https://reno-dynamic-dashboard.vercel.app" }],
    images: [
      {
        src: "/reno-dash-snip.png",
        alt: "Clinical analytics dashboard with KPI cards and bar charts",
        width: 3016,
        height: 1416,
      },
    ],
    sections: [
      {
        heading: "Data model and migration",
        body: [
          "Designed a normalized PostgreSQL schema and migrated the department's fragmented Excel case-census trackers into it. A web portal handles ingestion and validation, so bad rows are caught at upload instead of showing up later in reports.",
        ],
      },
      {
        heading: "Architecture",
        body: [
          "Python handles preprocessing and aggregation, Spring Boot serves the API, and the Next.js front end renders charts with Recharts. Monthly census data and performance metrics aggregate automatically.",
        ],
      },
      {
        heading: "Explore mode",
        body: [
          "Users can break down performance by nurse, facility, coverage type, level of care, and disposition, with filters applied instantly across every chart. It replaced a cycle of requesting a new report and waiting for it.",
        ],
      },
    ],
    outcomes: [
      "Retired static SAS and Power BI reporting workflows",
      "Excel trackers consolidated into one validated PostgreSQL database",
      "Self-service filtering across 10+ metrics and dimensions",
      "Reporting turnaround cut from days to seconds",
    ],
    stack: ["PostgreSQL", "Spring Boot", "Python", "Next.js", "TypeScript", "Recharts"],
  },
  {
    slug: "keyclass",
    title: "KeyClass: Weakly Supervised Clinical NLP",
    org: "Georgia Tech · CSE 6250",
    role: "Graduate project (team of 2)",
    period: "Fall 2026",
    category: "Machine Learning · Research",
    summary:
      "Reproduced and extended KeyClass in PyHealth to predict ICD-9 diagnosis categories from MIMIC-III discharge summaries without hand-labeled data.",
    intro:
      "KeyClass trains a text classifier from class descriptions and keywords alone, with no manually labeled examples. We reproduced it in the PyHealth framework for multi-label ICD-9 category prediction on MIMIC-III discharge summaries, then extended it.",
    sections: [
      {
        heading: "Pipeline",
        body: [
          "ClinicalBERT encodes the notes and category descriptions. Keyword-based labeling functions vote on each note, Snorkel aggregates the votes into probabilistic labels, and a PyTorch classifier trains on those labels.",
        ],
      },
      {
        heading: "What I fixed",
        body: [
          "Early results sat near chance. I traced it to a bug in how labeling-function votes were aggregated, fixed it, and added per-category confidence masking so low-confidence weak labels don't drown out the signal.",
          "Macro ROC-AUC rose from 0.514 to 0.640 across our benchmark experiments.",
        ],
      },
    ],
    outcomes: [
      "Macro ROC-AUC 0.514 → 0.640",
      "Found and fixed a label-aggregation bug",
      "Per-category confidence masking added as an extension",
    ],
    stack: ["Python", "PyTorch", "PyHealth", "ClinicalBERT", "Snorkel", "MIMIC-III"],
  },
  {
    slug: "transfer-automation-app",
    title: "Repatriation Documentation Tool",
    org: "Kaiser Permanente",
    role: "Software Analyst",
    period: "2023",
    category: "Workflow Automation",
    summary:
      "A Next.js app that turns clinical notes into standardized physician transfer templates, cutting turnaround from 2 hours to 20–30 minutes.",
    intro:
      "When a patient is moved back into a Kaiser facility from an outside hospital, physicians need a standardized summary. Writing it meant reading long clinical notes and copying details into a template by hand. This was the first tool I built, and it's what moved me from operations into software.",
    links: [
      {
        label: "Live demo (sample data)",
        href: "https://testing-git-demo-limited-jevons-projects-0dedbb2a.vercel.app/",
      },
    ],
    images: [
      {
        src: "/tx_tool_snippet.png",
        alt: "Repatriation documentation tool interface",
        width: 3008,
        height: 1532,
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "TypeScript parsing logic pulls the relevant details out of clinical summaries and fills the physician template automatically. Pulling details from a single summary went from about 15 minutes to under a second.",
          "It also parses the daily census file with ExcelJS to pre-fill transfer requests, and includes a contact directory for every regional facility so staff stop hunting for phone numbers.",
        ],
      },
      {
        heading: "Result",
        body: [
          "End-to-end documentation turnaround went from about 2 hours to 20–30 minutes, and requests became more consistent across the team.",
        ],
      },
    ],
    outcomes: [
      "Turnaround cut from ~2 hours to 20–30 minutes",
      "Summary extraction: ~15 minutes → under 1 second",
      "Facility contact directory built in",
    ],
    stack: ["Next.js", "React", "TypeScript", "ExcelJS"],
  },
  {
    slug: "data-dashboard-app",
    title: "Call Center Performance Dashboard",
    org: "Kaiser Permanente",
    role: "Software Analyst",
    period: "2025",
    category: "Data Analysis",
    summary:
      "Cleaned raw phone-system exports with pandas and turned them into interactive performance and attendance charts for leadership.",
    intro:
      "Leadership had raw CSV exports of call performance and attendance but no easy way to see trends. I built a small pipeline and dashboard to make them readable.",
    links: [
      {
        label: "Live demo (sample data)",
        href: "https://phone-stats-cpfhanb1l-jevons-projects-0dedbb2a.vercel.app/",
      },
    ],
    images: [
      {
        src: "/data_db_snip.png",
        alt: "Call center performance dashboard",
        width: 2970,
        height: 1512,
      },
    ],
    sections: [
      {
        heading: "Approach",
        body: [
          "The exports had nulls, mismatched types, and duplicates. I wrote the cleaning as reusable pandas classes so new exports go through the same validation, then converted the output to JSON for Recharts to render with tooltips and period comparisons.",
        ],
      },
    ],
    outcomes: [
      "Reusable, object-oriented cleaning pipeline",
      "Self-serve trend views for team performance and attendance",
    ],
    stack: ["Python", "pandas", "Next.js", "Recharts"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const contact = {
  email: "jevon623@gmail.com",
  linkedin: "https://www.linkedin.com/in/jevonhill23",
};
