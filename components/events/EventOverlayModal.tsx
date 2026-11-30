"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  ExternalLink,
  Handshake,
  MapPin,
  Send,
  Ticket,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { CAFE_INFO } from "@/data/cafe";
import { useEvents } from "@/components/providers/EventsProvider";
import { Badge } from "@/components/ui/Badge";
import { COVE_SPRING } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export function EventOverlayModal() {
  const {
    events,
    overlayOpen,
    activeEventId,
    closeEventOverlay,
    selectOverlayEvent,
  } = useEvents();

  const currentEvent =
    events.find((e) => e.id === activeEventId) ?? events[0] ?? null;

  useEffect(() => {
    if (!overlayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEventOverlay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlayOpen, closeEventOverlay]);

  const rsvpHref = currentEvent
    ? `https://wa.me/${CAFE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
        `Hi The Cove! I'd like to RSVP for "${currentEvent.title}" on ${currentEvent.dateLabel} (${currentEvent.timeLabel}).`
      )}`
    : "#";

  return (
    <AnimatePresence>
      {overlayOpen && currentEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Event details: ${currentEvent.title}`}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Darker atmospheric backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEventOverlay}
            className="fixed inset-0 bg-[#05120c]/82 backdrop-blur-md"
          />

          {/* Floating Card Overlay with clean margin on mobile & desktop */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={COVE_SPRING}
            className="relative z-10 flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-line bg-bg shadow-2xl shadow-black/50 sm:max-w-lg"
          >
            {/* Always-reachable close button pinned to card corner */}
            <button
              type="button"
              onClick={closeEventOverlay}
              aria-label="Close event details"
              className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#b6e0cb]/25 bg-[#071710]/65 text-[#eef5f0] backdrop-blur-md transition-colors hover:bg-[#0c261b]/85 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Single unified scroll container so cover image + event info scroll together */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              {/* Cover Photo */}
              <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-surface">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentEvent.id}
                    initial={{ opacity: 0.3, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentEvent.image}
                      alt={currentEvent.title}
                      fill
                      sizes="(max-width: 640px) 92vw, 512px"
                      className="object-cover"
                      unoptimized={
                        currentEvent.image.startsWith("http") ||
                        currentEvent.image.startsWith("/api/uploads/")
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071710]/90 via-[#0c261b]/32 to-[#071710]/35" />

                <div className="absolute left-3.5 top-3.5 right-14 flex flex-wrap items-center gap-1.5">
                  <Badge tone="dark">{currentEvent.dateLabel}</Badge>
                  <Badge tone="dark">{currentEvent.entry}</Badge>
                </div>

                <div className="absolute inset-x-4 bottom-3.5 text-[#eef5f0] sm:inset-x-5 sm:bottom-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e8c882]">
                    Hosted at The Cove · Alwar
                  </p>
                  <h3 className="mt-1 font-serif text-3xl leading-tight sm:text-4xl">
                    {currentEvent.title}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="space-y-4 p-4 sm:p-6">
              {/* Switcher pills when multiple events exist */}
              {events.length > 1 && (
                <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
                  {events.map((evt) => {
                    const active = evt.id === currentEvent.id;
                    return (
                      <button
                        key={evt.id}
                        type="button"
                        onClick={() => selectOverlayEvent(evt.id)}
                        className={cn(
                          "shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
                          active
                            ? "border-sage bg-sage text-sage-ink"
                            : "border-line bg-surface-elevated text-ink-muted hover:text-ink"
                        )}
                      >
                        {evt.dateLabel} · {evt.title}
                      </button>
                    );
                  })}
                </div>
              )}

              <p className="text-sm leading-relaxed text-ink-muted">
                {currentEvent.description}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-line bg-surface-elevated/90 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    Date
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {currentEvent.dateLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-surface-elevated/90 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    Time
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {currentEvent.timeLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-surface-elevated/90 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-sage" />
                    Space
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {currentEvent.space}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-surface-elevated/90 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <Ticket className="h-3.5 w-3.5 text-sage" />
                    Entry
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {currentEvent.entry}
                  </p>
                </div>
              </div>

              {/* Collab Partner Redirect Block */}
              {currentEvent.collab && (
                <div className="rounded-2xl border border-accent/35 bg-accent-soft/65 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        <Handshake className="h-3.5 w-3.5" />
                        {currentEvent.collab.note || "Collab Partner"}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-xl text-ink sm:text-2xl">
                        {currentEvent.collab.name}
                      </p>
                    </div>

                    <a
                      href={currentEvent.collab.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

                {/* Primary RSVP */}
                <a
                  href={rsvpHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3.5 text-sm font-semibold text-sage-ink shadow-md shadow-sage/20 transition-opacity hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  <span>Reserve Spot via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
