import { useState } from "react";
import { SectionLabel } from "./primitives";
import { cn } from "@/lib/utils";

const STEPS = [
  { k: "Audit team", t: "Set the audit scope", d: "Your certification body selects the applicable standard, client audit scope and reviewer persona. The auditee provides evidence; your team controls the review." },
  { k: "AI", t: "Support the audit", d: "AI maps client documents to clauses and drafts findings with evidence references for your auditors. It supports audit work, never replaces professional judgement." },
  { k: "Lead Auditor", t: "Review and sign off", d: "Your Lead Auditor checks draft findings against source evidence, challenges unsupported conclusions and signs off the audit conclusion." },
  { k: "Certification body", t: "Retain the decision", d: "Your certification body retains responsibility for independent technical review and certification decisions under its own procedures. Logistae never takes that decision." },
];

export function HumanReview() {
  const [active, setActive] = useState(2);
  return (
    <section id="human" tabIndex={-1} className="bg-[hsl(var(--secondary))] outline-none">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="04">Authority</SectionLabel>
            <h2 className="h-section mt-5">
              AI drafts. <span className="text-accent">People</span> decide.
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 self-end lede text-muted-foreground">
            Every conclusion passes through a named person. The certification decision stays with your body, under your own procedures.
          </p>
        </div>
        <ol className="mt-16 grid border-t border-foreground/80 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className={cn("min-w-0 lg:border-l first:border-l-0 border-border")}>
              <button onClick={() => setActive(i)} onFocus={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-pressed={active === i} data-testid={`button-step-${i}`}
                className={cn("group relative h-full w-full border-b lg:border-b-0 border-border px-0 lg:px-5 py-8 text-left transition-colors cursor-pointer", active === i ? "lg:bg-card" : "")}>
                <span className={cn("absolute left-0 right-0 top-[-1px] h-[3px] origin-left bg-accent transition-transform duration-500", active === i ? "scale-x-100" : "scale-x-0")} />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium">
                  <span className="font-mono text-muted-foreground">0{i + 1}</span>
                  <span className={cn("border px-2 py-0.5", s.k === "Lead Auditor" ? "border-accent bg-accent text-accent-foreground" : s.k === "AI" ? "border-foreground/30" : "border-foreground/80")}>{s.k}</span>
                </div>
                <p className="mt-8 font-display text-[24px] leading-tight">{s.t}</p>
                <p className={cn("mt-3 text-[15.5px] leading-relaxed text-muted-foreground transition-opacity duration-500", active === i ? "opacity-100" : "md:opacity-75")}>{s.d}</p>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
