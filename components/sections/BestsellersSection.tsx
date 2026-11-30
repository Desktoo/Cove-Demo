"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, Minus, Plus } from "lucide-react";
import { BESTSELLERS, MENU_ITEMS } from "@/data/menu";
import { useOrderTray } from "@/components/providers/OrderTrayProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { GsapScrollReveal } from "@/components/motion/GsapScrollReveal";
import { COVE_SPRING } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BestsellersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addItem, decrementItem, getQty } = useOrderTray();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-bestseller-card]",
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-bestseller-grid]",
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Scrubbed inner-photo parallax on desktop only (mobile uses smooth native snap scroll)
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils
            .toArray<HTMLElement>("[data-bestseller-photo]")
            .forEach((photo) => {
              gsap.fromTo(
                photo,
                { scale: 1.1, yPercent: -4 },
                {
                  scale: 1,
                  yPercent: 4,
                  ease: "none",
                  scrollTrigger: {
                    trigger: photo,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                  },
                }
              );
            });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="bestsellers"
      ref={sectionRef}
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <GsapScrollReveal variant="slide-left">
            <SectionHeader
              eyebrow="Most Sold"
              title="House favorites."
            />
          </GsapScrollReveal>

          <GsapScrollReveal
            variant="slide-right"
            className="flex flex-wrap items-center gap-2.5"
          >
            <Badge tone="accent">
              <Flame className="h-3 w-3" />
              Top 4 House Picks
            </Badge>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-semibold text-sage-ink transition-transform hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>Full Menu ({MENU_ITEMS.length})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </GsapScrollReveal>
        </div>

        {/* Mobile: horizontal snap cards; Desktop: crisp 4-col editorial grid */}
        <div
          data-bestseller-grid
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4"
        >
          {BESTSELLERS.map((item) => {
            const qty = getQty(item.id);

            return (
              <motion.article
                key={item.id}
                data-bestseller-card
                whileHover={{ y: -6 }}
                transition={COVE_SPRING}
                className="group flex w-[78vw] max-w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface-elevated/95 shadow-sm sm:w-auto sm:max-w-none"
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-surface">
                  {item.image && (
                    <div
                      data-bestseller-photo
                      className="relative h-full w-full will-change-transform"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/62 via-transparent to-[#071710]/18" />

                  {item.tag && (
                    <div className="absolute left-3 top-3">
                      <Badge tone="dark">{item.tag}</Badge>
                    </div>
                  )}

                  <span className="absolute bottom-3 left-3 rounded-full bg-bg/92 px-3 py-1 font-mono text-xs font-semibold text-ink backdrop-blur-md">
                    ₹{item.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {item.note}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                      ● Pure Veg · {item.temp}
                    </span>

                    {qty === 0 ? (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => addItem(item)}
                        aria-label={`Add ${item.name} to tray`}
                        className="inline-flex h-9 items-center gap-1 rounded-full bg-ink px-3.5 text-xs font-semibold text-bg transition-colors hover:bg-sage hover:text-sage-ink cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </motion.button>
                    ) : (
                      <div className="inline-flex h-9 items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-1.5">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-accent hover:bg-accent/15 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center font-mono text-xs font-semibold text-accent">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(item)}
                          aria-label={`Add one more ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-ink cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean full-menu banner CTA */}
        <GsapScrollReveal className="mt-8">
          <Link
            href="/menu"
            className="group flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-line bg-surface-elevated/95 p-5 transition-colors hover:border-sage/50 sm:flex-row sm:items-center sm:px-7 sm:py-6"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
                100% Pure Veg · Dedicated Menu Page
              </p>
              <p className="mt-1 font-serif text-3xl text-ink">
                Craving more? Browse 18-hour cold brews, matcha, toasts &amp;
                desserts.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sage px-5 py-3 text-xs font-semibold text-sage-ink transition-opacity group-hover:opacity-90">
              <span>Explore Full Menu</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </GsapScrollReveal>
      </div>
    </section>
  );
}
