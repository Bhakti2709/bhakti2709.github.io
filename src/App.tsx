import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  AWARDS,
  CERTIFICATIONS,
  KPI_STRIP,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  RESEARCH_TIMELINE,
  SKILL_GROUPS,
} from "./data/portfolioData";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Geometry & Vision",
  "ML & Data",
  "Backend & Systems",
  "Hardware & PCB",
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen lab-grid-bg text-slate-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-lab-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/50 bg-cyan-400/10 text-cyan-300">
              {PROFILE.monogram}
            </span>
            <span>bhakti.kadam</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>
            <a href="#research" className="transition hover:text-cyan-300">
              Research
            </a>
            <a href="#honors" className="transition hover:text-cyan-300">
              Honors
            </a>
            <a href="#skills" className="transition hover:text-cyan-300">
              Stack
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <Download className="h-3.5 w-3.5" />
              CV (PDF)
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pb-24">
        {/* Hero */}
        <section className="grid items-center gap-12 pb-16 pt-14 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
              <Terminal className="h-3.5 w-3.5" />
              B.Tech CSE &apos;28 &middot; CGPA {PROFILE.cgpa} &middot; Open to Research &amp; SWE Internships
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Verifiable software,{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-indigo-300 bg-clip-text text-transparent">
                2D geometry optimization
              </span>{" "}
              &amp; sensor ML.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong>, a third-year Computer Science
              &amp; Engineering student at {PROFILE.university}. I build OpenCV + Shapely computational geometry solvers,
              reproducible FastAPI/SQLite systems, and explainable ML models — alongside experimental work in{" "}
              <span className="text-cyan-200">radio instrumentation (NCRA-TIFR GMRT)</span>,{" "}
              <span className="text-emerald-200">graphene Raman spectroscopy (KAUST collaboration)</span>, and{" "}
              <span className="text-indigo-200">semiconductor cleanroom fabrication (BITS Pilani)</span>.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
              >
                Explore Engineering Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <FileText className="h-4 w-4" />
                2-Page CV (PDF)
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-indigo-400/60 hover:text-indigo-200"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Stage Proof & Spec Card */}
          <div className="lg:col-span-5">
            <div className="glass-card overflow-hidden rounded-2xl p-4">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                <img
                  src="./images/aquasentinel_finale_stage.jpg"
                  alt="Bhakti Kadam presenting AquaSentinel on the AAKRUTI 2026 India Finale stage"
                  className="h-56 w-full object-cover object-center"
                />
                <div className="border-t border-slate-800/80 bg-slate-950/95 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    Dassault Syst&egrave;mes India Geo Finale &middot; Pune
                  </p>
                  <p className="mt-0.5 text-xs text-slate-200">
                    Presenting AquaSentinel (Electronics &amp; 3DEXPERIENCE Lead) &mdash; Top 10 of 2,443 teams
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Academic Standing</span>
                  <span className="mt-1 block text-base font-bold text-white">{PROFILE.cgpa} CGPA</span>
                  <span className="text-[11px] text-emerald-300">Sem I&ndash;IV Verified</span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Core Focus</span>
                  <span className="mt-1 block text-base font-bold text-white">CV + ML + R&amp;D</span>
                  <span className="text-[11px] text-cyan-300">FastAPI &middot; Shapely &middot; CI</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KPI Strip */}
        <section className="mb-20 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {KPI_STRIP.map((kpi) => (
            <div key={kpi.label} className="glass-card rounded-xl p-4 transition hover:border-cyan-400/40">
              <div className="font-display text-xl font-bold text-cyan-300">{kpi.value}</div>
              <div className="mt-1 text-xs font-semibold text-white">{kpi.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{kpi.sub}</div>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 pb-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">// Shipped &amp; Verified Systems</p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-white">Engineering Case Studies</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-cyan-400 text-slate-950 shadow shadow-cyan-500/20"
                        : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:border-cyan-400/45"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative h-48 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 text-left"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-slate-700/90 bg-slate-950/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 backdrop-blur">
                    {project.badge}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {project.category}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-white">{project.title}</h3>
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-emerald-300">{project.tagline}</p>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-300">{project.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="font-semibold text-cyan-300 transition hover:text-cyan-200"
                    >
                      Inspect Architecture &rarr;
                    </button>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 transition hover:text-white"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-300 transition hover:text-emerald-200"
                          aria-label={`${project.title} live deployment`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Research & Laboratory Experience */}
        <section id="research" className="scroll-mt-20 pb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-300">// Scientific &amp; Instrumentation R&amp;D</p>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-white">Research &amp; Cleanroom Experience</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {RESEARCH_TIMELINE.map((item) => (
              <div key={item.role} className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <FlaskConical className="h-3 w-3" />
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-cyan-200">{item.org}</p>
                {item.advisor && <p className="text-xs text-slate-400">{item.advisor}</p>}

                <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Honors, Education & Certifications */}
        <section id="honors" className="scroll-mt-20 pb-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">// Competition Recognition</p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-white">National Honors &amp; Cohorts</h2>

              <div className="mt-6 space-y-3.5">
                {AWARDS.map((award) => (
                  <div
                    key={award.title}
                    className={`glass-card rounded-xl p-5 ${
                      award.featured ? "border-cyan-400/40" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <Award className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                        <div>
                          <h3 className="font-display text-base font-bold text-white">{award.title}</h3>
                          <p className="mt-0.5 text-xs font-medium text-cyan-200">{award.org}</p>
                          <p className="mt-1 text-xs text-slate-300">{award.detail}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-400">{award.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">// Academic Transcript &amp; Credentials</p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-white">Education &amp; Certs</h2>

              <div className="glass-card mt-6 rounded-xl p-5">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider">Sanjivani University</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-white">{PROFILE.degree}</h3>
                <p className="mt-1 text-sm font-semibold text-emerald-300">
                  Verified Sem I&ndash;IV CGPA: {PROFILE.cgpa}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Class X (SSC): <strong className="text-slate-200">90.20%</strong> &middot; Class XII (HSC Science):{" "}
                  <strong className="text-slate-200">63.40%</strong>
                </p>
              </div>

              <div className="glass-card mt-4 rounded-xl p-5">
                <div className="mb-3 flex items-center gap-2 text-indigo-300">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider">Verified Certifications</span>
                </div>
                <ul className="space-y-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.name} className="border-b border-slate-800/70 pb-2 last:border-0 last:pb-0">
                      <p className="text-xs font-semibold text-slate-100">{cert.name}</p>
                      <p className="font-mono text-[11px] text-slate-400">{cert.issuer}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section id="skills" className="scroll-mt-20 pb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">// Engineering Toolbelt</p>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-white">Technical Matrix</h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-2 text-cyan-300">
                  {group.title.includes("CAD") ? (
                    <Cpu className="h-4 w-4" />
                  ) : group.title.includes("Backend") ? (
                    <Layers className="h-4 w-4" />
                  ) : (
                    <Code2 className="h-4 w-4" />
                  )}
                  <h3 className="font-display text-sm font-bold text-white">{group.title}</h3>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer / Contact */}
        <footer className="glass-card rounded-2xl p-7">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">Available for 2026–27 Research &amp; SWE Internships</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">{PROFILE.name}</h2>
              <p className="mt-1 text-sm text-slate-300">{PROFILE.location} &middot; {PROFILE.university}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-indigo-400/60"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute right-4 top-4 rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              {activeProject.category} &middot; {activeProject.metric}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">{activeProject.title}</h3>
            <p className="mt-1 text-sm font-medium text-emerald-300">{activeProject.tagline}</p>

            <img
              src={activeProject.image}
              alt={activeProject.imageAlt}
              className="mt-4 max-h-64 w-full rounded-xl border border-slate-800 bg-slate-950 object-contain"
            />

            <p className="mt-4 text-sm leading-relaxed text-slate-200">{activeProject.summary}</p>

            <h4 className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan-300">Architecture &amp; Engineering Notes</h4>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
              {activeProject.architecture.map((point) => (
                <li key={point} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-4">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:border-cyan-400/60"
              >
                <Github className="h-4 w-4" />
                View Source
              </a>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live App
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
