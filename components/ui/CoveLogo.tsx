import { cn } from "@/lib/cn";

interface CoveLogoProps {
  className?: string;
}

/**
 * Faithful vector seal inspired by The Cove Alwar's storefront & cup emblem:
 * Forest green medallion, warm gold ring, "The COVE · Coffee House + Coworking".
 */
export function CoveLogo({ className }: CoveLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0 drop-shadow-xs", className)}
    >
      <circle cx="32" cy="32" r="30" fill="#0C261B" />
      <circle
        cx="32"
        cy="32"
        r="29.2"
        stroke="#215740"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="#E6C677"
        strokeWidth="1.6"
        strokeOpacity="0.92"
      />
      <text
        x="32"
        y="21"
        textAnchor="middle"
        fill="#E6C677"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="9.5"
      >
        The
      </text>
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#FAF2DA"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="15.5"
        letterSpacing="1.2"
      >
        COVE
      </text>
      <line
        x1="15"
        y1="43"
        x2="49"
        y2="43"
        stroke="#E6C677"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <text
        x="32"
        y="51"
        textAnchor="middle"
        fill="#E6C677"
        fontFamily="system-ui, sans-serif"
        fontWeight="600"
        fontSize="5"
        letterSpacing="1.1"
      >
        CAFE · COWORK
      </text>
    </svg>
  );
}
