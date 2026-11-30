"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Copy,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GsapScrollReveal } from "@/components/motion/GsapScrollReveal";
import { cn } from "@/lib/cn";

export function RouteSection() {
  const [copied, setCopied] = useState(false);
  // Default to lightweight instant SVG landmark map so heavy Google Maps iframe never blocks mobile load
  const [showLiveMap, setShowLiveMap] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.location.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  return (
    <section
      id="route"
      className="scroll-mt-24 border-y border-line bg-surface/50 px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Find The Cove"
            title="Show route."
          />

          <div className="inline-flex w-fit rounded-full border border-line bg-surface-elevated p-1">
            <button
              type="button"
              onClick={() => setShowLiveMap(true)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                showLiveMap ? "bg-ink text-bg" : "text-ink-muted hover:text-ink"
              )}
            >
              Live Map
            </button>
            <button
              type="button"
              onClick={() => setShowLiveMap(false)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                !showLiveMap ? "bg-ink text-bg" : "text-ink-muted hover:text-ink"
              )}
            >
              Quick Landmarks
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Route Card & Actions */}
          <GsapScrollReveal
            variant="slide-left"
            className="flex flex-col justify-between gap-6 rounded-[2rem] border border-line bg-surface-elevated/90 p-5 sm:p-7 lg:col-span-5"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                    {CAFE_INFO.location.fullAddress}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-y border-line py-4">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Clock className="h-3 w-3 text-accent" />
                    Hours
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {CAFE_INFO.hours.daily}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Compass className="h-3 w-3 text-sage" />
                    GPS Pin
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] font-medium text-ink sm:text-xs">
                    {CAFE_INFO.location.coords.label}
                  </p>
                </div>
              </div>

              {/* Simple 3-Step Route Guide */}
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  3-Step Route from Jaipur Road
                </p>
                <ol className="space-y-2.5">
                  {CAFE_INFO.routeSteps.map((step) => (
                    <li
                      key={step.step}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg/75 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold text-accent">
                          {step.step}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">
                            {step.title}
                          </p>
                          <p className="truncate text-xs text-ink-muted">
                            {step.hint}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {step.time}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Primary Route CTAs */}
            <div className="space-y-2.5 pt-2">
              <motion.a
                href={CAFE_INFO.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-semibold text-accent-ink shadow-md shadow-accent/20 transition-opacity hover:opacity-95"
              >
                <Navigation className="h-4 w-4" />
                <span>Start Directions in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-bg py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/50 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={CAFE_INFO.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-bg py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/50"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  <span>Call Ahead</span>
                </a>
              </div>
            </div>
          </GsapScrollReveal>

          {/* Right: Interactive Map or Stylized Landmark Diagram */}
          <GsapScrollReveal
            variant="slide-right"
            className="relative min-h-[340px] overflow-hidden rounded-[2rem] border border-line bg-surface-elevated lg:col-span-7"
          >
            {showLiveMap ? (
              <div className="relative h-full min-h-[340px] w-full">
                <iframe
                  title="The Cove Alwar Map Location"
                  src={CAFE_INFO.location.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0 transition-all duration-300 dark:invert-[0.9] dark:hue-rotate-180 dark:contrast-[0.95]"
                />
                <a
                  href={CAFE_INFO.location.googleMapsSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-bar absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink shadow-md"
                >
                  <span>Open Full Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                </a>
              </div>
            ) : (
              <div className="cove-grain flex h-full min-h-[340px] flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    Neighborhood Map
                  </span>
                  <span className="rounded-full bg-sage-soft px-3 py-1 font-mono text-[10px] font-medium text-sage">
                    Kala Kuan · Alwar
                  </span>
                </div>

                {/* Minimal SVG Route Illustration */}
                <div className="relative my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 500 210"
                    className="h-auto w-full max-w-lg"
                    role="img"
                    aria-label="Stylized route from Jaipur Road to The Cove"
                  >
                    <path
                      d="M 40 165 C 125 165, 165 65, 260 95 C 330 118, 375 55, 450 55"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3.5"
                      strokeDasharray="7 7"
                      strokeLinecap="round"
                    />
                    <circle cx="40" cy="165" r="9" fill="var(--ink)" />
                    <circle cx="260" cy="95" r="8" fill="var(--sage)" />
                    <circle
                      cx="450"
                      cy="55"
                      r="14"
                      fill="var(--accent)"
                      fillOpacity="0.22"
                    />
                    <circle cx="450" cy="55" r="8" fill="var(--accent)" />

                    <text
                      x="28"
                      y="192"
                      fill="var(--ink-muted)"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      JAIPUR RD
                    </text>
                    <text
                      x="208"
                      y="76"
                      fill="var(--ink-muted)"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      GARDENIA NURSERY
                    </text>
                    <text
                      x="388"
                      y="30"
                      fill="var(--ink)"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="var(--font-sans)"
                    >
                      the cove.
                    </text>
                  </svg>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-muted">
                  <span>Landmark: {CAFE_INFO.location.landmark}</span>
                  <span className="font-mono text-ink">Plot No. 5</span>
                </div>
              </div>
            )}
          </GsapScrollReveal>
        </div>
      </div>
    </section>
  );
}
