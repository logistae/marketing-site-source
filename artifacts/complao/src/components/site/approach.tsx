import { useState } from "react";
import { PERSONAS, STANDARDS, type PersonaId, type StandardId } from "@/data/review-data";
import { SectionLabel } from "./primitives";
import { cn } from "@/lib/utils";

const DEPTH: Record<PersonaId, { label: string; v: number }[]> = {
  lead: [{ label: "Evidence scrutiny", v: 0.94 }, { label: "Record cross-checking", v: 0.78 }, { label: "Report structuring", v: 0.52 }],
  internal: [{ label: "Evidence scrutiny", v: 0.88 }, { label: "Record cross-checking", v: 0.94 }, { label: "Report structuring", v: 0.48 }],
  advisor: [{ label: "Evidence scrutiny", v: 0.78 }, { label: "Record cross-checking", v: 0.82 }, { label: "Report structuring", v: 0.94 }],
};

export function Approach({ standard, persona, onStandard, onPersona }: {
  standard: StandardId; persona: PersonaId; onStandard: (s: StandardId) => void; onPersona: (p: PersonaId) => void;
}) {
  const [hover, setHover] = useState<StandardId | null>(null);
  const active = STANDARDS.find((s) => s.id === (hover ?? standard))!;
  const per = PERSONAS.find((p) => p.id === persona)!;
  return (
    <section id="approach" tabIndex={-1} className="relative bg-background outline-none">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="01">Who it&apos;s for</SectionLabel>
            <h2 className="h-section mt-5">
              Built for the body that audits. <span className="text-accent">Not the auditee.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 self-end lede text-muted-foreground">
            Certification bodies are short of auditor capacity, and too much of it goes on admin: Word templates, email threads, records spread across folders. Logistae gives your team one place to run the audit, so auditors spend their time on judgement.
          </p>
        </div>

        <div className="mt-12 grid border border-border md:grid-cols-2">
          <div className="p-6">
            <p className="eyebrow text-accent">Customer</p>
            <h3 className="mt-3 font-display text-[26px]">Certification bodies</h3>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted-foreground">Independent bodies certifying management systems. Logistae supports your audit operation, not your clients&apos; preparation for it.</p>
          </div>
          <div className="border-t border-border p-6 md:border-l md:border-t-0">
            <p className="eyebrow text-accent">User</p>
            <h3 className="mt-3 font-display text-[26px]">Auditors &amp; audit teams</h3>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted-foreground">Your team sets the standard and review scope, verifies the evidence and signs off conclusions. AI supports the work; it does not take the decision.</p>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="font-display text-[28px] md:text-[32px]">Configure the sample review</h3>
          <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-muted-foreground">Pick a standard and a reviewer persona. The persona changes what the AI emphasises; the audit criteria stay the same.</p>
        </div>
        <div className="mt-8 grid border border-border bg-card lg:grid-cols-2">
          <div className="border-b lg:border-b-0 lg:border-r border-border">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-4 sm:px-6">
              <span className="eyebrow text-muted-foreground">Step one · Standard</span>
              <span className="text-[13px] text-muted-foreground">{active.clauses}</span>
            </div>
            <ul role="list">
              {STANDARDS.map((s, i) => {
                const on = s.id === standard;
                return (
                  <li key={s.id}>
                    <button onClick={() => onStandard(s.id)} onMouseEnter={() => setHover(s.id)} onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(s.id)} onBlur={() => setHover(null)} aria-pressed={on} data-testid={`button-approach-standard-${s.id}`}
                      className={cn("group relative grid w-full grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-2 border-b border-border px-4 py-6 text-left transition-colors cursor-pointer last:border-b-0 sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:gap-4 sm:px-6",
                        on ? "bg-[hsl(var(--ink))] text-[hsl(var(--paper))]" : "hover:bg-secondary")}>
                      <span className={cn("font-mono text-[12px]", on ? "text-[hsl(var(--verdigris))]" : "text-muted-foreground")}>0{i + 1}</span>
                      <span>
                        <span className="block font-display text-[22px] sm:text-[26px] md:text-[30px] leading-tight">{s.code}</span>
                        <span className={cn("mt-2 block text-[14px]", on ? "text-[hsl(var(--paper)/0.6)]" : "text-muted-foreground")}>{s.name} — {s.focus}</span>
                      </span>
                      <span className={cn("h-3 w-3 border transition-colors", on ? "border-[hsl(var(--verdigris))] bg-[hsl(var(--verdigris))]" : "border-foreground/30")} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-4 sm:px-6">
              <span className="eyebrow text-muted-foreground">Step two · Reviewer persona</span>
              <span className="text-[13px] text-muted-foreground">{per.output}</span>
            </div>
            <div role="radiogroup" aria-label="Reviewer persona" className="grid grid-cols-1 border-b border-border sm:grid-cols-3">
              {PERSONAS.map((p, i) => (
                <button key={p.id} role="radio" aria-checked={p.id === persona} onClick={() => onPersona(p.id)} data-testid={`button-approach-persona-${p.id}`}
                  className={cn("relative min-h-11 px-4 py-4 text-left text-[14px] transition-colors cursor-pointer", i > 0 && "border-t sm:border-t-0 sm:border-l border-border",
                    p.id === persona ? "bg-secondary font-medium" : "text-muted-foreground hover:text-foreground")}>
                  {p.name}
                  <span className={cn("absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent transition-transform duration-500", p.id === persona ? "scale-x-100" : "scale-x-0")} />
                </button>
              ))}
            </div>
            <div className="flex-1 px-6 py-8">
              <p className="font-display text-[24px] leading-[1.25] md:text-[26px]" key={per.id + "q"}>"{per.question}"</p>
              <p className="mt-2 text-[14px] text-muted-foreground">{per.stance}. Reviewing against {STANDARDS.find((s) => s.id === standard)!.code}.</p>
              <div className="mt-8 space-y-5">
                {DEPTH[persona].map((d) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-[14px] text-muted-foreground"><span>{d.label}</span><span>{Math.round(d.v * 100)}</span></div>
                    <div className="mt-2 h-[3px] bg-border">
                      <div className="h-full origin-left bg-[hsl(var(--ink))] transition-transform duration-700 ease-out" style={{ transform: `scaleX(${d.v})` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[13px] text-muted-foreground">Illustrative emphasis, not a score.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
