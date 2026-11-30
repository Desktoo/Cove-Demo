"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown, Compass, Star } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";
import { useCafeOpenStatus } from "@/lib/hours";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const status = useCafeOpenStatus();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-line]",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power4.out",
            delay: 0.08,
          }
        );

        gsap.fromTo(
          "[data-hero-fade]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.22,
          }
        );
      });

      // Scrubbed background parallax on desktop GPUs only (keeps mobile scroll locked at 60fps)
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-hero-bg]",
            { scale: 1.07 },
            { scale: 1, duration: 1.3, ease: "power2.out" }
          );

          gsap.to("[data-hero-bg]", {
            yPercent: 8,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.75,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100dvh] min-h-[100dvh] w-full items-center overflow-hidden bg-[#071710]"
    >
      {/* Full-Bleed Real Cove Interior Background — 100% viewport coverage */}
      <div
        data-hero-bg
        className="pointer-events-none absolute inset-0 h-full w-full md:-inset-[10%] md:h-[120%] md:w-[120%]"
      >
        <Image
          src="/images/cove-interior.jpg"
          alt="The Cove Coffee House and Coworking Space in Alwar"
          fill
          preload
          quality={75}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Deep #0C261B Botanical Cinema Gradient Wrapper */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06150f]/82 via-[#0c261b]/54 to-[#0c261b]/92" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 24% 38%, rgba(92,196,151,0.18), transparent 52%), radial-gradient(circle at 76% 28%, rgba(219,176,100,0.14), transparent 50%)",
        }}
      />

      {/* Clean Editorial Hero Copy */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="flex w-full max-w-2xl flex-col items-start gap-4 sm:gap-5">
          <div data-hero-fade className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b6e0cb]/22 bg-[#0c261b]/45 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#eef5f0] backdrop-blur-md sm:px-3.5 sm:text-[11px]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status.isOpen ? "bg-[#5cc497]" : "bg-[#dbb064]"
                }`}
              />
              {status.label} · {status.sublabel}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#b6e0cb]/18 bg-[#0c261b]/40 px-3 py-1 font-mono text-[10px] text-[#eef5f0]/90 backdrop-blur-md sm:text-[11px]">
              <Star className="h-3 w-3 fill-[#e8c882] text-[#e8c882]" />
              {CAFE_INFO.rating} · Pure Veg
            </span>
          </div>

          <h1 className="font-serif text-[3.35rem] leading-[0.92] tracking-tight text-[#eef5f0] sm:text-7xl lg:text-[6rem]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                Slow brews.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block italic text-[#e8c882]">
                Warm corners.
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#cfe3d8]/85 sm:text-xs sm:tracking-[0.24em]"
          >
            Coffee House · Coworking · Aravali Rooftop · Alwar
          </p>

          <div
            data-hero-fade
            className="grid w-full max-w-sm grid-cols-2 gap-2.5 pt-2 sm:flex sm:max-w-none sm:w-auto sm:items-center sm:gap-3"
          >
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#eef5f0] px-4 py-3 text-xs font-semibold text-[#0c261b] shadow-xl shadow-[#04120c]/45 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-95 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>Explore Menu</span>
              <ArrowUpRight className="h-4 w-4 text-[#144d36]" />
            </Link>

            <a
              href="#route"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#b6e0cb]/28 bg-[#0c261b]/42 px-4 py-3 text-xs font-semibold text-[#eef5f0] backdrop-blur-md transition-colors hover:border-[#e8c882]/70 hover:bg-[#163f2e]/65 active:scale-95 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <Compass className="h-4 w-4 text-[#e8c882]" />
              <span>Show Route</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Blinking Scroll Indicator (pure GPU CSS) */}
      <a
        href="#story"
        aria-label="Scroll down"
        className="animate-cove-scroll absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#eef5f0] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#eef5f0]/85">
          Scroll
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#b6e0cb]/45 p-1">
          <span className="h-1.5 w-1 rounded-full bg-[#e8c882]" />
        </span>
      </a>

      {/* Mobile Blinking Scroll Indicator (pure GPU CSS) */}
      <a
        href="#story"
        aria-label="Scroll down"
        className="animate-cove-scroll absolute bottom-22 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#b6e0cb]/28 bg-[#0c261b]/48 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#eef5f0] backdrop-blur-md sm:hidden"
      >
        <span>Scroll</span>
        <ChevronDown className="h-3.5 w-3.5 text-[#e8c882]" />
      </a>
    </section>
  );
}
