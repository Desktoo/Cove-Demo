import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
        {eyebrow}
      </span>
      <h2 className="font-serif text-4xl leading-[0.98] tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
