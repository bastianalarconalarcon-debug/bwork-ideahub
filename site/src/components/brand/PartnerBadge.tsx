/* eslint-disable @next/next/no-img-element -- logo pequeño, export estático */
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

/** Sello de respaldo: "Partner autorizado" + logo Huawei. Siempre a la derecha y más chico que BWork. */
export function PartnerBadge({ tone = "dark", className }: { tone?: "light" | "dark"; className?: string }) {
  const label = site.partnerBadge.replace(/\s*Huawei\s*$/i, "");
  if (!site.showHuaweiLogo) {
    return (
      <span className={cn("text-xs", tone === "dark" ? "text-mist" : "text-stone", className)}>
        {site.partnerBadge}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "text-[0.6875rem] font-medium uppercase tracking-[0.12em]",
          tone === "dark" ? "text-mist" : "text-stone",
        )}
      >
        {label}
      </span>
      <img
        src={tone === "dark" ? "/assets/brand/huawei-white.png" : "/assets/brand/huawei-color.png"}
        alt="Huawei"
        width={480}
        height={105}
        className="h-[1.1em] w-auto"
      />
    </span>
  );
}
