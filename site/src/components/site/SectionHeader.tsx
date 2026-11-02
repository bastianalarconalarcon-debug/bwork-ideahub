import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow,
  title,
  body,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal as="header" className={cn("max-w-3xl", className)}>
      <p className={cn("text-eyebrow", tone === "dark" ? "text-champagne" : "text-bronze")}>{eyebrow}</p>
      <h2 className="mt-3 text-headline">{title}</h2>
      {body && (
        <p className={cn("mt-5 text-lead", tone === "dark" ? "text-bone/75" : "text-text/75")}>{body}</p>
      )}
    </Reveal>
  );
}
