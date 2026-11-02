import { cn } from "@/lib/utils";
import { site } from "@/config/site";

type Tone = "light" | "dark";

/** Símbolo BWork: una b hecha con una pantalla sobre su soporte; el punto es la cámara. */
export function Mark({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  const fg = tone === "dark" ? "#F5F3EE" : "#0E0E10";
  const dot = tone === "dark" ? "#8A7350" : "#C9B38A";
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
      <rect x="0" y="0" width="9" height="64" rx="2" fill={fg} />
      <rect x="4.5" y="26.5" width="39" height="33" rx="7" fill="none" stroke={fg} strokeWidth="9" />
      <circle cx="24" cy="26.5" r="2.4" fill={dot} />
    </svg>
  );
}

/** Logotipo: símbolo + nombre en minúsculas. `tone` es el fondo sobre el que va. */
export function Logo({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <span translate="no" className={cn("inline-flex items-end gap-[0.32em] leading-none", className)}>
      <Mark tone={tone} className="h-[0.92em] w-auto" />
      <span
        className={cn(
          "-mb-[0.14em] font-medium tracking-[-0.045em]",
          tone === "dark" ? "text-bone" : "text-ink",
        )}
      >
        {site.name.toLowerCase()}
      </span>
    </span>
  );
}
