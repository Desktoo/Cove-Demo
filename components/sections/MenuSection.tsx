"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Flame,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/menu";
import { useOrderTray } from "@/components/providers/OrderTrayProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { GsapScrollReveal } from "@/components/motion/GsapScrollReveal";
import { COVE_SPRING } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("all");
  const [bestsellersOnly, setBestsellersOnly] = useState(false);
  const [query, setQuery] = useState("");
  const { addItem, decrementItem, getQty, totalCount, totalPrice, openTray } =
    useOrderTray();

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (bestsellersOnly && !item.bestseller) {
        return false;
      }
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.note.toLowerCase().includes(q) ||
          (item.tag?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [activeCategory, bestsellersOnly, query]);

  return (
    <section className="px-4 pb-16 pt-26 sm:px-6 sm:pb-24 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <GsapScrollReveal className="mb-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="100% Pure Veg · The Cove"
              title="The Menu."
              subtitle="Simple picks, freshly poured and plated. Tap + to build your table list."
            />

            {/* Compact Search + Most Sold Filter */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-60 sm:flex-none">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search coffee, pizza..."
                  aria-label="Search menu"
                  className="h-10 w-full rounded-full border border-line bg-surface-elevated pl-9 pr-8 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setBestsellersOnly((v) => !v)}
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer",
                  bestsellersOnly
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line bg-surface-elevated text-ink-muted hover:text-ink"
                )}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Most Sold</span>
              </button>
            </div>
          </div>
        </GsapScrollReveal>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar sticky top-[66px] z-30 -mx-4 mb-8 flex gap-2 overflow-x-auto bg-bg/85 px-4 py-2.5 backdrop-blur-xl sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-full sm:border sm:border-line sm:px-2 sm:py-2"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
                  isActive ? "text-bg" : "text-ink-muted hover:text-ink"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-route-category-pill"
                    transition={COVE_SPRING}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qty = getQty(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-surface-elevated/90 p-3.5 transition-colors hover:border-accent/40 sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    {item.image && (
                      <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface sm:h-20 sm:w-20">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          aria-label="Pure vegetarian"
                          className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border border-sage"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                        </span>
                        <h2 className="text-base font-semibold text-ink">
                          {item.name}
                        </h2>
                        {item.bestseller && (
                          <Badge
                            tone="accent"
                            className="px-2 py-0.5 text-[9px]"
                          >
                            {item.tag ?? "Popular"}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.note}
                      </p>
                      {item.temp && (
                        <span className="mt-1.5 inline-block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          {item.temp}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="font-mono text-sm font-semibold text-ink">
                      ₹{item.price}
                    </span>

                    {qty === 0 ? (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addItem(item)}
                        aria-label={`Add ${item.name}`}
                        className="inline-flex h-9 items-center gap-1 rounded-full border border-line bg-bg px-3 text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </motion.button>
                    ) : (
                      <div className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-1.5">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-accent cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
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
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line py-12 text-center">
            <p className="font-serif text-2xl text-ink">No match found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
                setBestsellersOnly(false);
              }}
              className="mt-3 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Inline Tray Summary Banner when items are picked */}
        <AnimatePresence>
          {totalCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-8 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-bg shadow-lg"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-accent" />
                <p className="text-sm font-medium">
                  {totalCount} {totalCount === 1 ? "item" : "items"} picked ·{" "}
                  <span className="font-mono font-semibold">₹{totalPrice}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={openTray}
                className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-ink cursor-pointer"
              >
                Open Tray
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
