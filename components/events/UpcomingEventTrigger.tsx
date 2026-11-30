"use client";

import { usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { useEvents } from "@/components/providers/EventsProvider";

/**
 * Compact, eye-catching animated Calendar Icon floating trigger.
 * Uses pure GPU CSS animations (zero JS animation frame overhead on mobile).
 */
export function UpcomingEventTrigger() {
  const pathname = usePathname();
  const { events, featuredEvent, openEventOverlay } = useEvents();

  if (pathname === "/admin" || !featuredEvent) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[70] md:bottom-7 md:right-7">
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-2.5 hidden translate-x-2 rounded-full border border-line bg-surface-elevated/95 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block">
          Upcoming Events
        </span>

        <div className="relative">
          <span
            aria-hidden="true"
            className="animate-cove-ring pointer-events-none absolute inset-0 rounded-full bg-accent/55"
          />

          <button
            type="button"
            onClick={() => openEventOverlay(featuredEvent.id)}
            aria-label={`View upcoming event: ${featuredEvent.title}`}
            className="animate-cove-wiggle relative flex h-13 w-13 items-center justify-center rounded-full border border-[#e8c882]/65 bg-[#0c261b] text-[#eef5f0] shadow-lg shadow-[#04120c]/50 transition-transform active:scale-90 cursor-pointer sm:h-14 sm:w-14"
          >
            <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6" />

            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-bg bg-accent px-1 font-mono text-[10px] font-bold text-accent-ink shadow-sm">
              {events.length}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
