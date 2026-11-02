import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Acordeón nativo (<details>): accesible, funciona sin JavaScript y no suma peso al sitio.
 * `group` con el mismo nombre deja abierto uno a la vez.
 */
export function Disclosure({
  summary,
  children,
  open,
  group,
  className,
}: {
  summary: ReactNode;
  children: ReactNode;
  open?: boolean;
  group?: string;
  className?: string;
}) {
  return (
    <details name={group} open={open} className={cn("disclosure group border-b border-line", className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-stone transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}
