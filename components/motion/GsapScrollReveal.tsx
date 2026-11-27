"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealVariant =
  | "fade-up"
  | "scale-in"
  | "slide-left"
  | "slide-right"
  | "clip-up";

interface GsapScrollRevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  y?: number;
  duration?: number;
  delay?: number;
  staggerSelector?: string;
  stagger?: number;
}

export function GsapScrollReveal({
  children,
  className,
  variant = "fade-up",
  y = 32,
  duration = 0.85,
  delay = 0,
  staggerSelector,
  stagger = 0.1,
}: GsapScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const isMobile = window.innerWidth < 640;
      const slideOffset = isMobile ? 18 : 38;

      const targets = staggerSelector
        ? el.querySelectorAll(staggerSelector)
        : el;

      const fromVars: gsap.TweenVars =
        variant === "scale-in"
          ? { opacity: 0, scale: 0.94, y: 24 }
          : variant === "slide-left"
            ? { opacity: 0, x: -slideOffset }
            : variant === "slide-right"
              ? { opacity: 0, x: slideOffset }
              : variant === "clip-up"
                ? {
                    opacity: 0,
                    y: 30,
                    clipPath: "inset(12% 0% 0% 0% round 28px)",
                  }
                : { opacity: 0, y };

      const toVars: gsap.TweenVars =
        variant === "scale-in"
          ? { opacity: 1, scale: 1, y: 0 }
          : variant === "slide-left" || variant === "slide-right"
            ? { opacity: 1, x: 0 }
            : variant === "clip-up"
              ? {
                  opacity: 1,
                  y: 0,
                  clipPath: "inset(0% 0% 0% 0% round 28px)",
                }
              : { opacity: 1, y: 0 };

      gsap.fromTo(targets, fromVars, {
        ...toVars,
        duration,
        delay,
        stagger: staggerSelector ? stagger : 0,
        ease: "power3.out",
        clearProps: "transform,clipPath",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    },
    {
      scope: containerRef,
      dependencies: [variant, y, duration, delay, staggerSelector, stagger],
    }
  );

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}

interface GsapParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  scale?: number;
}

export function GsapParallax({
  children,
  className,
  speed = 16,
  scale = 1.1,
}: GsapParallaxProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      if (!wrap || !inner) return;

      const mm = gsap.matchMedia();

      // Scrubbed image parallax on desktop GPUs (keeps mobile scroll 60fps)
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            inner,
            { yPercent: -speed / 2, scale },
            {
              yPercent: speed / 2,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [speed, scale] }
  );

  return (
    <div ref={wrapRef} className={cn("overflow-hidden", className)}>
      <div
        ref={innerRef}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
