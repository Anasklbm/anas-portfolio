import { useEffect, useState } from "react";
import "./App.css";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const skillGroups = [
  {
    "title": "Application Support",
    "icon": "window",
    "skills": [
      "L2 Application Support",
      "Production Support",
      "Incident Management",
      "Problem Management",
      "Change Management",
      "SLA Management",
      "ITIL",
      "ServiceNow",
      "JIRA"
    ]
  },
  {
    "title": "Systems & Networking",
    "icon": "tools",
    "skills": [
      "Windows Server 2016/2019/2022",
      "IIS",
      "Active Directory",
      "Group Policy",
      "DFS",
      "VMware Horizon",
      "Microsoft 365",
      "TCP/IP",
      "DNS",
      "DHCP",
      "VPN"
    ]
  },
  {
    "title": "Monitoring & Automation",
    "icon": "code",
    "skills": [
      "Datadog",
      "Splunk",
      "New Relic",
      "Grafana",
      "PowerShell",
      "Selenium",
      "Power Automate",
      "Python"
    ]
  },
  {
    "title": "Databases & APIs",
    "icon": "database",
    "skills": [
      "Microsoft SQL Server",
      "MySQL",
      "MongoDB",
      "SQL Queries",
      "Data Validation",
      "REST APIs",
      "Postman",
      "Swagger"
    ]
  },
  {
    "title": "Development",
    "icon": "code",
    "skills": [
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "Bootstrap"
    ]
  },
  {
    "title": "Cloud & Version Control",
    "icon": "tools",
    "skills": [
      "AWS (basics)",
      "Kubernetes (familiarity)",
      "CI/CD concepts",
      "Git",
      "GitHub",
      "GitLab",
      "GitHub Copilot"
    ]
  }
];

const supportAreas = [
  {
    number: "01",
    icon: "window",
    title: "Application & Production Support",
    description: "Supporting business-critical web and Windows applications in enterprise environments.",
    points: [
      "Investigate application errors and service interruptions",
      "Support 25+ enterprise applications",
      "Perform post-release and change health checks",
    ],
  },
  {
    number: "02",
    icon: "tools",
    title: "Incident & Problem Management",
    description: "Working through incidents with a structured ITIL and SLA-focused approach.",
    points: [
      "Manage incidents, requests, changes and problems",
      "Coordinate major incident bridge calls",
      "Document findings, RCA and recurring issues",
    ],
  },
  {
    number: "03",
    icon: "database",
    title: "Database, Logs & API Troubleshooting",
    description: "Using logs, SQL and API tools to investigate application and data-related issues.",
    points: [
      "Perform approved SQL queries and data checks",
      "Review application logs and API responses",
      "Collaborate with DBAs and development teams",
    ],
  },
  {
    number: "04",
    icon: "code",
    title: "Monitoring & Automation",
    description: "Using monitoring tools and scripts to improve visibility and reduce repetitive work.",
    points: [
      "Monitor availability and infrastructure alerts",
      "Use PowerShell and Selenium for automation",
      "Prepare operational reports and support documentation",
    ],
  },
];

const projects = [
  {
    "number": "01",
    "title": "Social Media Platform",
    "category": "Full stack / 2023",
    "description": "A social platform with login and password recovery, posts, likes, comments, profiles and admin tools, with real-time updates.",
    "technologies": [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io"
    ],
    "github": "https://github.com/Anasklbm",
    "icon": "code",
    "theme": "recipe"
  },
  {
    "number": "02",
    "title": "College Vote",
    "category": "Academic project / 2021",
    "description": "An online voting system that lets registered colleges and schools run elections on a responsive web interface.",
    "technologies": [
      "PHP",
      "MySQL",
      "JavaScript",
      "jQuery",
      "AJAX",
      "Bootstrap"
    ],
    "github": "https://github.com/Anasklbm",
    "icon": "window",
    "theme": "medical"
  },
  {
    "number": "03",
    "title": "Ezy Shop",
    "category": "Academic project / 2020",
    "description": "A web shopping system that lets an existing shop's customers buy its products online.",
    "technologies": [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],
    "github": "https://github.com/Anasklbm",
    "icon": "database",
    "theme": "travel"
  }
];

const cvs = [
  {"number": "01", "label": "PRODUCTION SUPPORT", "title": "Production Support Engineer", "description": "For Production Support and L2 Support roles.", "skills": ["ITIL", "SLA", "Monitoring"], "href": "/CV/ANAS_Y_Production_Support_Engineer.pdf", "filename": "ANAS_Y_Production_Support_Engineer.pdf"},
  {"number": "02", "label": "APPLICATION SUPPORT", "title": "Application Support Engineer", "description": "For Application Support roles.", "skills": ["SQL", "REST APIs", "Log analysis"], "href": "/CV/ANAS_Y_Application_Support_Engineer.pdf", "filename": "ANAS_Y_Application_Support_Engineer.pdf"},
  {"number": "03", "label": "IT SUPPORT", "title": "IT Support Engineer", "description": "For IT Support and System Support roles.", "skills": ["Windows Server", "Active Directory", "Networking"], "href": "/CV/Anas_Y_IT_Support_Engineer.pdf", "filename": "Anas_Y_IT_Support_Engineer.pdf"},
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Confirm the impact, gather symptoms, review alerts and logs, and identify the affected service.",
  },
  {
    number: "02",
    title: "Investigate",
    description:
      "Troubleshoot methodically across the application, database, operating system, network and integrations.",
  },
  {
    number: "03",
    title: "Resolve & Improve",
    description:
      "Coordinate the right teams, validate service recovery, communicate updates and document the outcome.",
  },
];

function Icon({ name, className = "size-4" }) {
  const paths = {
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </>
    ),
    right: (
      <>
        <path d="M4 12h15" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    github: (
      <>
        <path d="M8 19c-4.2 1.3-4.2-2.1-5.8-2.6M13.8 21v-3.1a2.7 2.7 0 0 0-.8-2.1c2.8-.3 5.8-1.4 5.8-6.3a4.9 4.9 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12.4 12.4 0 0 0-6.5 0C4.8 2.4 3.7 2.7 3.7 2.7a4.6 4.6 0 0 0-.1 3.4 4.9 4.9 0 0 0-1.3 3.4c0 4.9 3 6 5.8 6.3a2.7 2.7 0 0 0-.8 2.1V21" />
      </>
    ),
    linkedin: (
      <>
        <path d="M4 9v11" />
        <path d="M4 5v.1" />
        <path d="M9 20v-6a4 4 0 0 1 8 0v6" />
        <path d="M9 10v10" />
        <path d="M17 14v6" />
      </>
    ),
    window: (
      <>
        <rect x="3" y="4" width="18" height="15" rx="1" />
        <path d="M3 8h18M8 19v2m8-2v2m-5-13h6" />
      </>
    ),
    code: (
      <>
        <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    tools: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4l-3.1 3.1-3-3z" />
        <path d="m15 4 5 5" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M4 5.5v16M8 7h8m-8 4h8" />
      </>
    ),
    bus: (
      <>
        <path d="M5 17V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12M5 10h14M5 15h14M7 20h2m6 0h2" />
        <circle cx="7.5" cy="17.5" r="1" />
        <circle cx="16.5" cy="17.5" r="1" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/40"
      style={{ "--reveal-order": index }}
    >
      <div
        className={`project-art project-art--${project.theme} relative h-24 overflow-hidden`}
        aria-hidden="true"
      >
        <div className="project-art-grid pointer-events-none absolute inset-0"></div>
        <div className="project-art-content relative flex h-full items-start justify-between gap-4 p-4">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
            Project / {project.number}
          </span>
          <Icon name={project.icon} className="size-6 text-accent-light" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
            {project.category}
          </p>
          <span className="font-editorial text-sm text-ink-muted">
            {project.number}
          </span>
        </div>
        <h3 className="mb-3 font-editorial text-2xl font-normal leading-tight tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mb-4 text-xs leading-6 text-ink-soft">
          {project.description}
        </p>
        <ul className="mb-3 flex flex-wrap gap-1.5 p-0">
          {project.technologies.map((technology) => (
            <li
              className="list-none rounded-full border border-white/10 bg-elevated px-2.5 py-1 text-[10px] text-ink-soft"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
          {project.liveDemo && (
            <a
              className="inline-flex min-h-11 items-center gap-3 border-b border-accent/50 text-xs font-semibold text-accent-light transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
              <Icon name="arrow" className="size-4" />
            </a>
          )}
          {project.github && <a
            className="inline-flex min-h-11 items-center gap-3 border-b border-ink/50 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit my GitHub
            <Icon name="arrow" className="size-4" />
          </a>}
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = navigation
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="site-nav sticky top-0 z-50 border-b border-white/10 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] w-[calc(100%-2rem)] max-w-7xl items-center justify-between gap-6 sm:w-[calc(100%-3rem)]">
          <a
            className="flex items-baseline gap-2 text-xl font-bold tracking-tight text-ink"
            href="#home"
            onClick={closeMenu}
          >
            Anas<span className="text-accent">.</span>
            <span className="hidden text-[9px] font-semibold tracking-[0.16em] text-ink-muted sm:inline">
              Y / PRODUCTION SUPPORT
            </span>
          </a>

          <button
            className="inline-flex size-11 items-center justify-center border border-ink/15 bg-transparent text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="portfolio-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-5" />
          </button>

          <div
            id="portfolio-navigation"
            className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-4 top-full gap-0 border-x border-b border-white/10 bg-elevated px-5 pb-5 pt-2 shadow-lg shadow-black/30 lg:static lg:flex lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            {navigation.map(([label, href]) => (
              <a
                className={`nav-link border-b border-white/10 py-3 text-xs font-semibold text-ink-soft transition-colors hover:text-ink lg:border-0 lg:py-2 ${activeSection === href.slice(1) ? "nav-link--active text-accent" : ""}`}
                aria-current={activeSection === href.slice(1) ? "location" : undefined}
                href={href}
                key={label}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a
              className="mt-4 inline-flex min-h-10 items-center justify-between gap-4 rounded-full bg-accent px-4 text-xs font-bold text-paper transition-colors hover:bg-accent-bright lg:mt-0"
              href="/CV/ANAS_Y_Production_Support_Engineer.pdf"
              download="ANAS_Y_Production_Support_Engineer.pdf"
              onClick={closeMenu}
            >
              Download Resume
              <Icon name="download" className="size-4" />
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section
          className="hero-section"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="hero-entrance hero-delay-1 mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-accent-light">
                <span className="h-px w-8 bg-accent"></span>
                HELLO, I&apos;M
              </p>

              <p className="hero-entrance hero-delay-1 mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-ink-soft">
                <span className="size-1.5 rounded-full bg-accent"></span>
                OPEN TO OPPORTUNITIES
              </p>

              <h1
                className="hero-title hero-entrance hero-delay-2 m-0 text-ink"
                id="hero-title"
              >
                <span className="hero-name-first">Anas</span>{" "}
                <span className="hero-name-last text-accent-light">Y.</span>
              </h1>

              <p className="hero-role hero-entrance hero-delay-2 mb-0 mt-5 text-ink">
                <span className="text-accent">Production</span> Support Engineer
              </p>

              <p className="hero-entrance hero-delay-2 mb-0 mt-2 text-xs font-semibold tracking-[0.08em] text-ink-muted sm:text-sm">
                Application & Production Support <span className="px-2 text-accent">/</span>{" "}
                ITIL · SQL · Windows Server · Monitoring <span className="px-2 text-accent">/</span>{" "}
                IT Support Engineer
              </p>

              <p className="hero-entrance hero-delay-2 mt-5 max-w-lg text-sm leading-7 text-ink-soft sm:text-base sm:leading-8">
                I keep business-critical applications running through troubleshooting,
                monitoring and automation, backed by a full-stack development background.
              </p>

              <div className="hero-entrance hero-delay-3 mt-7 flex flex-wrap gap-3">
                <a
                  className="primary-button inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-accent px-6 text-xs font-bold text-paper transition duration-200 hover:-translate-y-0.5 hover:bg-accent-bright"
                  href="#experience"
                >
                  View My Experience
                  <Icon name="arrow" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-5 rounded-full border border-white/15 bg-white/5 px-6 text-xs font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/10"
                  href="#contact"
                >
                  Let&apos;s Connect
                  <Icon name="right" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-5 rounded-full border border-white/15 bg-white/5 px-6 text-xs font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/10"
                  href="tel:+971506782219"
                >
                  Call Me
                  <Icon name="phone" className="size-4" />
                </a>
              </div>

              <div className="hero-entrance hero-delay-4 mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
                <a
                  className="transition-colors hover:text-accent"
                  href="https://github.com/Anasklbm"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <span className="h-4 w-px bg-ink/20" aria-hidden="true"></span>
                <a
                  className="transition-colors hover:text-accent"
                  href="https://linkedin.com/in/anas-y-65155821a/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <span className="h-4 w-px bg-ink/20" aria-hidden="true"></span>
                <a
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  href="/CV/ANAS_Y_Production_Support_Engineer.pdf"
                  download="ANAS_Y_Production_Support_Engineer.pdf"
                >
                  Download CV
                  <Icon name="download" className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="hero-visual hero-entrance hero-delay-3">
              <div className="hero-glow" aria-hidden="true"></div>
              <div className="hero-orbit hero-orbit--outer" aria-hidden="true"></div>
              <div className="hero-orbit hero-orbit--inner" aria-hidden="true"></div>
              <figure className="hero-illustration-frame">
                <img
                  className="hero-illustration-image"
                  src="/image/developer-seated-hero.png"
                  alt="3D-style developer seated with a laptop"
                  width="735"
                  height="749"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="hero-illustration-caption">
                  Production Support Engineer
                </figcaption>
              </figure>
              <div className="hero-tech-badge hero-tech-badge--dotnet" aria-hidden="true">ITIL</div>
              <div className="hero-tech-badge hero-tech-badge--csharp" aria-hidden="true">SQL</div>
              <div className="hero-tech-badge hero-tech-badge--react" aria-hidden="true">Datadog</div>
              <div className="hero-tech-badge hero-tech-badge--sql" aria-hidden="true">Windows Server</div>
            </div>
          </div>
        </section>

        <section
          className="bg-paper-deep py-16 sm:py-20 lg:py-24"
          aria-labelledby="dashboard-title"
        >
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-7xl grid-cols-1 items-center gap-9 sm:w-[calc(100%-3rem)] lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                In practice
              </p>
              <h2
                className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.06em] text-ink sm:text-6xl"
                id="dashboard-title"
              >
                Support, data
                <br />
                <em className="text-accent">and workflows.</em>
              </h2>
              <p className="mb-0 mt-5 max-w-sm text-sm leading-7 text-ink-soft">
                A snapshot of my application-support work, from monitoring
                to practical troubleshooting.
              </p>
            </div>

            <div className="code-editor-card">
              <div className="flex min-h-12 items-center gap-3 border-b border-ink/10 bg-paper px-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-accent"></span>
                  <span className="size-2 rounded-full bg-accent/70"></span>
                  <span className="size-2 rounded-full bg-accent/40"></span>
                </div>
                <span className="text-[11px] text-ink-soft">profile.js</span>
                <span className="ml-auto text-[10px] text-accent">JavaScript</span>
              </div>

              <div
                className="overflow-x-auto bg-elevated px-3 py-5 font-mono text-[10px] leading-7 text-ink sm:px-5 sm:text-xs"
                aria-label="Application support engineer profile"
              >
                <div className="min-w-[370px]">
                  <p className="m-0"><span className="text-accent-light">const</span> supportEngineer = {"{"}</p>
                  <p className="m-0 pl-4">name: <span className="text-accent">&quot;Anas Y&quot;</span>,</p>
                  <p className="m-0 pl-4">role: <span className="text-accent">&quot;Production Support Engineer&quot;</span>,</p>
                  <p className="m-0 pl-4">database: <span className="text-accent">&quot;SQL Server&quot;</span>,</p>
                  <p className="m-0 pl-4">focus: <span className="text-accent">&quot;ITIL &amp; Automation&quot;</span>,</p>
                  <p className="m-0">{"};"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-ink/10 bg-paper px-4 py-3">
                {["ITIL", "Datadog", "SQL", "Windows Server"].map((item) => (
                  <span
                    className="border border-ink/15 px-2 py-1 text-[9px] text-ink-soft"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 bg-charcoal px-4 py-2.5 text-[9px] text-paper-light">
                <span>Ready to troubleshoot &amp; improve</span>
                <span>IT OPERATIONS</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32"
          id="support"
          aria-labelledby="support-title"
        >
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 max-w-3xl sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                PRODUCTION SUPPORT
              </p>
              <h2
                className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl"
                id="support-title"
              >
                Application &amp; IT Operations Support
              </h2>
              <p className="mb-0 mt-5 max-w-2xl text-sm leading-7 text-ink-soft">
                Combining development knowledge with practical troubleshooting
                to investigate application issues, restore services, and
                keep enterprise applications reliable.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {supportAreas.map((area, index) => (
                <article
                  className="support-card"
                  key={area.number}
                  style={{ "--reveal-order": index }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="support-card-icon" aria-hidden="true">
                      <Icon name={area.icon} className="size-[18px]" />
                    </span>
                    <span className="support-card-number">{area.number}</span>
                  </div>
                  <h3 className="support-card-title">{area.title}</h3>
                  <p className="support-card-description">{area.description}</p>
                  <ul className="support-card-points">
                    {area.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="about">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                01 / ABOUT ME
              </p>
              <h2 className="m-0 max-w-4xl font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Keeping business applications reliable.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
              <div className="">
                <h3 className="mb-4 font-editorial text-2xl font-normal leading-snug text-ink sm:text-3xl">
                  A production support engineer with a developer background.
                </h3>
                <p className="mb-4 max-w-2xl text-sm leading-7 text-ink-soft">
                  I&apos;m a Production Support Engineer who worked at UST, supporting
                  applications across Product, Retail and Manufacturing with ITIL-based
                  incident, problem and change management.
                </p>
                <p className="mb-6 max-w-2xl text-sm leading-7 text-ink-soft">
                  I automate monitoring and routine tasks with PowerShell and Selenium,
                  and my Full stack background helps me investigate issues from the
                  interface through to the database.
                </p>
                <a
                  className="inline-flex items-center gap-3 text-xs font-semibold text-accent transition-all hover:gap-4 hover:text-accent-bright"
                  href="https://github.com/Anasklbm"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore my GitHub
                  <Icon name="arrow" className="size-4" />
                </a>
              </div>

              <dl className="m-0 border-t border-ink/15">
                {[
                  ["Education", "MCA, University of Kerala"],
                  ["Focus", "Production support & automation"],
                  ["Experience", "UST – enterprise application support"],
                  ["Based in", "Dubai, UAE"],
                ].map(([label, value]) => (
                  <div
                    className="grid grid-cols-[100px_1fr] gap-4 border-b border-ink/15 py-4 sm:grid-cols-[125px_1fr]"
                    key={label}
                  >
                    <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                      {label}
                    </dt>
                    <dd className="m-0 text-xs font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32" id="experience">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                02 / EXPERIENCE
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Supporting systems,
                <br />
                <em className="text-accent">solving problems.</em>
              </h2>
            </div>

            <div className="ml-auto max-w-4xl border-l border-ink/15">
              <article className="relative border-b border-ink/15 pb-10 pl-6 sm:pl-10">
                <span className="absolute -left-[5px] top-1 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  June 2024 – November 2026
                </p>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                      Production Support Engineer
                    </h3>
                    <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
                      UST · Trivandrum, India · Developer II, Software Engineer from August 2026
                    </p>
                  </div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    Enterprise applications
                  </span>
                </div>
                <p className="mb-3 max-w-3xl text-sm leading-7 text-ink-soft">
                  Supported 25+ web-based and Windows-based enterprise applications across Product, Retail and Manufacturing environments, working within ITIL processes and SLA expectations.
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {["ServiceNow", "JIRA", "ITIL", "Windows Server", "IIS", "SQL", "Datadog", "PowerShell"].map((item) => (
                    <span className="border border-ink/15 px-2.5 py-1 text-[9px] text-ink-soft" key={item}>{item}</span>
                  ))}
                </div>
              </article>

              <article className="relative border-b border-ink/15 py-10 pl-6 sm:pl-10">
                <span className="absolute -left-[5px] top-11 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  September 2023 – June 2024
                </p>
                <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                  Full Stack Developer Intern
                </h3>
                <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
                  Softzane Solutions · Ayoor, India
                </p>
                <p className="mb-4 max-w-3xl text-sm leading-7 text-ink-soft">
                  Gained practical experience building web application features using the Full stack and working with APIs, databases and development tools.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Node.js", "Express.js", "MongoDB", "MySQL", "JavaScript", "Postman", "Git"].map((item) => (
                    <span className="border border-ink/15 px-2.5 py-1 text-[9px] text-ink-soft" key={item}>{item}</span>
                  ))}
                </div>
              </article>

              <article className="relative pt-10 pl-6 sm:pl-10">
                <span className="absolute -left-[5px] top-11 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  Education
                </p>
                <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                  Master of Computer Applications
                </h3>
                <p className="mb-0 mt-1 text-xs font-semibold text-ink-soft">
                  University of Kerala · 2021 – 2023 · 73%
                </p>
                <p className="mb-0 mt-4 text-xs leading-6 text-ink-soft">
                  Certifications: Claude Certified Architect – Professional, Claude Certified Developer – Foundations,
                  AWS Technical Essentials, AWS Partner: Accreditation (Technical), Token Intelligence &amp; Context Engineering.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="skills">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  03 / MY TOOLKIT
                </p>
                <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                  Technologies I
                  <br />
                  <em className="text-accent">Work With</em>
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                Tools and technologies I use to support, monitor and
                automate enterprise applications.
              </p>
            </div>

            <div className="grid grid-cols-1 auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, index) => (
                <article
                  className="skill-category-card"
                  key={group.title}
                  style={{ "--reveal-order": index }}
                >
                  <div className="skill-category-heading">
                    <span className="skill-category-icon" aria-hidden="true">
                      <Icon name={group.icon} className="size-[18px]" />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="skill-badges">
                    {group.skills.map((skill) => (
                      <li className="skill-badge" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper py-12 sm:py-14 lg:py-16" id="projects">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  04 / SELECTED PROJECTS
                </p>
                <h2 className="m-0 font-editorial text-4xl font-normal leading-[0.98] tracking-[-0.06em] text-ink sm:text-5xl">
                  Things I&apos;ve{" "}
                  <em className="text-accent">built.</em>
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                A selection of projects that demonstrate my work in
                monitoring and full-stack development.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard
                  index={index}
                  key={project.title}
                  project={project}
                />
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
              <span className="text-xs text-ink-muted">
                More work and source code
              </span>
              <a
                className="inline-flex items-center gap-3 text-xs font-semibold text-accent transition-all hover:gap-4 hover:text-accent-bright"
                href="https://github.com/Anasklbm"
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub
                <Icon name="arrow" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="process-section bg-paper-deep py-16 sm:py-20 lg:py-24" aria-labelledby="process-title">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  HOW I WORK
                </p>
                <h2
                  className="m-0 max-w-2xl font-editorial text-4xl font-normal leading-[1.02] tracking-[-0.06em] text-ink sm:text-6xl"
                  id="process-title"
                >
                  How I approach an issue.
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                A straightforward process for taking an incident from first alert
                to documented resolution.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
              {processSteps.map((step, index) => (
                <article
                  className="process-step"
                  key={step.number}
                  style={{ "--reveal-order": index }}
                >
                  <p className="mb-5 font-editorial text-5xl text-accent">
                    {step.number}
                  </p>
                  <h3 className="mb-2 text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mb-0 max-w-sm text-sm leading-7 text-ink-soft">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="cv">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                CV downloads
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Download
                <br />
                <em className="text-accent">my CV.</em>
              </h2>
              <p className="mb-0 mt-5 max-w-md text-sm leading-7 text-ink-soft">
                My experience and skills, ready to download.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cvs.map((cv, index) => (
                <article
                  className="cv-card flex min-h-[300px] flex-col border-t-2 border-accent bg-surface p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-accent-bright sm:p-6"
                  key={cv.title}
                  style={{ "--reveal-order": index }}
                >
                  <p className="mb-5 text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                    {cv.number} <span className="text-ink-muted">/ {cv.label}</span>
                  </p>
                  <h3 className="mb-3 font-editorial text-2xl font-normal text-ink">
                    {cv.title}
                  </h3>
                  <p className="mb-5 text-xs leading-6 text-ink-soft">
                    {cv.description}
                  </p>
                  <ul className="mb-6 mt-auto flex flex-wrap gap-2 p-0">
                    {cv.skills.map((skill) => (
                      <li
                        className="list-none border border-ink/15 px-2 py-1 text-[9px] text-ink-soft"
                        key={skill}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="inline-flex min-h-11 items-center justify-between gap-4 rounded-full bg-accent px-4 text-xs font-bold text-paper transition-colors hover:bg-accent-bright"
                    href={cv.href}
                    download={cv.filename}
                  >
                    Download PDF
                    <Icon name="download" className="size-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-charcoal py-20 text-paper-light sm:py-24 lg:py-32" id="contact">
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-7xl grid-cols-1 gap-10 sm:w-[calc(100%-3rem)] lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-24">
            <div className="">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent-light">
                GET IN TOUCH
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-paper-light sm:text-7xl">
                Have an opportunity
                <br />
                <em className="text-accent-light">in mind?</em>
              </h2>
              <p className="mb-6 mt-5 max-w-lg text-sm leading-7 text-paper-light/70">
                I&apos;m open to discussing IT support opportunities and
                projects where I can contribute, learn, and build useful
                solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex min-h-12 items-center gap-5 rounded-full bg-accent px-5 text-xs font-bold text-paper transition-colors hover:bg-accent-bright"
                  href="mailto:anasriyasniyas@gmail.com"
                >
                  Contact Me
                  <Icon name="arrow" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 px-5 text-xs font-semibold text-paper-light transition-colors hover:border-accent/50 hover:bg-white/5"
                  href="tel:+971506782219"
                >
                  Call Me
                  <Icon name="phone" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 px-5 text-xs font-semibold text-paper-light transition-colors hover:border-accent/50 hover:bg-white/5"
                  href="https://linkedin.com/in/anas-y-65155821a/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                  <Icon name="arrow" className="size-4" />
                </a>
              </div>
            </div>

            <div className="border-t border-paper-light/25">
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="mailto:anasriyasniyas@gmail.com"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  01 / EMAIL
                </span>
                <span className="break-all">anasriyasniyas@gmail.com</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="https://linkedin.com/in/anas-y-65155821a/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  02 / LINKEDIN
                </span>
                <span>Connect on LinkedIn</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="https://github.com/Anasklbm"
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  03 / GITHUB
                </span>
                <span>Explore my GitHub</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="tel:+971506782219"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  04 / PHONE
                </span>
                <span>+971 50 678 2219</span>
                <Icon name="phone" className="size-4 text-accent-light" />
              </a>
              <div className="grid min-h-[68px] grid-cols-[72px_1fr] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light sm:grid-cols-[100px_1fr] sm:gap-3">
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  05 / LOCATION
                </span>
                <span className="inline-flex items-center gap-2">
                  <Icon name="location" className="size-4 text-accent-light" />
                  Dubai, UAE
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-paper-deep px-4 pb-6 text-ink-muted sm:px-6">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <a className="text-base font-bold text-ink" href="#home">
                Anas<span className="text-accent">.</span>
              </a>
              <p className="mb-0 mt-1 text-[10px]">Production Support Engineer · Dubai, UAE</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
              {navigation.slice(1).map(([label, href]) => (
                <a
                  className="text-xs transition-colors hover:text-accent"
                  href={href}
                  key={label}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs">
              <a className="transition-colors hover:text-accent" href="mailto:anasriyasniyas@gmail.com">Email</a>
              <a
                className="transition-colors hover:text-accent"
                href="https://linkedin.com/in/anas-y-65155821a/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="transition-colors hover:text-accent"
                href="https://github.com/Anasklbm"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p className="m-0 text-[10px]">
              © {new Date().getFullYear()} Anas Y. All rights reserved.
            </p>
            <a
              className="inline-flex items-center gap-2 text-[10px] transition-colors hover:text-accent"
              href="#home"
            >
              Back to top <Icon name="arrow" className="size-3.5 -rotate-45" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;