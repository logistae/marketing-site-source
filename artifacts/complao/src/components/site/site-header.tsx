import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark, scrollToId } from "./primitives";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "approach", label: "Who it's for" },
  { id: "platform", label: "Platform" },
  { id: "demo", label: "Sample review" },
  { id: "human", label: "Sign-off" },
  { id: "roadmap", label: "Roadmap" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open ? "bg-[hsl(var(--ink)/0.94)] backdrop-blur-md border-b border-[hsl(var(--paper)/0.08)]" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10 text-[hsl(var(--paper))]">
        <button onClick={() => go("top")} className="cursor-pointer" data-testid="link-home" aria-label="Logistae, back to top">
          <Wordmark light />
        </button>
        <nav className="hidden lg:flex items-center gap-7" aria-label="Sections">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} data-testid={`link-nav-${n.id}`}
              className="group relative min-h-11 whitespace-nowrap text-[14px] font-medium text-[hsl(var(--paper)/0.85)] hover:text-[hsl(var(--paper))] transition-colors cursor-pointer">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[hsl(var(--verdigris))] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={() => go("demo")} data-testid="button-header-demo"
            className="hidden sm:inline-flex h-11 items-center border border-[hsl(var(--paper)/0.6)] px-5 text-[14px] font-medium text-[hsl(var(--paper))] hover:text-[hsl(var(--ink))] hover:bg-[hsl(var(--paper))] transition-colors cursor-pointer">
            Run sample review
          </button>
          <button className="lg:hidden flex h-11 w-11 items-center justify-center cursor-pointer" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle menu" data-testid="button-menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="lg:hidden max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[hsl(var(--paper)/0.08)] px-5 pb-5" aria-label="Sections mobile">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} data-testid={`link-mobile-${n.id}`}
              className="block w-full border-b border-[hsl(var(--paper)/0.08)] py-4 text-left font-display text-2xl text-[hsl(var(--paper))] cursor-pointer">
              {n.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
