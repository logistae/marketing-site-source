import { useEffect, useRef, useState } from "react";
import { Check, FileText, Play, RotateCcw, UserCheck } from "lucide-react";
import {
  PERSONAS, SAMPLE_DOCS, STAGES, STANDARDS, SUMMARY, getFindings,
  type PersonaId, type Severity, type StandardId,
} from "@/data/review-data";
import { IllustrativeTag, SectionLabel } from "./primitives";
import { cn } from "@/lib/utils";

type Phase = "idle" | "running" | "done";

const SEV: Record<Severity, string> = {
  Major: "border-[hsl(8_70%_58%)] text-[hsl(8_70%_68%)]",
  Minor: "border-[hsl(var(--signal))] text-[hsl(var(--signal))]",
  Observation: "border-[hsl(var(--paper)/0.4)] text-[hsl(var(--paper)/0.75)]",
  Opportunity: "border-[hsl(var(--verdigris))] text-[hsl(var(--verdigris))]",
};

export function ReviewSimulator({ standard, persona, onStandard, onPersona }: {
  standard: StandardId; persona: PersonaId; onStandard: (s: StandardId) => void; onPersona: (p: PersonaId) => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState(0);
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);
  const resultsRef = useRef<HTMLDivElement>(null);

  const clear = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => clear, []);
  useEffect(() => { clear(); setPhase("idle"); setStage(0); setShown(0); }, [standard, persona]);

  const findings = getFindings(standard, persona);
  const std = STANDARDS.find((s) => s.id === standard)!;
  const per = PERSONAS.find((p) => p.id === persona)!;

  const run = () => {
    clear();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 120 : 850;
    setPhase("running"); setStage(0); setShown(0);
    STAGES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setStage(i + 1), step * (i + 1)));
    });
    const end = step * (STAGES.length + 1);
    timers.current.push(window.setTimeout(() => { setPhase("done"); resultsRef.current?.focus({ preventScroll: true }); }, end));
    findings.forEach((_, i) => timers.current.push(window.setTimeout(() => setShown(i + 1), end + (reduce ? 0 : 220 * (i + 1)))));
  };

  const progress = phase === "idle" ? 0 : stage / STAGES.length;

  return (
    <section id="demo" tabIndex={-1} className="relative bg-[hsl(var(--ink))] text-[hsl(var(--paper))] outline-none">
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="03" dark>Sample review</SectionLabel>
            <h2 className="h-section mt-5 max-w-[20ch]">
              One evidence set, traced to every finding.
            </h2>
          </div>
          <IllustrativeTag dark />
        </div>
        <p className="mt-6 lede text-[hsl(var(--paper)/0.8)]">
          Watch the document review and audit execution steps on a fictional client. This is a scripted demo running in your browser, not live AI: nothing is uploaded, and every finding is an illustrative draft.
        </p>

        <div className="mt-14 grid border border-[hsl(var(--paper)/0.14)] lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[hsl(var(--paper)/0.14)] bg-[hsl(var(--ink-2)/0.7)]">
            <div className="border-b border-[hsl(var(--paper)/0.1)] px-5 py-4 eyebrow text-[hsl(var(--paper)/0.68)]">Configuration</div>
            <div className="p-5 space-y-6">
              <div role="radiogroup" aria-label="Standard">
                <p className="eyebrow text-[hsl(var(--paper)/0.68)] mb-2">Standard</p>
                {STANDARDS.map((s) => (
                  <button key={s.id} role="radio" aria-checked={s.id === standard} onClick={() => onStandard(s.id)} disabled={phase === "running"} data-testid={`button-demo-standard-${s.id}`}
                    className={cn("mb-1.5 flex min-h-11 w-full flex-wrap items-center gap-x-2 gap-y-1 border px-3 py-2.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
                      s.id === standard ? "border-[hsl(var(--verdigris))] bg-[hsl(var(--verdigris)/0.1)]" : "border-[hsl(var(--paper)/0.12)] hover:border-[hsl(var(--paper)/0.35)]")}>
                    <span className={cn("h-2 w-2", s.id === standard ? "bg-[hsl(var(--verdigris))]" : "bg-[hsl(var(--paper)/0.2)]")} />
                    <span className="whitespace-nowrap text-[14px] font-medium">{s.code}</span>
                    <span className="w-full pl-4 text-[13px] text-[hsl(var(--paper)/0.65)] sm:ml-auto sm:w-auto sm:pl-0 lg:ml-0 lg:w-full lg:pl-4 xl:ml-auto xl:w-auto xl:pl-0">{s.name}</span>
                  </button>
                ))}
              </div>
              <div role="radiogroup" aria-label="Reviewer persona">
                <p className="eyebrow text-[hsl(var(--paper)/0.68)] mb-2">Reviewer persona</p>
                {PERSONAS.map((p) => (
                  <button key={p.id} role="radio" aria-checked={p.id === persona} onClick={() => onPersona(p.id)} disabled={phase === "running"} data-testid={`button-demo-persona-${p.id}`}
                    className={cn("mb-1.5 w-full border px-3 py-2.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
                      p.id === persona ? "border-[hsl(var(--verdigris))] bg-[hsl(var(--verdigris)/0.1)]" : "border-[hsl(var(--paper)/0.12)] hover:border-[hsl(var(--paper)/0.35)]")}>
                    <span className="block text-[15px] font-medium">{p.name}</span>
                    <span className="block text-[13px] text-[hsl(var(--paper)/0.65)]">{p.output}</span>
                  </button>
                ))}
              </div>
              <div>
                <p className="eyebrow text-[hsl(var(--paper)/0.68)] mb-2">Fictional auditee evidence</p>
                <ul className="space-y-1">
                  {SAMPLE_DOCS[standard].map((d) => (
                    <li key={d} className="flex min-w-0 items-start gap-2 break-words font-mono text-[12.5px] text-[hsl(var(--paper)/0.75)]">
                      <FileText size={12} className="mt-1 shrink-0 text-[hsl(var(--paper)/0.35)]" /><span className="min-w-0">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={run} disabled={phase === "running"} data-testid="button-run-review"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 bg-[hsl(var(--verdigris))] text-[15px] font-medium text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] disabled:opacity-60 cursor-pointer disabled:cursor-wait">
                {phase === "done" ? <RotateCcw size={16} /> : <Play size={16} />}
                {phase === "idle" ? "Run sample review" : phase === "running" ? "Reviewing…" : "Replay review"}
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="lg:col-span-8 flex min-w-0 flex-col min-h-[560px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[hsl(var(--paper)/0.1)] px-5 py-4">
              <span className="text-[14px] font-medium text-[hsl(var(--paper)/0.85)]" data-testid="text-run-lens">{std.code} · {per.name}</span>
              <span className="flex items-center gap-2 text-[13px] text-[hsl(var(--paper)/0.72)]">
                <span className={cn("h-1.5 w-1.5", phase === "running" ? "bg-[hsl(var(--signal))] pulse-dot" : phase === "done" ? "bg-[hsl(var(--verdigris))]" : "bg-[hsl(var(--paper)/0.3)]")} />
                {phase === "idle" ? "Ready" : phase === "running" ? "In progress" : "Draft · awaiting Lead Auditor"}
              </span>
            </div>
            <div className="h-[2px] bg-[hsl(var(--paper)/0.08)]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Review progress">
              <div className="h-full origin-left bg-[hsl(var(--verdigris))] transition-transform duration-700 ease-out" style={{ transform: `scaleX(${progress})` }} />
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-5 border-b border-[hsl(var(--paper)/0.1)]" aria-live="polite">
              {STAGES.map((s, i) => {
                const done = phase !== "idle" && stage > i;
                const current = phase === "running" && stage === i;
                return (
                  <li key={s.label} className={cn("relative px-4 py-4 sm:border-l first:border-l-0 border-[hsl(var(--paper)/0.08)] transition-opacity duration-500", phase === "idle" || done || current ? "opacity-100" : "opacity-40")}>
                    <div className="flex items-center gap-2 font-mono text-[11.5px] text-[hsl(var(--paper)/0.6)]">
                      <span className={cn("flex h-4 w-4 items-center justify-center border", done ? "border-[hsl(var(--verdigris))] bg-[hsl(var(--verdigris))] text-[hsl(var(--ink))]" : current ? "border-[hsl(var(--signal))]" : "border-[hsl(var(--paper)/0.25)]")}>
                        {done ? <Check size={10} strokeWidth={3} /> : current ? <span className="h-1.5 w-1.5 bg-[hsl(var(--signal))] pulse-dot" /> : null}
                      </span>
                      0{i + 1}
                    </div>
                    <p className="mt-2 text-[14px] font-medium leading-snug">{s.label}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-[hsl(var(--paper)/0.62)]">{s.detail}</p>
                  </li>
                );
              })}
            </ol>

            <div ref={resultsRef} tabIndex={-1} className="flex-1 p-5 outline-none" data-testid="panel-results">
              {phase === "idle" && (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                  <div className="relative h-24 w-20 overflow-hidden border border-[hsl(var(--paper)/0.2)]">
                    {[0, 1, 2, 3, 4].map((l) => <div key={l} className="mx-3 mt-3 h-px bg-[hsl(var(--paper)/0.25)]" style={{ width: `${60 - l * 7}%` }} />)}
                    <div className="scanline absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_bottom,transparent,hsl(var(--verdigris)/0.25),transparent)]" />
                  </div>
                  <p className="mt-6 font-display text-[22px]">Ready to review {std.code}</p>
                  <p className="mt-2 max-w-[40ch] text-[15px] text-[hsl(var(--paper)/0.72)]">As a {per.name.toLowerCase()}: {per.question.toLowerCase()}</p>
                </div>
              )}
              {phase === "running" && (
                <div className="space-y-3" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="border border-[hsl(var(--paper)/0.08)] p-4">
                      <div className="h-2.5 w-24 bg-[hsl(var(--paper)/0.1)] pulse-dot" />
                      <div className="mt-3 h-3.5 w-3/4 bg-[hsl(var(--paper)/0.08)] pulse-dot" />
                      <div className="mt-2 h-2.5 w-1/2 bg-[hsl(var(--paper)/0.06)] pulse-dot" />
                    </div>
                  ))}
                </div>
              )}
              {phase === "done" && (
                <div>
                  <p className="border-l-2 border-[hsl(var(--verdigris))] pl-4 font-display text-[20px] leading-snug" data-testid="text-summary">{SUMMARY[persona]}</p>
                  <ul className="mt-6 space-y-2.5">
                    {findings.map((f, i) => (
                      <li key={f.ref} data-testid={`card-finding-${f.ref}`}
                        className={cn("border border-[hsl(var(--paper)/0.12)] bg-[hsl(var(--paper)/0.025)] p-4 transition-all duration-500", i < shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")}>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                          <span className="text-[hsl(var(--paper)/0.6)]">{f.ref}</span>
                          <span className="border border-[hsl(var(--paper)/0.18)] px-1.5 py-0.5 text-[hsl(var(--paper)/0.75)]">Clause {f.clause}</span>
                          <span className={cn("border px-1.5 py-0.5", SEV[f.severity])}>{f.severity}</span>
                        </div>
                        <p className="mt-2.5 text-[16px] font-semibold leading-snug">{f.title}</p>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-[hsl(var(--paper)/0.75)]">{f.note}</p>
                        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-[hsl(var(--verdigris))]">
                          {f.evidence.map((e) => <span key={e}>↳ {e}</span>)}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-start gap-3 border border-dashed border-[hsl(var(--signal)/0.45)] p-4 text-[14px] leading-relaxed text-[hsl(var(--paper)/0.82)]">
                    <UserCheck size={16} className="mt-0.5 shrink-0 text-[hsl(var(--signal))]" />
                    <p>Draft only. Your Lead Auditor verifies each finding against the evidence and signs off the conclusion. Sample content, not an audit opinion.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
