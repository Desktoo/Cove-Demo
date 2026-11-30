import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "accent" | "sage" | "dark";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  neutral: "bg-surface text-ink-muted border-line",
  accent: "bg-accent-soft text-accent border-accent/25",
  sage: "bg-sage-soft text-sage border-sage/25",
  dark: "bg-[#071710]/74 text-[#eef5f0] border-[#b6e0cb]/20 backdrop-blur-md",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wide uppercase",
        TONE_MAP[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
