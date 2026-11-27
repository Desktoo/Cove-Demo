"use client";

import { useSyncExternalStore } from "react";

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  sublabel: string;
}

const SERVER_SNAPSHOT: OpenStatus = {
  isOpen: true,
  label: "Daily 12–11 PM",
  sublabel: "Alwar",
};

let cachedMinuteKey = -1;
let cachedSnapshot: OpenStatus = SERVER_SNAPSHOT;

/**
 * The Cove is open daily 12:00 PM – 11:00 PM.
 * Cached by minute so useSyncExternalStore returns a referentially stable object.
 */
export function getCafeOpenStatus(date: Date = new Date()): OpenStatus {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  if (currentMinutes === cachedMinuteKey) {
    return cachedSnapshot;
  }

  const openMinutes = 12 * 60; // 12:00 PM
  const closeMinutes = 23 * 60; // 11:00 PM

  let next: OpenStatus;
  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    const minsLeft = closeMinutes - currentMinutes;
    next =
      minsLeft <= 60
        ? { isOpen: true, label: "Open now", sublabel: `Closes in ${minsLeft}m` }
        : { isOpen: true, label: "Open now", sublabel: "Till 11:00 PM" };
  } else {
    next = { isOpen: false, label: "Opens at 12 PM", sublabel: "Daily 12–11 PM" };
  }

  cachedMinuteKey = currentMinutes;
  cachedSnapshot = next;
  return next;
}

function subscribeMinute(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

export function useCafeOpenStatus(): OpenStatus {
  return useSyncExternalStore(
    subscribeMinute,
    () => getCafeOpenStatus(),
    () => SERVER_SNAPSHOT
  );
}
