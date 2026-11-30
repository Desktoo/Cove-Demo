"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface OverlapLayerProps {
  children: ReactNode;
  zIndex: number;
  isFirst?: boolean;
  surfaceClassName?: string;
  className?: string;
}

/**
 * Sticky Overlapping Curtain Layer.
 * - Both mobile & desktop get the crisp sticky overlapping rounded-sheet curtain.
 * - Desktop additionally runs GSAP depth-scale & scrim dimming via matchMedia,
 *   keeping mobile touch scrolling locked at native 60fps without heavy texture scaling.
 */
export function OverlapLayer({
  children,
  zIndex,
  isFirst = false,
  surfaceClassName = "bg-bg",
  className,
}: OverlapLayerProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const recalc = () => {
      if (isFirst) {
        setStickyTop(0);
        return;
      }
      const vh = window.innerHeight;
      const h = el.offsetHeight;
      setStickyTop(h > vh ? Math.round(vh - h) : 0);
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    window.addEventListener("resize", recalc, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recalc);
    };
  }, [isFirst]);

  useGSAP(
    () => {
      const el = outerRef.current;
      const inner = innerRef.current;
      const scrim = scrimRef.current;
      if (!el || !inner) return;

      const mm = gsap.matchMedia();

      // Full depth recession & darkening curtain on desktop/laptop GPUs
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(inner, {
            scale: 0.96,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "bottom bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          if (scrim) {
            gsap.fromTo(
              scrim,
              { opacity: 0 },
              {
                opacity: 0.3,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "bottom bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: outerRef }
  );

  return (
    <div
      ref={outerRef}
      style={{ zIndex, top: `${stickyTop}px` }}
      className={cn(
        "sticky w-full",
        !isFirst &&
          "rounded-t-[1.75rem] shadow-[0_-14px_34px_rgba(4,16,11,0.22)] dark:shadow-[0_-18px_42px_rgba(3,12,8,0.62)] sm:rounded-t-[2.75rem] sm:shadow-[0_-22px_55px_rgba(4,16,11,0.26)]",
        surfaceClassName,
        className
      )}
    >
      <div
        ref={innerRef}
        className={cn(
          "relative w-full origin-top",
          !isFirst && "overflow-hidden rounded-t-[1.75rem] sm:rounded-t-[2.75rem]"
        )}
      >
        {children}

        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 hidden bg-[#06140e] opacity-0 md:block"
        />
      </div>
    </div>
  );
}
