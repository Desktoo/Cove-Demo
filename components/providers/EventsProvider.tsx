"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_EVENTS, type CafeEvent } from "@/data/events";
import type { CreateEventPayload } from "@/lib/db-adapter";

interface UploadResult {
  ok: boolean;
  imageUrl?: string;
  deletedPrevious?: boolean;
  error?: string;
}

interface MutationResult {
  ok: boolean;
  error?: string;
}

interface EventsContextValue {
  events: CafeEvent[];
  featuredEvent: CafeEvent | null;
  loading: boolean;
  overlayOpen: boolean;
  activeEventId: string | null;
  openEventOverlay: (eventId?: string) => void;
  closeEventOverlay: () => void;
  selectOverlayEvent: (eventId: string) => void;
  createEvent: (payload: CreateEventPayload) => Promise<MutationResult>;
  deleteEvent: (id: string) => Promise<MutationResult>;
  setFeaturedEvent: (
    id: string,
    featured?: boolean
  ) => Promise<MutationResult>;
  updateEventImage: (id: string, imageUrl: string) => Promise<MutationResult>;
  uploadEventImage: (
    file: File,
    previousImageUrl?: string
  ) => Promise<UploadResult>;
  refreshEvents: () => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CafeEvent[]>(DEFAULT_EVENTS);
  const [loading, setLoading] = useState(true);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [activeEventId, setActiveEventId] = useState<string | null>(null);

  const refreshEvents = useCallback(async () => {
    try {
      const res = await fetch("/api/events", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { events?: CafeEvent[] };
      if (Array.isArray(data.events)) {
        setEvents(data.events);
      }
    } catch {
      // Keep defaults gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/events", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { events?: CafeEvent[] } | null) => {
        if (!active) return;
        if (data && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featuredEvent = useMemo(() => {
    if (events.length === 0) return null;
    return events.find((e) => e.featured) ?? events[0];
  }, [events]);

  const openEventOverlay = useCallback(
    (eventId?: string) => {
      const targetId = eventId ?? featuredEvent?.id ?? events[0]?.id ?? null;
      setActiveEventId(targetId);
      setOverlayOpen(true);
    },
    [featuredEvent, events]
  );

  const closeEventOverlay = useCallback(() => setOverlayOpen(false), []);
  const selectOverlayEvent = useCallback((id: string) => setActiveEventId(id), []);

  const createEvent = useCallback(async (payload: CreateEventPayload) => {
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        events?: CafeEvent[];
        error?: string;
      };
      if (!res.ok) return { ok: false, error: data.error || "Unauthorized" };
      if (Array.isArray(data.events)) {
        setEvents(data.events);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error" };
    }
  }, []);

  const deleteEvent = useCallback(async (id: string): Promise<MutationResult> => {
    try {
      const res = await fetch(`/api/events?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as {
        events?: CafeEvent[];
        error?: string;
      };
      if (!res.ok) {
        return { ok: false, error: data.error || `Delete failed (${res.status})` };
      }
      if (Array.isArray(data.events)) {
        setEvents(data.events);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error while deleting event." };
    }
  }, []);

  const setFeaturedEvent = useCallback(
    async (id: string, featured = true): Promise<MutationResult> => {
      try {
        const res = await fetch("/api/events", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, featured }),
        });
        const data = (await res.json()) as {
          events?: CafeEvent[];
          error?: string;
        };
        if (!res.ok) {
          return {
            ok: false,
            error: data.error || `Update failed (${res.status})`,
          };
        }
        if (Array.isArray(data.events)) {
          setEvents(data.events);
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error while updating pin state." };
      }
    },
    []
  );

  const updateEventImage = useCallback(
    async (id: string, image: string): Promise<MutationResult> => {
      try {
        const res = await fetch("/api/events", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, image }),
        });
        const data = (await res.json()) as {
          events?: CafeEvent[];
          error?: string;
        };
        if (!res.ok) {
          return {
            ok: false,
            error: data.error || `Image update failed (${res.status})`,
          };
        }
        if (Array.isArray(data.events)) {
          setEvents(data.events);
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error while updating image." };
      }
    },
    []
  );

  const uploadEventImage = useCallback(
    async (file: File, previousImageUrl?: string): Promise<UploadResult> => {
      try {
        const fd = new FormData();
        fd.append("file", file);
        if (previousImageUrl) {
          fd.append("previousImageUrl", previousImageUrl);
        }
        const res = await fetch("/api/events/upload", {
          method: "POST",
          body: fd,
        });
        const data = (await res.json()) as {
          imageUrl?: string;
          deletedPrevious?: boolean;
          error?: string;
        };
        if (!res.ok || !data.imageUrl) {
          return { ok: false, error: data.error || "Upload failed." };
        }
        return {
          ok: true,
          imageUrl: data.imageUrl,
          deletedPrevious: data.deletedPrevious,
        };
      } catch {
        return { ok: false, error: "Upload network error." };
      }
    },
    []
  );

  return (
    <EventsContext.Provider
      value={{
        events,
        featuredEvent,
        loading,
        overlayOpen,
        activeEventId,
        openEventOverlay,
        closeEventOverlay,
        selectOverlayEvent,
        createEvent,
        deleteEvent,
        setFeaturedEvent,
        updateEventImage,
        uploadEventImage,
        refreshEvents,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) {
    throw new Error("useEvents must be used within EventsProvider");
  }
  return ctx;
}
