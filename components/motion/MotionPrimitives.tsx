"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const COVE_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

export const COVE_EASE = [0.22, 1, 0.36, 1] as const;

interface PressableProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
}

export function Pressable({
  children,
  className,
  ...props
}: PressableProps) {
  return (
    <motion.button
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.96 }}
      transition={COVE_SPRING}
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}

interface InteractiveCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
}

export function InteractiveCard({
  children,
  className,
  ...props
}: InteractiveCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={COVE_SPRING}
      className={cn(
        "rounded-3xl border border-line bg-surface-elevated/85 transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
