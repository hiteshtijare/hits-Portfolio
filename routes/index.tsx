import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Senior Backend Engineer — WooCommerce & E-commerce Integrations" },
      {
        name: "description",
        content:
          "Selected work by a senior backend engineer: ERP↔WooCommerce sync, multi-gateway payments, logistics automation and performance engineering.",
      },
      { property: "og:title", content: "Senior Backend Engineer — Portfolio" },
      {
        property: "og:description",
        content:
          "Selected work: ERP integrations, payment gateways, logistics automation, performance optimization.",
      },
    ],
  }),
  component: Portfolio,
});

const NAME = "Hitesh Tijare";
const EMAIL = "hiteshtijare@gmail.com";
const TAGLINE = "Senior Backend Engineer";
const SUBLINE = "WooCommerce & E-commerce Integrations";
const BIO =
  "I build the backend systems that keep e-commerce running — ERP integrations, payment gateways, logistics automation and the performance work that turns slow stores into fast ones. Six years shipping production WooCommerce/PHP at scale.";

const stats = [
  { value: "6+", label: "Years backend" },
  { value: "15+", label: "Integrations shipped" },
  { value: "70%", label: "Manual ops reduced" },
  { value: "3+", label: "Payment gateways" },
];

const skillGroups = [
  { title: "Languages", items: ["PHP", "SQL", "JavaScript", "Bash"] },
  { title: "E-commerce", items: ["WooCommerce", "WordPress", "Meta Box", "WP Cron"] },
  {
    title: "Integrations",
    items: ["REST APIs", "Webhooks", "Smartstore (Visma)", "Stripe", "Klarna", "Dintero", "Logistra", "Profark"],
  },
  { title: "Infra", items: ["MySQL", "Redis", "WP Engine", "Linux", "Git"] },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav />
      <main>
        <Hero />
        <StatsStrip />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-sm font-semibold tracking-tight">
          {NAME}
          <span className="text-primary">.</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
          <a href="#work" className="transition-colors hover:text-foreground">Work</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
        </nav>
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3 py-1.5 font-mono text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="hidden text-muted-foreground sm:inline">Available for hire</span>
          <span className="text-muted-foreground sm:hidden">Available</span>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.86 0.18 165 / 0.10), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="animate-float-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Backend · Integrations · Performance
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {TAGLINE}
            <br />
            <span className="text-muted-foreground">{SUBLINE}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I design and ship the integration layer behind production WooCommerce stores — ERP sync, payment gateways, logistics automation and the performance work that makes it all fast.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_-4px_var(--color-accent-glow)]"
            >
              Get in touch
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              View selected work
            </a>
          </div>
        </div>

        <IntegrationBeam />
      </div>
    </section>
  );
}

function IntegrationBeam() {
  const nodes = [
    { label: "WooCommerce", x: 50, y: 50, primary: true },
    { label: "Visma ERP", x: 12, y: 12 },
    { label: "Stripe", x: 88, y: 18 },
    { label: "Klarna", x: 90, y: 78 },
    { label: "Logistra", x: 12, y: 84 },
    { label: "Redis", x: 50, y: 6 },
  ];
  const center = nodes[0];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md animate-float-up [animation-delay:120ms]">
      <div
        className="absolute inset-0 rounded-3xl border border-border bg-surface/30 backdrop-blur-sm"
        style={{ boxShadow: "inset 0 0 80px oklch(0 0 0 / 0.4)" }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.slice(1).map((n, i) => (
          <line
            key={n.label}
            x1={center.x}
            y1={center.y}
            x2={n.x}
            y2={n.y}
            stroke="oklch(0.86 0.18 165)"
            strokeWidth="0.3"
            strokeDasharray="2 3"
            style={{
              animation: `beam-flow ${2.4 + i * 0.3}s ease-in-out ${i * 0.4}s infinite`,
            }}
            opacity="0.6"
          />
        ))}
        {nodes.slice(1).map((n) => (
          <line
            key={`bg-${n.label}`}
            x1={center.x}
            y1={center.y}
            x2={n.x}
            y2={n.y}
            stroke="oklch(1 0 0 / 0.06)"
            strokeWidth="0.2"
          />
        ))}
      </svg>
      {nodes.map((n) => (
        <div
          key={n.label}
          className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border px-2.5 py-1 font-mono text-[10px] sm:text-xs ${
            n.primary
              ? "border-primary/60 bg-primary/10 text-primary shadow-[0_0_24px_-4px_var(--color-accent-glow)]"
              : "border-border bg-surface text-muted-foreground"
          }`}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          {n.label}
        </div>
      ))}
    </div>
  );
}

function StatsStrip() {
  return (
    <section className="border-b border-border/60 bg-surface/30">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-6 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-8 sm:px-6">
            <div className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 border-b border-border/60 pb-4">
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-primary">{kicker}</div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="border-b border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="// selected work" title="Production systems, measurable outcomes" />
        <div className="space-y-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p }: { project: (typeof projects)[number] }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-6 transition-all hover:border-primary/40 hover:bg-surface/70 sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.86 0.18 165 / 0.08), transparent 70%)",
        }}
      />
      <div className="relative grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-start">
        <div className="font-mono text-xs text-muted-foreground">{p.index}</div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {p.name}
            </h3>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
              {p.role}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {p.problem}
          </p>

          <ul className="mt-5 space-y-2">
            {p.solution.map((s) => (
              <li key={s} className="flex gap-3 text-sm text-foreground/90">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-background/60 px-2 py-1 font-mono text-[11px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid w-full grid-cols-3 gap-3 lg:w-44 lg:grid-cols-1">
          {p.results.map((r) => (
            <div
              key={r.label}
              className="rounded-lg border border-border bg-background/40 p-3 text-center lg:text-left"
            >
              <div className="font-display text-2xl font-semibold text-primary">{r.metric}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {r.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="// about" title="Backend systems, integration craft" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{BIO}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.title} className="rounded-xl border border-border bg-surface/40 p-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-primary">
                  {g.title}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-md border border-border bg-background/50 px-2 py-1 font-mono text-[11px] text-foreground/80"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 sm:py-40">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.86 0.18 165 / 0.10), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="font-mono text-xs uppercase tracking-widest text-primary">// contact</div>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Let's build something
          <br />
          <span className="text-muted-foreground">that runs in production.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
          Open to senior backend, integrations and platform roles. Happy to talk about WooCommerce, payments, ERP work or performance engagements.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_-4px_var(--color-accent-glow)]"
          >
            {EMAIL}
            <span aria-hidden className="block">→</span>
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 font-mono text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {NAME}
        </span>
        <span>Built with care · TanStack Start</span>
      </div>
    </footer>
  );
}
