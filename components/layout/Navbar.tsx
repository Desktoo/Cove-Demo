"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { MapPin, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { CAFE_INFO } from "@/data/cafe";
import { CoveLogo } from "@/components/ui/CoveLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useOrderTray } from "@/components/providers/OrderTrayProvider";
import { useEvents } from "@/components/providers/EventsProvider";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/#bestsellers", label: "Most Sold" },
  { href: "/menu", label: "Menu" },
  { href: "/#spaces", label: "Spaces" },
  { href: "/#route", label: "Route" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const { totalCount, openTray } = useOrderTray();
  const { openEventOverlay, events } = useEvents();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const threshold =
      typeof window !== "undefined" ? window.innerHeight * 0.85 : 640;
    setPastHero(latest > threshold);
  });

  const overDarkHero = pathname === "/" && !pastHero;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Persistent Pure Crystal-Glass Navbar across the ENTIRE page (desktop & mobile) */}
      <nav
        aria-label="Primary"
        className={cn(
          "pointer-events-auto relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border px-3.5 py-2 backdrop-blur-md transition-colors duration-300 md:backdrop-blur-2xl md:backdrop-saturate-[180%] sm:px-5",
          overDarkHero
            ? "border-white/25 bg-white/10 text-[#fbf6ec] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_24px_rgba(0,0,0,0.18)]"
            : "border-white/40 bg-white/15 text-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_8px_24px_rgba(0,0,0,0.1)] dark:border-white/18 dark:bg-white/8 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_10px_28px_rgba(0,0,0,0.35)]"
        )}
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5"
        >
          <CoveLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif text-2xl tracking-tight">
            {CAFE_INFO.name}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isMenuActive = link.href === "/menu" && pathname === "/menu";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isMenuActive
                    ? "bg-ink text-bg"
                    : overDarkHero
                      ? "text-[#fbf6ec]/90 hover:bg-white/15 hover:text-white"
                      : "text-ink/85 hover:bg-white/30 hover:text-ink dark:hover:bg-white/12"
                )}
              >
                {link.label}
              </Link>
            );
          })}

          {events.length > 0 && (
            <button
              type="button"
              onClick={() => openEventOverlay()}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                overDarkHero
                  ? "text-[#e8be76] hover:bg-white/15"
                  : "text-sage hover:bg-sage-soft"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Events</span>
            </button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/#route"
            className={cn(
              "hidden h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold backdrop-blur-xl transition-colors sm:inline-flex",
              overDarkHero
                ? "border-white/25 bg-white/10 text-[#fbf6ec] hover:bg-white/20"
                : "border-white/40 bg-white/20 text-ink hover:bg-white/35 dark:border-white/15 dark:bg-white/10"
            )}
          >
            <MapPin
              className={cn(
                "h-3.5 w-3.5",
                overDarkHero ? "text-[#e8be76]" : "text-accent"
              )}
            />
            <span>Route</span>
          </Link>

          <motion.button
            type="button"
            onClick={openTray}
            whileTap={{ scale: 0.94 }}
            aria-label="Open table order tray"
            className={cn(
              "relative inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer sm:px-3.5",
              overDarkHero ? "bg-[#faf4e8] text-[#1e1510]" : "bg-ink text-bg"
            )}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tray</span>
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 font-mono text-[10px] font-bold text-white"
              >
                {totalCount}
              </motion.span>
            )}
          </motion.button>

          <ThemeToggle
            className={cn(
              "h-9 w-9 backdrop-blur-xl",
              overDarkHero
                ? "border-white/25 bg-white/12 text-[#fbf6ec] hover:border-white/45"
                : "border-white/40 bg-white/20 text-ink dark:border-white/15 dark:bg-white/10"
            )}
          />
        </div>
      </nav>
    </header>
  );
}
