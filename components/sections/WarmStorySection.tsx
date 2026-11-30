"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Coffee, Mountain, Sparkles, Sun } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WarmStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Lightweight one-shot reveal on all screens
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-story-head]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      // Heavy scrubbed arch expansion & parallax only on desktop GPUs
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-arch-frame]",
            {
              scale: 0.88,
              borderTopLeftRadius: "999px",
              borderTopRightRadius: "999px",
            },
            {
              scale: 1,
              borderTopLeftRadius: "2rem",
              borderTopRightRadius: "2rem",
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                end: "center center",
                scrub: 0.8,
              },
            }
          );

          gsap.fromTo(
            "[data-arch-img]",
            { scale: 1.18, yPercent: -8 },
            {
              scale: 1.02,
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );

          gsap.fromTo(
            "[data-float-left]",
            { y: 45, rotate: -2 },
            {
              y: -38,
              rotate: 2,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );

          gsap.fromTo(
            "[data-float-right]",
            { y: -32, rotate: 2 },
            {
              y: 36,
              rotate: -2,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      className="scroll-mt-20 relative overflow-hidden px-4 py-14 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-6xl">
        <div data-story-head className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            <Sun className="h-3.5 w-3.5" />
            {CAFE_INFO.wallQuote}
          </span>
          <h2 className="mt-2 font-serif text-4xl leading-[0.98] text-ink sm:text-6xl">
            Aravali views.{" "}
            <span className="italic text-accent">Comforting calm.</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div
            data-arch-frame
            className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-xl shadow-accent/10 sm:aspect-[16/9] sm:rounded-[2rem]"
          >
            <div data-arch-img className="relative h-full w-full">
              <Image
                src="/images/cove-rooftop-hills.jpg"
                alt="The Cove Alwar open-air rooftop terrace overlooking the Aravali Hills"
                fill
                quality={75}
                sizes="(max-width: 768px) 94vw, 1024px"
                className="object-cover"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071811]/90 via-[#0c261b]/28 to-transparent" />

            <div className="absolute inset-x-4 bottom-4 flex flex-col items-start justify-between gap-4 sm:inset-x-8 sm:bottom-8 sm:flex-row sm:items-end">
              <div className="max-w-lg text-[#eef5f0]">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#e8c882]">
                  <Mountain className="h-3.5 w-3.5" />
                  Open-Air Terrace · Kala Kuan
                </p>
                <p className="mt-1.5 font-serif text-2xl leading-snug sm:text-4xl">
                  Sunlit coworking downstairs, mountain sunset coffee upstairs.
                </p>
              </div>

              <Link
                href="/menu"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#eef5f0] px-5 py-3 text-xs font-semibold text-[#0c261b] shadow-lg shadow-[#04120c]/35 transition-transform hover:-translate-y-0.5 hover:bg-white"
              >
                <span>See What&apos;s Pouring</span>
                <ArrowUpRight className="h-4 w-4 text-[#144d36]" />
              </Link>
            </div>
          </div>

          <div
            data-float-left
            className="glass-bar pointer-events-none absolute -left-3 top-12 hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink shadow-lg md:flex"
          >
            <Coffee className="h-3.5 w-3.5 text-accent" />
            <span>18-Hour Small-Batch Cold Brew</span>
          </div>

          <div
            data-float-right
            className="glass-bar pointer-events-none absolute -right-3 bottom-24 hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink shadow-lg md:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-sage" />
            <span>Coffee House + Coworking Space</span>
          </div>
        </div>
      </div>
    </section>
  );
}
