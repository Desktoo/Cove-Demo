"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? "Switch to botanical mist light mode" : "Switch to deep forest mode"}
      title={isDark ? "Botanical mist light mode" : "Deep cove forest mode"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-elevated/90 text-ink shadow-xs transition-colors hover:border-accent/50 cursor-pointer",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted ? (
          <motion.span
            key={theme}
            initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-accent" />
            ) : (
              <Moon className="h-4 w-4 text-current" />
            )}
          </motion.span>
        ) : (
          <span className="h-4 w-4 rounded-full bg-accent/30" />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
