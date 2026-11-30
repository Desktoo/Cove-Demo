"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Minus, Plus, Send, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useOrderTray } from "@/components/providers/OrderTrayProvider";
import { CAFE_INFO } from "@/data/cafe";

export function OrderTrayDrawer() {
  const {
    entries,
    isOpen,
    totalPrice,
    closeTray,
    addItem,
    decrementItem,
    clearTray,
  } = useOrderTray();
  const [copied, setCopied] = useState(false);

  const buildOrderSummary = () => {
    const lines = entries.map(
      (e) => `${e.qty}x ${e.item.name} (₹${e.item.price * e.qty})`
    );
    return `Hi The Cove! Here's my order tray:\n${lines.join("\n")}\nTotal: ₹${totalPrice}`;
  };

  const handleCopy = async () => {
    if (entries.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const whatsappHref = `https://wa.me/${CAFE_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    buildOrderSummary()
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTray}
            className="fixed inset-0 z-[90] bg-[#05120c]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.6 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Your Table Tray"
            className="fixed inset-x-0 bottom-0 z-[90] mx-auto flex max-h-[82vh] w-full max-w-lg flex-col rounded-t-[2rem] border border-line bg-bg p-5 shadow-2xl sm:bottom-6 sm:rounded-[2rem]"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line sm:hidden" />

            <div className="flex items-center justify-between pb-4 border-b border-line">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Quick Table List
                </p>
                <h3 className="font-serif text-3xl text-ink">Your Tray</h3>
              </div>

              <div className="flex items-center gap-2">
                {entries.length > 0 && (
                  <button
                    type="button"
                    onClick={clearTray}
                    aria-label="Clear tray"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeTray}
                  aria-label="Close tray"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-surface cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {entries.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <p className="font-serif text-2xl text-ink">Nothing picked yet.</p>
                <p className="max-w-xs text-sm text-ink-muted">
                  Tap + on any coffee, shake, or plate to build your table list.
                </p>
                <Link
                  href="/menu"
                  onClick={closeTray}
                  className="mt-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-bg"
                >
                  Browse Full Menu
                </Link>
              </div>
            ) : (
              <>
                <ul
                  data-lenis-prevent
                  className="flex-1 space-y-3 overflow-y-auto py-4 pr-1"
                >
                  {entries.map(({ item, qty }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface-elevated/80 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="font-mono text-xs text-ink-muted">
                          ₹{item.price} × {qty} = ₹{item.price * qty}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-line bg-bg px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-ink hover:bg-surface cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center font-mono text-xs font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(item)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-ink cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-line pt-4">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-sm text-ink-muted">
                      Estimated total (Pure Veg)
                    </span>
                    <span className="font-mono text-xl font-semibold text-ink">
                      ₹{totalPrice}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface-elevated py-3 text-xs font-semibold text-ink transition-colors hover:border-accent/50 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-sage" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy List</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent py-3 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>WhatsApp Cafe</span>
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
