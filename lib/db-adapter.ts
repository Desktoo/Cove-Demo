import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { BlobAccessError, del, get, put } from "@vercel/blob";
import {
  DEFAULT_EVENTS,
  normalizeExternalUrl,
  type CafeEvent,
} from "@/data/events";

export interface DbSchema {
  version: number;
  updatedAt: string;
  events: CafeEvent[];
}

export interface CreateEventPayload {
  title: string;
  dateLabel: string;
  timeLabel: string;
  space: string;
  entry: string;
  description: string;
  image?: string;
  featured?: boolean;
  collabName?: string;
  collabWebsiteUrl?: string;
  collabNote?: string;
}

const DB_FILE_PATH = path.join(process.cwd(), "Db_data.json");
const UPLOADS_DIR = path.join(process.cwd(), "uploads", "events");
const BLOB_DB_PATH = "cove/Db_data.json";
const BLOB_IMAGES_PREFIX = "cove/events";
const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB (safely under Vercel's 4.5 MB body limit)

let detectedBlobAccess: "public" | "private" | null = null;

function isBlobMode(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getInitialBlobAccess(): "public" | "private" {
  if (process.env.BLOB_ACCESS === "private") return "private";
  if (process.env.BLOB_ACCESS === "public") return "public";
  return detectedBlobAccess ?? "public";
}

function shouldFlipBlobAccess(err: unknown): boolean {
  if (err instanceof BlobAccessError) return true;
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes("private store") ||
    msg.includes("public store") ||
    msg.includes("cannot use public access") ||
    msg.includes("cannot use private access")
  );
}

/**
 * Runs a Vercel Blob operation and automatically flips between "public" and
 * "private" store access if the store was created with the opposite mode.
 */
async function runWithBlobAccess<T>(
  operation: (access: "public" | "private") => Promise<T>
): Promise<{ result: T; access: "public" | "private" }> {
  const first = getInitialBlobAccess();
  try {
    const result = await operation(first);
    detectedBlobAccess = first;
    return { result, access: first };
  } catch (err) {
    if (!process.env.BLOB_ACCESS && shouldFlipBlobAccess(err)) {
      const fallback: "public" | "private" =
        first === "public" ? "private" : "public";
      const result = await operation(fallback);
      detectedBlobAccess = fallback;
      return { result, access: fallback };
    }
    throw err;
  }
}

function isVercelBlobUrl(imageUrl?: string): boolean {
  if (!imageUrl) return false;
  try {
    const parsed = new URL(imageUrl);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}

async function readLocalDbEvents(): Promise<CafeEvent[] | null> {
  try {
    const raw = await fs.readFile(DB_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as DbSchema;
    if (Array.isArray(parsed.events)) {
      return parsed.events;
    }
  } catch {
    // Local file missing or unreadable
  }
  return null;
}

export async function readDbEvents(): Promise<CafeEvent[]> {
  if (isBlobMode()) {
    try {
      const { result: res } = await runWithBlobAccess((access) =>
        get(BLOB_DB_PATH, { access, useCache: false })
      );
      if (res && res.statusCode === 200 && res.stream) {
        const raw = await new Response(res.stream).text();
        const parsed = JSON.parse(raw) as DbSchema;
        if (Array.isArray(parsed.events)) {
          return parsed.events;
        }
      }
    } catch (err) {
      console.error("[db-adapter] Failed reading events from Vercel Blob:", err);
      // Fall back to local Db_data.json if Blob is unavailable or unseeded
    }

    // First boot on Blob: seed from bundled Db_data.json (or DEFAULT_EVENTS)
    const seed = (await readLocalDbEvents()) ?? DEFAULT_EVENTS;
    try {
      await writeDbEvents(seed);
    } catch (err) {
      console.error("[db-adapter] Failed seeding Vercel Blob:", err);
    }
    return seed;
  }

  const local = await readLocalDbEvents();
  if (local) return local;

  await writeDbEvents(DEFAULT_EVENTS);
  return DEFAULT_EVENTS;
}

export async function writeDbEvents(events: CafeEvent[]): Promise<void> {
  const payload: DbSchema = {
    version: 1,
    updatedAt: new Date().toISOString(),
    events,
  };
  const serialized = JSON.stringify(payload, null, 2);

  if (isBlobMode()) {
    await runWithBlobAccess((access) =>
      put(BLOB_DB_PATH, serialized, {
        access,
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
        cacheControlMaxAge: 60,
      })
    );
    // Best-effort local sync (ignored on read-only serverless filesystems like Vercel)
    try {
      await fs.writeFile(DB_FILE_PATH, serialized, "utf8");
    } catch {
      // Serverless read-only FS — Vercel Blob is the source of truth
    }
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is not configured for this Vercel environment. Connect your Vercel Blob store to Production and redeploy."
    );
  }

  await fs.writeFile(DB_FILE_PATH, serialized, "utf8");
}

export function buildNewEvent(payload: CreateEventPayload): CafeEvent {
  const collabName = payload.collabName?.trim();
  const collabUrl = payload.collabWebsiteUrl
    ? normalizeExternalUrl(payload.collabWebsiteUrl)
    : "";

  return {
    id: `evt-${Date.now().toString(36)}-${crypto.randomBytes(3).toString("hex")}`,
    title: payload.title.trim(),
    dateLabel: payload.dateLabel.trim(),
    timeLabel: payload.timeLabel.trim(),
    space: payload.space.trim() || "Aravali Hills Rooftop",
    entry: payload.entry.trim() || "Free Entry",
    description: payload.description.trim(),
    image: payload.image?.trim() || "/images/cove-rooftop-hills.jpg",
    featured: Boolean(payload.featured),
    collab:
      collabName && collabUrl
        ? {
            name: collabName,
            websiteUrl: collabUrl,
            note: payload.collabNote?.trim() || "Collab Partner",
          }
        : undefined,
    createdAt: new Date().toISOString(),
  };
}

/** Validates image magic bytes (JPEG, PNG, WebP only — blocks SVG/HTML/script uploads). */
export function detectValidatedImageFormat(
  buffer: Buffer
): { ext: "jpg" | "png" | "webp"; mime: string } | null {
  if (buffer.length < 12 || buffer.length > MAX_IMAGE_BYTES) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { ext: "png", mime: "image/png" };
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { ext: "webp", mime: "image/webp" };
  }
  return null;
}

export function extractUploadedFilename(imageUrl?: string): string | null {
  if (!imageUrl || !imageUrl.startsWith("/api/uploads/")) return null;
  const filename = imageUrl.slice("/api/uploads/".length);
  if (!SAFE_FILENAME_RE.test(filename) || filename.includes("..")) return null;
  return filename;
}

/**
 * Deletes an uploaded event image safely (from Vercel Blob and/or local disk).
 */
export async function deleteUploadedEventImage(
  imageUrl?: string
): Promise<boolean> {
  if (!imageUrl) return false;

  // Delete public Vercel Blob URL directly
  if (isBlobMode() && isVercelBlobUrl(imageUrl)) {
    try {
      await del(imageUrl);
      return true;
    } catch {
      return false;
    }
  }

  const filename = extractUploadedFilename(imageUrl);
  if (!filename) return false;

  const fullPath = path.join(UPLOADS_DIR, filename);
  let deleted = false;

  try {
    await fs.unlink(fullPath);
    deleted = true;
  } catch {
    // File already removed or not stored locally
  }

  // Delete private Vercel Blob image if stored under proxy pathname
  if (isBlobMode()) {
    try {
      await del(`${BLOB_IMAGES_PREFIX}/${filename}`);
      deleted = true;
    } catch {
      // Not present in Blob
    }
  }

  return deleted;
}

/**
 * STRICT ORDER: Deletes old uploaded image FIRST, then uploads & persists the new one.
 */
export async function replaceEventImage(
  buffer: Buffer,
  previousImageUrl?: string
): Promise<{
  imageUrl: string;
  deletedPrevious: boolean;
  filename: string;
}> {
  const detected = detectValidatedImageFormat(buffer);
  if (!detected) {
    throw new Error(
      "Only valid JPEG, PNG, or WebP images up to 4 MB are allowed."
    );
  }

  // Step 1: Delete old image FIRST before uploading the new image
  const deletedPrevious = await deleteUploadedEventImage(previousImageUrl);

  // Step 2: Persist the new validated image
  const filename = `event-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${detected.ext}`;

  if (isBlobMode()) {
    const { result: blob, access } = await runWithBlobAccess((mode) =>
      put(`${BLOB_IMAGES_PREFIX}/${filename}`, buffer, {
        access: mode,
        contentType: detected.mime,
        addRandomSuffix: mode === "public",
        allowOverwrite: mode === "private",
      })
    );

    return {
      imageUrl: access === "public" ? blob.url : `/api/uploads/${filename}`,
      deletedPrevious,
      filename,
    };
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is not configured for this Vercel environment. Connect your Vercel Blob store to Production and redeploy."
    );
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);

  return {
    imageUrl: `/api/uploads/${filename}`,
    deletedPrevious,
    filename,
  };
}

export async function readUploadedEventImage(
  filename: string
): Promise<{ buffer: Buffer; mime: string } | null> {
  if (!SAFE_FILENAME_RE.test(filename) || filename.includes("..")) {
    return null;
  }

  const fullPath = path.join(UPLOADS_DIR, filename);
  try {
    const buffer = await fs.readFile(fullPath);
    const detected = detectValidatedImageFormat(buffer);
    if (detected) return { buffer, mime: detected.mime };
  } catch {
    // Fall back to Vercel Blob when running on serverless hosts
  }

  if (isBlobMode()) {
    try {
      const { result: res } = await runWithBlobAccess((access) =>
        get(`${BLOB_IMAGES_PREFIX}/${filename}`, { access })
      );
      if (res && res.statusCode === 200 && res.stream) {
        const buffer = Buffer.from(await new Response(res.stream).arrayBuffer());
        const detected = detectValidatedImageFormat(buffer);
        if (detected) return { buffer, mime: detected.mime };
      }
    } catch (err) {
      console.error("[db-adapter] Failed reading image from Vercel Blob:", err);
      return null;
    }
  }

  return null;
}
