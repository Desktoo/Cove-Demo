/**
 * Zero-blur pure radial gradient botanical forest & warm champagne atmosphere.
 * Uses hue-adjusted glows around #0C261B (emerald-jade, cove-teal & warm gold)
 * while staying locked at 60fps on mobile.
 */
export function WarmAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(680px circle at 86% 8%, var(--ambient-glow-1), transparent 64%), radial-gradient(580px circle at 10% 54%, var(--ambient-glow-2), transparent 66%), radial-gradient(620px circle at 74% 88%, var(--ambient-glow-3), transparent 65%)",
      }}
    />
  );
}
