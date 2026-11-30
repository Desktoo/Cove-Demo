"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  Armchair,
  ArrowUpRight,
  Camera,
  Clock,
  Coffee,
  Laptop,
  PlugZap,
  ShoppingBag,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";
import {
  AMENITIES,
  COWORKING_OVERVIEW,
  VIBE_PRESETS,
  WORKSPACE_ZONES,
  type AmenityItem,
  type VibeModeId,
  type WorkspaceZoneId,
} from "@/data/amenities";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import {
  GsapParallax,
  GsapScrollReveal,
} from "@/components/motion/GsapScrollReveal";
import { COVE_SPRING } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const ICON_MAP: Record<AmenityItem["icon"], typeof Wifi> = {
  sofa: Armchair,
  plug: PlugZap,
  wifi: Wifi,
  camera: Camera,
  bag: ShoppingBag,
  accessibility: Accessibility,
};

export function SpacesAmenitiesSection() {
  const [zoneId, setZoneId] = useState<WorkspaceZoneId>("indoor");
  const [vibeId, setVibeId] = useState<VibeModeId>("work");

  const activeZone =
    WORKSPACE_ZONES.find((z) => z.id === zoneId) ?? WORKSPACE_ZONES[0];
  const activeVibe =
    VIBE_PRESETS.find((v) => v.id === vibeId) ?? VIBE_PRESETS[0];

  const reserveWorkHref = `https://wa.me/${CAFE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi The Cove! Checking availability for ${activeZone.name} (Coworking) today.`
  )}`;

  return (
    <section
      id="spaces"
      className="scroll-mt-24 border-t border-line bg-surface/45 px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-6xl">
        {/* Crisp Low-Text Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <GsapScrollReveal variant="slide-left">
            <SectionHeader
              eyebrow="Coworking + Rooftop"
              title="Work by day. Sunset by night."
            />
          </GsapScrollReveal>
          <GsapScrollReveal variant="slide-right">
            <Badge tone="sage" className="w-fit">
              <Laptop className="h-3 w-3" />
              Quiet Hours · {COWORKING_OVERVIEW.quietWindow}
            </Badge>
          </GsapScrollReveal>
        </div>

        {/* Visual-First Zone Showcase */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <GsapScrollReveal
            variant="clip-up"
            className="relative overflow-hidden rounded-[2rem] border border-line bg-surface lg:col-span-7"
          >
            <GsapParallax
              speed={14}
              className="relative aspect-[16/11] h-full min-h-[300px] w-full"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.id}
                  initial={{ opacity: 0.25, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeZone.image}
                    alt={`${activeZone.name} at The Cove Alwar`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </GsapParallax>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/82 via-transparent to-[#071710]/24" />

            <div className="absolute left-4 top-4">
              <Badge tone="dark">{activeZone.tag}</Badge>
            </div>

            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-[#b6e0cb]/20 bg-[#071710]/70 px-4 py-3 text-[#eef5f0] backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e8c882]">
                  {activeZone.name}
                </p>
                <p className="truncate text-sm font-medium">
                  {activeZone.bestFor}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#b6e0cb]/16 px-3 py-1 font-mono text-[11px]">
                {activeZone.bestWindow}
              </span>
            </div>
          </GsapScrollReveal>

          {/* Right: Compact Interactive Controls */}
          <GsapScrollReveal
            variant="slide-right"
            className="flex flex-col justify-between gap-4 rounded-[2rem] border border-line bg-surface-elevated/95 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Zone Tabs */}
              <div className="grid grid-cols-3 gap-1.5 rounded-full border border-line bg-surface p-1">
                {WORKSPACE_ZONES.map((zone) => {
                  const selected = zone.id === zoneId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setZoneId(zone.id)}
                      className={cn(
                        "relative rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer",
                        selected ? "text-sage-ink" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="work-zone-pill"
                          transition={COVE_SPRING}
                          className="absolute inset-0 rounded-full bg-sage"
                        />
                      )}
                      <span className="relative z-10">{zone.shortTab}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-2.5"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl border border-line bg-bg/75 p-3">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-ink-muted">
                        <Users className="h-3.5 w-3.5 text-accent" />
                        Seating
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ink">
                        {activeZone.seats}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-line bg-bg/75 p-3">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-ink-muted">
                        <PlugZap className="h-3.5 w-3.5 text-sage" />
                        Power
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ink">
                        {activeZone.outlets}
                      </p>
                    </div>
                  </div>

                  {/* Visual Laptop Fuel Chip */}
                  <div className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-soft/55 p-2.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line">
                      <Image
                        src="/images/cove-citrus-laptop.jpg"
                        alt="Espresso tonic beside a laptop at The Cove"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink">
                        ₹0 Desk Fee · Open Coworking
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        Order a brew, plug in &amp; stay unhurried.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeZone.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-medium text-ink-muted"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <a
              href={reserveWorkHref}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3 text-xs font-semibold text-sage-ink transition-opacity hover:opacity-95"
            >
              <span>Hold a Table via WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </GsapScrollReveal>
        </div>

        {/* Sleek 1-Row Day-to-Night Vibe Strip */}
        <GsapScrollReveal className="mt-5 rounded-[1.75rem] border border-line bg-surface-elevated/90 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="grid grid-cols-3 gap-1 rounded-full border border-line bg-surface p-1 sm:w-76">
              {VIBE_PRESETS.map((preset) => {
                const selected = preset.id === vibeId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setVibeId(preset.id)}
                    className={cn(
                      "relative rounded-full py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      selected ? "text-bg" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="vibe-tab-pill"
                        transition={COVE_SPRING}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeVibe.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  {activeVibe.bestHours}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-sage" />
                  {activeVibe.bestSpot}
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <Coffee className="h-3.5 w-3.5 text-accent" />
                  {activeVibe.pairing}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </GsapScrollReveal>

        {/* Compact Icon-First Amenities Grid */}
        <GsapScrollReveal
          staggerSelector="[data-amenity-tile]"
          className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3"
        >
          {AMENITIES.map((amenity) => {
            const Icon = ICON_MAP[amenity.icon];
            return (
              <motion.div
                key={amenity.id}
                data-amenity-tile
                whileHover={{ y: -3 }}
                transition={COVE_SPRING}
                className={cn(
                  "flex flex-col items-start gap-2.5 rounded-2xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:gap-3",
                  amenity.mostUsed
                    ? "border-accent/35 bg-surface-elevated"
                    : "border-line bg-surface-elevated/75"
                )}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10",
                    amenity.mostUsed
                      ? "bg-sage-soft text-sage"
                      : "bg-surface text-ink"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 w-full">
                  <h3 className="text-xs font-semibold leading-snug text-ink sm:text-sm">
                    {amenity.title}
                  </h3>
                  {amenity.usageBadge && (
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-accent sm:text-[10px]">
                      {amenity.usageBadge}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </GsapScrollReveal>
      </div>
    </section>
  );
}
