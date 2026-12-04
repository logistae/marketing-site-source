import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { STANDARDS, type PersonaId, type StandardId } from "@/data/review-data";
import { scrollToId } from "./primitives";
import { cn } from "@/lib/utils";

interface Props {
  standard: StandardId;
  persona: PersonaId;
  onStandard: (s: StandardId) => void;
  onPersona: (p: PersonaId) => void;
}

const BASE = import.meta.env.BASE_URL;
const SECTORS = [
  { id: "propulsion", label: "Propulsion", src: "images/rocket-engine.jpg", pos: "28% 50%", caption: "RS-25 engine hot-fire test, Stennis Space Center, October 2023. Image: NASA." },
  { id: "maritime", label: "Maritime energy", src: "images/oil-tanker.jpg", pos: "50% 45%", caption: "Product tanker at anchor, aerial view. Image: Pexels." },
  { id: "orbital", label: "Orbital systems", src: "images/satellite.jpg", pos: "55% 50%", caption: "Hubble Space Telescope in orbit. Image: NASA." },
  { id: "medical", label: "Medical devices", src: "images/medical-device.jpg", pos: "50% 50%", caption: "Diagnostic imaging suite. Image: Pexels." },
];
const INTERVAL = 7000;

export function Hero({ standard, onStandard }: Props) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % SECTORS.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, idx]);
  const cur = SECTORS[idx];

  return (
    <section id="top" tabIndex={-1} aria-label="Introduction" className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-[hsl(var(--ink))] text-[hsl(var(--paper))] outline-none">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {SECTORS.map((s, i) => (
          <div key={s.id} className={cn("absolute inset-0 transition-opacity duration-[1600ms] ease-out", i === idx ? "opacity-100" : "opacity-0")}>
            <img src={`${BASE}${s.src}`} alt="" loading={i === 0 ? "eager" : "lazy"}
              className={cn("h-full w-full object-cover", i === idx && "kenburns")} style={{ objectPosition: s.pos }} />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(var(--ink)/0.55)_0%,hsl(var(--ink)/0.15)_30%,hsl(var(--ink)/0.35)_60%,hsl(var(--ink)/0.92)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--ink)/0.6)_0%,transparent_65%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-32 md:px-10 md:pb-12">
        <p className="eyebrow text-[hsl(var(--verdigris))] rise">For independent certification bodies</p>
        <h1 className="font-display mt-5 max-w-[15ch] text-[clamp(2.6rem,1.4rem+5.2vw,6rem)] leading-[1.0] tracking-[-0.03em] rise" style={{ animationDelay: "80ms" }}>
          AI for certification bodies and their auditors.
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between rise" style={{ animationDelay: "180ms" }}>
          <p className="max-w-[54ch] text-[17px] leading-[1.6] text-[hsl(var(--paper)/0.9)] md:text-[19px]">
            One structured record for every management system audit, from client intake to signed report. AI prepares the groundwork; your Lead Auditor makes the call.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button onClick={() => scrollToId("demo")} data-testid="button-hero-demo"
              className="group inline-flex h-12 items-center gap-3 bg-[hsl(var(--paper))] px-6 text-[15px] font-semibold text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--verdigris))] cursor-pointer">
              Run the sample review <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollToId("platform")} data-testid="button-hero-approach"
              className="inline-flex h-12 items-center border border-[hsl(var(--paper)/0.5)] px-6 text-[15px] font-medium transition-colors hover:bg-[hsl(var(--paper)/0.1)] cursor-pointer">
              See the platform
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[hsl(var(--paper)/0.2)] pt-5 rise" style={{ animationDelay: "260ms" }}>
          <span className="eyebrow text-[hsl(var(--paper)/0.75)]">Sample standard</span>
          {STANDARDS.map((x) => (
            <button key={x.id} onClick={() => onStandard(x.id)} aria-pressed={x.id === standard} data-testid={`button-hero-standard-${x.id}`}
              className={cn("min-h-11 border-b pb-1 text-[14px] font-medium transition-colors cursor-pointer",
                x.id === standard ? "border-[hsl(var(--verdigris))] text-[hsl(var(--paper))]" : "border-transparent text-[hsl(var(--paper)/0.72)] hover:text-[hsl(var(--paper))]")}>
              {x.code}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px bg-[hsl(var(--paper)/0.15)] md:grid-cols-4 rise" style={{ animationDelay: "340ms" }} role="group" aria-label="Industrial contexts">
          {SECTORS.map((s, i) => (
            <button key={s.id} onClick={() => setIdx(i)} aria-pressed={i === idx} data-testid={`button-hero-sector-${s.id}`}
              className={cn("group relative flex min-w-0 flex-col items-start gap-2 bg-[hsl(var(--ink)/0.75)] p-2.5 text-left backdrop-blur-sm transition-colors cursor-pointer sm:flex-row sm:items-center sm:gap-3",
                i === idx ? "bg-[hsl(var(--ink)/0.9)]" : "hover:bg-[hsl(var(--ink)/0.88)]")}>
              <span className="relative h-12 w-16 shrink-0 overflow-hidden sm:h-14 sm:w-20">
                <img src={`${BASE}${s.src}`} alt="" className={cn("h-full w-full object-cover transition-opacity", i === idx ? "opacity-100" : "opacity-60 group-hover:opacity-90")} style={{ objectPosition: s.pos }} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] text-[hsl(var(--paper)/0.6)]">0{i + 1}</span>
                <span className={cn("block text-[14px] font-medium", i === idx ? "text-[hsl(var(--paper))]" : "text-[hsl(var(--paper)/0.75)]")}>{s.label}</span>
              </span>
              <span className="absolute inset-x-0 top-0 h-[2px] overflow-hidden" aria-hidden="true">
                {i === idx && (
                  <span key={`${idx}-${playing}`} className="block h-full origin-left bg-[hsl(var(--verdigris))]"
                    style={playing ? { animation: `progress ${INTERVAL}ms linear both` } : undefined} />
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <p className="text-[13px] leading-snug text-[hsl(var(--paper)/0.72)]" aria-live="polite" data-testid="text-hero-caption">
            {cur.caption} Industry context, not a client.
          </p>
          <button onClick={() => setPlaying((p) => !p)} data-testid="button-hero-autoplay"
            aria-label={playing ? "Pause image rotation" : "Resume image rotation"}
            className="inline-flex h-11 shrink-0 items-center gap-2 border border-[hsl(var(--paper)/0.35)] px-3 text-[13px] text-[hsl(var(--paper)/0.9)] hover:bg-[hsl(var(--paper)/0.1)] cursor-pointer">
            {playing ? <Pause size={12} /> : <Play size={12} />} {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </section>
  );
}
