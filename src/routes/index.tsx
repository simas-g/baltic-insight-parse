import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import { Toaster } from "@/components/ui/sonner";
import { FileText, Languages, BarChart3, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Baltic Earnings Intelligence — Investor-ready summaries in minutes" },
      {
        name: "description",
        content:
          "Upload any Baltic earnings report (PDF, CSV, HTML) and get a translated, chart-rich investor summary in English, Estonian, Latvian or Lithuanian.",
      },
      { property: "og:title", content: "Baltic Earnings Intelligence" },
      {
        property: "og:description",
        content:
          "Turn 200-page Baltic filings into a 4-page, investor-ready brief — automatically.",
      },
    ],
  }),
});

const features = [
  {
    icon: FileText,
    title: "Any format, any length",
    body: "PDF, CSV, HTML, XHTML — up to 200 pages. We parse, OCR and structure the data automatically.",
  },
  {
    icon: BarChart3,
    title: "Metrics that matter",
    body: "Revenue, EBITDA, net profit, segments and YoY trends — extracted, deduplicated and charted.",
  },
  {
    icon: Languages,
    title: "EN, ET, LV, LT",
    body: "Read the report in English or in your local Baltic language. Consistent terminology, every time.",
  },
  {
    icon: ShieldCheck,
    title: "Investor-ready output",
    body: "A polished PDF brief with executive summary, sentiment analysis and outlook — shareable by link.",
  },
];

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Toaster />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--gradient-hero)" }}
        aria-hidden
      />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div
            className="h-8 w-8 rounded-lg"
            style={{ backgroundImage: "var(--gradient-primary)" }}
            aria-hidden
          />
          <span className="font-semibold tracking-tight">Baltic Earnings Intelligence</span>
        </div>
        <a
          href="#access"
          className="text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          Request access
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-10 pb-24 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Nasdaq Tallinn · Riga · Vilnius
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Baltic earnings reports,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              decoded in minutes
            </span>
            .
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Drop in a 150-page filing in Estonian, Latvian or Lithuanian. Get a clean,
            chart-rich, investor-ready summary in your language — automatically.
          </p>
          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <div>
              <div className="text-2xl font-semibold text-foreground">~40</div>
              listed companies
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-semibold text-foreground">4</div>
              languages
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-semibold text-foreground">&lt; 5 min</div>
              per report
            </div>
          </div>
        </div>

        <div id="access" className="lg:pl-8">
          <LeadForm />
        </div>
      </section>

      <section className="border-t bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Built for analysts, IR teams and Baltic-focused funds
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            One consistent template across every company in your coverage universe.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border bg-background p-6 transition-colors hover:border-primary/40"
              >
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-primary)" }}
                >
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Baltic Earnings Intelligence</span>
          <span>Currently in private preview.</span>
        </div>
      </footer>
    </main>
  );
}
