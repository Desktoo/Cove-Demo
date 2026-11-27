"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Coffee, Compass, Home, Laptop, ShoppingBag } from "lucide-react";
import { useOrderTray } from "@/components/providers/OrderTrayProvider";
import { cn } from "@/lib/cn";

export function MobileBottomDock() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const { totalCount, openTray } = useOrderTray();
  const onMenu = pathname === "/menu";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const threshold =
      typeof window !== "undefined" ? window.innerHeight * 0.7 : 520;
    setPastHero(latest > threshold);
  });

  const overDarkHero = pathname === "/" && !pastHero;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[70] px-4 md:hidden">
      {/* Persistent Sheer Crystal-Glass Mobile Dock */}
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-auto mx-auto grid max-w-[340px] grid-cols-4 items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-300",
          overDarkHero
            ? "border-white/25 bg-white/12 text-[#fbf6ec] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_10px_24px_rgba(0,0,0,0.32)]"
            : "border-white/40 bg-white/20 text-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_10px_24px_rgba(0,0,0,0.14)] dark:border-white/18 dark:bg-white/10 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_10px_24px_rgba(0,0,0,0.45)]"
        )}
      >
        {onMenu ? (
          <Link
            href="/"
            className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 opacity-85 transition-opacity hover:opacity-100"
          >
            <Home className="h-4 w-4" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
        ) : (
          <Link
            href="/menu"
            className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 opacity-85 transition-opacity hover:opacity-100"
          >
            <Coffee className="h-4 w-4" />
            <span className="text-[10px] font-medium">Menu</span>
          </Link>
        )}

        <Link
          href="/#spaces"
          className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 opacity-85 transition-opacity hover:opacity-100"
        >
          <Laptop className="h-4 w-4" />
          <span className="text-[10px] font-medium">Spaces</span>
        </Link>

        <Link
          href="/#route"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 font-semibold",
            overDarkHero ? "text-[#e8be76]" : "text-accent"
          )}
        >
          <Compass className="h-4 w-4" />
          <span className="text-[10px]">Route</span>
        </Link>

        <button
          type="button"
          onClick={openTray}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 font-semibold cursor-pointer",
            overDarkHero ? "bg-[#faf4e8] text-[#1e1510]" : "bg-ink text-bg"
          )}
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="text-[10px]">
            {totalCount > 0 ? `Tray (${totalCount})` : "Tray"}
          </span>
        </button>
      </motion.div>
    </div>
  );
}
