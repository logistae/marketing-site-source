import { useState } from "react";
import { SectionLabel } from "./primitives";
import { cn } from "@/lib/utils";

const PILLARS = [
  { t: "Structure", d: "One audit record from intake to report, in place of Word templates, email threads and scattered folders." },
  { t: "Authority", d: "The Lead Auditor's judgement leads. AI prepares drafts and references; people decide what stands." },
  { t: "Traceability", d: "Evidence links to clause, clause to finding, finding to conclusion. Every step can be followed back." },
];

type Status = "available" | "soon";
const FLOW: { t: string; d: string; s: Status }[] = [
  { t: "Auditor onboarding", d: "Profiles, competences and standards each auditor covers.", s: "available" },
  { t: "Client intake", d: "Capture the client, sites and scope in one structured record.", s: "available" },
  { t: "Application & contract review", d: "Check the application against scope and capability before you commit.", s: "available" },
  { t: "Audit planning", d: "Build the audit plan from the agreed scope and standard.", s: "available" },
  { t: "Document review", d: "Map client documents to clauses and flag gaps for the auditor.", s: "available" },
  { t: "Audit execution", d: "Record evidence and draft findings against clauses on the day.", s: "available" },
  { t: "Reporting", d: "Assemble the report from traced findings, for Lead Auditor sign-off.", s: "available" },
  { t: "Duration & auditor allocation", d: "Calculate audit time and match qualified auditors.", s: "soon" },
  { t: "Technical review workflow", d: "Route completed audits to an independent reviewer.", s: "soon" },
  { t: "Decision & issuance workflow", d: "Support the record around your body's certification decision. The decision itself stays human.", s: "soon" },
];

function StatusTag({ s }: { s: Status }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[12px] font-medium",
      s === "available" ? "border-accent/40 bg-[hsl(var(--verdigris)/0.35)] text-[hsl(var(--ink))]" : "border-dashed border-foreground/35 text-muted-foreground")}>
      <span className={cn("h-1.5 w-1.5", s === "available" ? "bg-accent" : "border border-foreground/50")} aria-hidden="true" />
      {s === "available" ? "Available" : "Coming soon"}
    </span>
  );
}

export function Platform() {
  const [filter, setFilter] = useState<"all" | Status>("all");
  const list = FLOW.filter((f) => filter === "all" || f.s === filter);
  return (
    <section id="platform" tabIndex={-1} className="bg-[hsl(var(--secondary))] outline-none">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="02">Platform</SectionLabel>
            <h2 className="h-section mt-5">The whole audit, not just the document review.</h2>
          </div>
          <p className="lede self-end text-muted-foreground lg:col-span-5 lg:col-start-8">
            Logistae runs the audit operation end to end: intake, planning, conduct, evidence, findings and reporting, with human sign-off at the close.
          </p>
        </div>

        <div className="mt-12 grid border-t border-foreground/80 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p.t} className={cn("py-7 md:px-6", i > 0 && "border-t border-border md:border-l md:border-t-0", i === 0 && "md:pl-0")} data-testid={`card-pillar-${p.t.toLowerCase()}`}>
              <p className="font-mono text-[13px] text-accent">0{i + 1}</p>
              <h3 className="mt-3 text-[26px] font-semibold tracking-[-0.015em]">{p.t}</h3>
              <p className="mt-2 max-w-[42ch] text-[16px] leading-relaxed text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
            <h3 className="text-[20px] font-semibold">Workflow coverage</h3>
            <div role="radiogroup" aria-label="Filter workflow steps" className="grid w-full grid-cols-3 border border-border sm:flex sm:w-auto">
              {([["all", "All steps"], ["available", "Available now"], ["soon", "Coming soon"]] as const).map(([id, l], i) => (
                <button key={id} role="radio" aria-checked={filter === id} onClick={() => setFilter(id)} data-testid={`button-filter-${id}`}
                  className={cn("min-h-11 px-2 py-2 text-[13px] transition-colors cursor-pointer sm:px-3 sm:text-[14px]", i > 0 && "border-l border-border",
                    filter === id ? "bg-[hsl(var(--ink))] text-[hsl(var(--paper))]" : "text-muted-foreground hover:text-foreground")}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <ol className="grid md:grid-cols-2" aria-live="polite">
            {list.map((f) => {
              const n = FLOW.indexOf(f) + 1;
              return (
                <li key={f.t} data-testid={`row-workflow-${n}`}
                  className="grid grid-cols-[36px_1fr] gap-3 border-b border-border px-5 py-5 md:px-6 md:odd:border-r">
                  <span className="pt-0.5 font-mono text-[13px] text-muted-foreground">{String(n).padStart(2, "0")}</span>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className={cn("text-[17px] font-semibold", f.s === "soon" && "text-foreground/75")}>{f.t}</p>
                      <StatusTag s={f.s} />
                    </div>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{f.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="px-5 py-4 text-[14px] text-muted-foreground md:px-6">
            The certification decision remains with your body's people, in every version of Logistae.
          </p>
        </div>
      </div>
    </section>
  );
}

const ROAD = [
  { k: "Now", t: "Management system certification", d: "Certification bodies auditing against standards such as ISO 9001, ISO/IEC 27001 and ISO/IEC 42001." },
  { k: "Next", t: "Product certification", d: "Extending the audit record to product certification schemes." },
  { k: "Later", t: "Testing & inspection records", d: "Structured records for testing and inspection bodies." },
  { k: "Later", t: "Enterprise compliance", d: "Direct tools for organisations preparing for audit. Not offered today." },
];

export function Roadmap() {
  return (
    <section id="roadmap" tabIndex={-1} className="bg-background outline-none">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="05">Roadmap</SectionLabel>
            <h2 className="mt-5 text-[28px] font-semibold leading-[1.15] tracking-[-0.015em] md:text-[34px]">Starting where audits are run today.</h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {ROAD.map((r, i) => (
              <li key={r.t} data-testid={`row-roadmap-${i}`}
                className={cn("grid grid-cols-[72px_1fr] gap-4 border-t border-border py-5 last:border-b", i > 0 && "text-muted-foreground")}>
                <span className={cn("pt-0.5 text-[13px] font-semibold uppercase tracking-[0.06em]", i === 0 ? "text-accent" : "text-muted-foreground")}>{r.k}</span>
                <div>
                  <p className={cn(i === 0 ? "text-[19px] font-semibold text-foreground" : "text-[16px] font-medium text-foreground/80")}>{r.t}</p>
                  <p className="mt-1 text-[15px] leading-relaxed">{r.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
