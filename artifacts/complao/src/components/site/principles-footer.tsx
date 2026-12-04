import { ArrowUp, ArrowRight } from "lucide-react";
import { Wordmark, scrollToId } from "./primitives";

export function Closing() {
  return (
    <footer className="relative overflow-hidden bg-[hsl(var(--ink))] text-[hsl(var(--paper))]">
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10 pt-24 pb-10">
        <p className="eyebrow text-[hsl(var(--verdigris))]">For certification bodies and their auditors</p>
        <h2 className="font-display mt-5 max-w-[18ch] text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-[1.02]">
          Your auditors.<br /><span className="text-[hsl(var(--verdigris))]">Supported, not replaced.</span>
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={() => scrollToId("demo")} data-testid="button-footer-demo"
            className="group inline-flex h-12 items-center gap-3 bg-[hsl(var(--paper))] px-6 text-[15px] font-medium text-[hsl(var(--ink))] hover:bg-[hsl(var(--verdigris))] transition-colors cursor-pointer">
            Try the sample review again <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          <button onClick={() => scrollToId("top")} data-testid="button-back-top"
            className="inline-flex h-12 items-center gap-2 border border-[hsl(var(--paper)/0.25)] px-6 text-[15px] hover:border-[hsl(var(--paper))] transition-colors cursor-pointer">
            Back to top <ArrowUp size={16} />
          </button>
        </div>
        <div className="mt-24 flex flex-col gap-6 border-t border-[hsl(var(--paper)/0.12)] pt-8 md:flex-row md:items-center md:justify-between">
          <Wordmark light />
          <p className="max-w-[60ch] text-[14px] leading-relaxed text-[hsl(var(--paper)/0.7)]">
            AI for independent certification bodies and their auditors. The sample review uses fictional data. Logistae does not make certification decisions or issue certificates.
          </p>
        </div>
      </div>
    </footer>
  );
}
