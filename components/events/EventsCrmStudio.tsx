"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Handshake,
  ImagePlus,
  LogOut,
  Pin,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { EVENT_COVER_PRESETS, EVENT_SPACE_OPTIONS } from "@/data/events";
import { useEvents } from "@/components/providers/EventsProvider";
import { CoveLogo } from "@/components/ui/CoveLogo";
import { Badge } from "@/components/ui/Badge";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

export function EventsCrmStudio() {
  const {
    events,
    createEvent,
    deleteEvent,
    setFeaturedEvent,
    updateEventImage,
    uploadEventImage,
    openEventOverlay,
  } = useEvents();

  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Simple Event Form
  const [title, setTitle] = useState("");
  const [dateLabel, setDateLabel] = useState("");
  const [timeLabel, setTimeLabel] = useState("6:30 PM – 9:30 PM");
  const [space, setSpace] = useState<string>(EVENT_SPACE_OPTIONS[0]);
  const [entry, setEntry] = useState("Free Entry");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string>(EVENT_COVER_PRESETS[0].src);
  const [featured, setFeatured] = useState(true);
  const [hasCollab, setHasCollab] = useState(false);
  const [collabName, setCollabName] = useState("");
  const [collabWebsiteUrl, setCollabWebsiteUrl] = useState("");

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [mutatingId, setMutatingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data: { authenticated?: boolean }) => {
        if (!active) return;
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setAuthChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Invalid username or password.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      setShowPassword(false);
    } catch {
      setAuthError("Unable to sign in right now.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const handleFormImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");

    const res = await uploadEventImage(file, image);
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";

    if (!res.ok || !res.imageUrl) {
      setUploadError(res.error || "Could not upload image.");
      return;
    }
    setImage(res.imageUrl);
  };

  const handleReplaceExistingImage = async (
    eventId: string,
    oldImageUrl: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setActionError("");
    setReplacingId(eventId);
    const up = await uploadEventImage(file, oldImageUrl);
    if (!up.ok || !up.imageUrl) {
      setActionError(up.error || "Could not upload replacement image.");
      setReplacingId(null);
      return;
    }
    const res = await updateEventImage(eventId, up.imageUrl);
    if (!res.ok) {
      setActionError(res.error || "Could not update event image.");
    }
    setReplacingId(null);
  };

  const handleTogglePin = async (eventId: string, currentlyFeatured: boolean) => {
    setActionError("");
    setMutatingId(eventId);
    const res = await setFeaturedEvent(eventId, !currentlyFeatured);
    if (!res.ok) {
      setActionError(res.error || "Could not update pin state.");
    }
    setMutatingId(null);
  };

  const handleDelete = async (eventId: string) => {
    setActionError("");
    setMutatingId(eventId);
    const res = await deleteEvent(eventId);
    if (!res.ok) {
      setActionError(res.error || "Could not delete event.");
    }
    setMutatingId(null);
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dateLabel.trim()) return;
    setActionError("");
    setSaving(true);

    const res = await createEvent({
      title,
      dateLabel,
      timeLabel,
      space,
      entry,
      description:
        description.trim() ||
        "Hosted at The Cove — warm pours and easy Alwar evenings.",
      image,
      featured,
      collabName: hasCollab ? collabName : undefined,
      collabWebsiteUrl: hasCollab ? collabWebsiteUrl : undefined,
    });

    setSaving(false);
    if (!res.ok) {
      setActionError(res.error || "Could not publish event.");
      return;
    }
    setTitle("");
    setDateLabel("");
    setDescription("");
    setCollabName("");
    setCollabWebsiteUrl("");
    setImage(EVENT_COVER_PRESETS[0].src);
    setHasCollab(false);
    setSavedOk(true);
    setTimeout(() => setSavedOk(false), 2400);
  };

  if (!authChecked) {
    return (
      <section className="flex min-h-screen items-center justify-center px-4">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-sage border-t-transparent" />
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="flex min-h-screen items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-[2rem] border border-line bg-surface-elevated/95 p-6 shadow-xl sm:p-7"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <CoveLogo className="h-9 w-9" />
              <span className="font-serif text-2xl text-ink">the cove.</span>
            </div>
            <ThemeToggle className="h-9 w-9" />
          </div>

          <h1 className="mt-6 font-serif text-3xl text-ink">Admin Login</h1>

          <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
            <input
              required
              autoComplete="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              aria-label="Username"
              className="h-11 w-full rounded-2xl border border-line bg-bg px-4 text-sm text-ink focus:border-sage focus:outline-none"
            />

            <div className="relative">
              <input
                required
                autoComplete="current-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                aria-label="Password"
                className="h-11 w-full rounded-2xl border border-line bg-bg pl-4 pr-11 text-sm text-ink focus:border-sage focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                title={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-ink cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {authError && (
              <p className="rounded-xl border border-accent/30 bg-accent-soft px-3 py-2 text-xs font-medium text-accent">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="h-11 w-full rounded-full bg-sage text-sm font-semibold text-sage-ink transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Minimal Studio Top Bar (no customer navbar) */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <div className="flex items-center gap-3">
          <CoveLogo className="h-9 w-9" />
          <div>
            <h1 className="font-serif text-3xl leading-none text-ink">
              Events
            </h1>
            <p className="mt-0.5 text-xs text-ink-muted">the cove. studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3.5 text-xs font-semibold text-ink hover:border-sage/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Site</span>
          </Link>

          <button
            type="button"
            onClick={() => openEventOverlay()}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3.5 text-xs font-semibold text-ink hover:border-sage/50 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5 text-sage" />
            <span>Preview</span>
          </button>

          <ThemeToggle className="h-9 w-9" />

          <button
            type="button"
            onClick={() => void handleLogout()}
            aria-label="Sign out"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3.5 text-xs font-semibold text-ink-muted hover:border-accent/50 hover:text-accent cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent-soft px-4 py-3 text-xs font-medium text-accent"
        >
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError("")}
            className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold hover:bg-accent/15 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Add Event Form */}
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-[2rem] border border-line bg-surface-elevated/95 p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-ink">Add Event</h2>
            {savedOk && (
              <Badge tone="sage">
                <Check className="h-3 w-3" />
                Live
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event title *"
              className="h-11 rounded-2xl border border-line bg-bg px-4 text-sm text-ink focus:border-sage focus:outline-none sm:col-span-2"
            />

            <input
              required
              type="text"
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              placeholder="Date (e.g. Sun, 21 Dec) *"
              className="h-11 rounded-2xl border border-line bg-bg px-4 text-sm text-ink focus:border-sage focus:outline-none"
            />

            <input
              type="text"
              value={timeLabel}
              onChange={(e) => setTimeLabel(e.target.value)}
              placeholder="Time (e.g. 6:30 PM – 9:30 PM)"
              className="h-11 rounded-2xl border border-line bg-bg px-4 text-sm text-ink focus:border-sage focus:outline-none"
            />

            <select
              value={space}
              onChange={(e) => setSpace(e.target.value)}
              className="h-11 rounded-2xl border border-line bg-bg px-3.5 text-sm text-ink focus:border-sage focus:outline-none"
            >
              {EVENT_SPACE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              placeholder="Entry (e.g. Free Entry)"
              className="h-11 rounded-2xl border border-line bg-bg px-4 text-sm text-ink focus:border-sage focus:outline-none"
            />

            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              className="rounded-2xl border border-line bg-bg px-4 py-3 text-sm text-ink focus:border-sage focus:outline-none sm:col-span-2"
            />
          </div>

          {/* Photo Picker & Upload */}
          <div className="space-y-3 rounded-2xl border border-line bg-bg/70 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-line">
                  <Image
                    src={image}
                    alt="Selected cover"
                    fill
                    sizes="40px"
                    className="object-cover"
                    unoptimized={
                      image.startsWith("http") ||
                      image.startsWith("/api/uploads/")
                    }
                  />
                </div>
                <span className="text-xs font-semibold text-ink">
                  Event Photo
                </span>
              </div>

              <label className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-bg transition-colors hover:bg-sage hover:text-sage-ink cursor-pointer">
                <ImagePlus className="h-3.5 w-3.5" />
                <span>{uploading ? "Uploading..." : "Upload Photo"}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => void handleFormImageUpload(e)}
                  className="hidden"
                />
              </label>
            </div>

            {uploadError && (
              <p className="text-xs text-accent">{uploadError}</p>
            )}

            <div className="grid grid-cols-5 gap-2">
              {EVENT_COVER_PRESETS.map((preset) => (
                <button
                  key={preset.src}
                  type="button"
                  onClick={() => setImage(preset.src)}
                  className={cn(
                    "relative aspect-square overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                    image === preset.src
                      ? "border-sage"
                      : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={preset.src}
                    alt={preset.label}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Optional Collab Partner */}
          <div className="rounded-2xl border border-line bg-bg/70 p-3.5">
            <label className="flex items-center justify-between text-xs font-semibold text-ink cursor-pointer">
              <span className="inline-flex items-center gap-2">
                <Handshake className="h-4 w-4 text-accent" />
                Collab Partner
              </span>
              <input
                type="checkbox"
                checked={hasCollab}
                onChange={(e) => setHasCollab(e.target.checked)}
                className="h-4 w-4 accent-sage cursor-pointer"
              />
            </label>

            {hasCollab && (
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={collabName}
                  onChange={(e) => setCollabName(e.target.value)}
                  placeholder="Partner name"
                  className="h-10 rounded-xl border border-line bg-surface-elevated px-3.5 text-sm text-ink focus:border-sage focus:outline-none"
                />
                <input
                  type="text"
                  value={collabWebsiteUrl}
                  onChange={(e) => setCollabWebsiteUrl(e.target.value)}
                  placeholder="Partner website URL"
                  className="h-10 rounded-xl border border-line bg-surface-elevated px-3.5 text-sm text-ink focus:border-sage focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-sage cursor-pointer"
              />
              <span>Show first</span>
            </label>

            <button
              type="submit"
              disabled={saving || uploading}
              className="rounded-full bg-sage px-6 py-2.5 text-sm font-semibold text-sage-ink transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Publishing..." : "Publish Event"}
            </button>
          </div>
        </form>

        {/* Hosted Events List */}
        <div className="rounded-[2rem] border border-line bg-surface-elevated/95 p-5 sm:p-6 lg:col-span-5">
          <h2 className="mb-4 font-serif text-2xl text-ink">
            Upcoming ({events.length})
          </h2>

          <div className="space-y-3">
            {events.map((evt) => (
              <div
                key={evt.id}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-3 transition-colors",
                  evt.featured
                    ? "border-sage/45 bg-sage-soft/40"
                    : "border-line bg-bg/75"
                )}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line">
                  <Image
                    src={evt.image}
                    alt={evt.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                    unoptimized={
                      evt.image.startsWith("http") ||
                      evt.image.startsWith("/api/uploads/")
                    }
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">
                    {evt.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-ink-muted">
                    {evt.dateLabel} · {evt.timeLabel}
                  </p>
                  {evt.collab && (
                    <p className="truncate text-[11px] text-accent">
                      with {evt.collab.name}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <label
                    title="Replace photo"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink-muted hover:text-sage cursor-pointer"
                  >
                    <RefreshCw
                      className={cn(
                        "h-3.5 w-3.5",
                        replacingId === evt.id && "animate-spin text-sage"
                      )}
                    />
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) =>
                        void handleReplaceExistingImage(evt.id, evt.image, e)
                      }
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    disabled={mutatingId === evt.id}
                    onClick={() =>
                      void handleTogglePin(evt.id, Boolean(evt.featured))
                    }
                    title={evt.featured ? "Unpin event" : "Pin event (show first)"}
                    aria-label={evt.featured ? "Unpin event" : "Pin event"}
                    aria-pressed={Boolean(evt.featured)}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer disabled:opacity-50",
                      evt.featured
                        ? "border-sage bg-sage text-sage-ink"
                        : "border-line bg-surface-elevated text-ink-muted hover:text-sage"
                    )}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={mutatingId === evt.id}
                    onClick={() => void handleDelete(evt.id)}
                    title="Delete event"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink-muted hover:text-accent cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
