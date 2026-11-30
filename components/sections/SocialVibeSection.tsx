"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { GsapScrollReveal } from "@/components/motion/GsapScrollReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOOD_SHOTS = [
  { src: "/images/cove-storefront-night.jpg", caption: "Warm welcome" },
  { src: "/images/cove-rooftop-burger.jpg", caption: "Rooftop table" },
  { src: "/images/cove-matcha.jpg", caption: "Iced matcha" },
  { src: "/images/cove-tiramisu.jpg", caption: "House tiramisu" },
];

export function SocialVibeSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;

      const mm = gsap.matchMedia();

      // Scrubbed opposing-column parallax on desktop only (mobile stays lightweight)
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-mood-even]",
            { y: 32, rotate: -1.5 },
            {
              y: -24,
              rotate: 1,
              ease: "none",
              scrollTrigger: {
                trigger: grid,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );

          gsap.fromTo(
            "[data-mood-odd]",
            { y: -22, rotate: 1.5 },
            {
              y: 32,
              rotate: -1,
              ease: "none",
              scrollTrigger: {
                trigger: grid,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: gridRef }
  );

  return (
    <section className="overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <GsapScrollReveal variant="slide-left">
            <SectionHeader
              eyebrow={CAFE_INFO.handle}
              title="Inside The Cove."
            />
          </GsapScrollReveal>

          <GsapScrollReveal variant="slide-right">
            <motion.a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface-elevated px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
            >
              <InstagramIcon className="h-4 w-4 text-accent" />
              <span>Follow {CAFE_INFO.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </GsapScrollReveal>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4"
        >
          {MOOD_SHOTS.map((shot, i) => (
            <a
              key={shot.src}
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-mood-even={i % 2 === 0 ? true : undefined}
              data-mood-odd={i % 2 === 1 ? true : undefined}
              className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-md shadow-black/5 will-change-transform"
            >
              <Image
                src={shot.src}
                alt={`The Cove Alwar — ${shot.caption}`}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/72 via-transparent to-transparent opacity-90" />
              <span className="absolute bottom-3 left-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#eef5f0]">
                {shot.caption}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
