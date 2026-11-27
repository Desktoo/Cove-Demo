/**
 * Zero-blur pure radial gradient golden-hour atmosphere.
 * Replaces GPU-heavy blur(120px) scroll-scrubbed orbs so mobile stays locked at 60fps.
 */
export function WarmAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(620px circle at 88% 6%, rgba(217,160,91,0.18), transparent 65%), radial-gradient(560px circle at 8% 58%, rgba(196,118,60,0.12), transparent 65%)",
      }}
    />
  );
}
