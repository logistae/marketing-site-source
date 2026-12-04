import { cn } from "@/lib/utils";

export function Wordmark({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline select-none", light ? "text-[hsl(var(--paper))]" : "", className)} aria-label="Logistae">
      <span aria-hidden="true" className="text-[17px] font-semibold leading-none tracking-[0.22em]" style={{ fontFamily: "var(--app-font-display)" }}>
        LOGISTAE
      </span>
    </span>
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
}

export function SectionLabel({ index, children, dark }: { index: string; children: string; dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3 eyebrow", dark ? "text-[hsl(var(--paper)/0.6)]" : "text-muted-foreground")}>
      <span className={dark ? "text-[hsl(var(--verdigris))]" : "text-accent"}>{index}</span>
      <span className={cn("h-px w-10", dark ? "bg-[hsl(var(--paper)/0.25)]" : "bg-border")} />
      <span>{children}</span>
    </div>
  );
}

export function IllustrativeTag({ dark }: { dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-1 eyebrow !text-[10px]",
        dark ? "border-[hsl(var(--signal)/0.5)] text-[hsl(var(--signal))]" : "border-[hsl(36_70%_45%/0.5)] text-[hsl(30_70%_32%)]",
      )}
      data-testid="tag-illustrative"
    >
      <span className="h-1.5 w-1.5 bg-current" />
      Illustrative demo
    </span>
  );
}
