import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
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
const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function isGitHubMode(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO
  );
}

function getGitHubConfig() {
  return {
    token: process.env.GITHUB_TOKEN!,
    owner: process.env.GITHUB_OWNER!,
    repo: process.env.GITHUB_REPO!,
    branch: process.env.GITHUB_BRANCH || "main",
  };
}

async function githubFetchContent(repoPath: string): Promise<{
  sha: string;
  content: string;
} | null> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${repoPath}?ref=${branch}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    }
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
  const json = (await res.json()) as { sha: string; content: string };
  return json;
}

async function githubPutFile(
  repoPath: string,
  base64Content: string,
  message: string
): Promise<void> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const existing = await githubFetchContent(repoPath);
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${repoPath}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        content: base64Content,
        branch,
        ...(existing ? { sha: existing.sha } : {}),
      }),
    }
  );
  if (!res.ok) throw new Error(`GitHub write failed (${res.status})`);
}

async function githubDeleteFile(
  repoPath: string,
  message: string
): Promise<void> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const existing = await githubFetchContent(repoPath);
  if (!existing) return;
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${repoPath}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        sha: existing.sha,
        branch,
      }),
    }
  );
  if (!res.ok && res.status !== 404) {
    throw new Error(`GitHub delete failed (${res.status})`);
  }
}

export async function readDbEvents(): Promise<CafeEvent[]> {
  if (isGitHubMode()) {
    try {
      const gh = await githubFetchContent("Db_data.json");
      if (gh) {
        const parsed = JSON.parse(
          Buffer.from(gh.content, "base64").toString("utf8")
        ) as DbSchema;
        if (Array.isArray(parsed.events)) return parsed.events;
      }
    } catch {
      // Fall back to local Db_data.json
    }
  }

  try {
    const raw = await fs.readFile(DB_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as DbSchema;
    if (Array.isArray(parsed.events)) {
      return parsed.events;
    }
  } catch {
    // Initialize Db_data.json on first boot
  }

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

  if (isGitHubMode()) {
    await githubPutFile(
      "Db_data.json",
      Buffer.from(serialized, "utf8").toString("base64"),
      "chore(crm): update Db_data.json events"
    );
    // Best-effort local sync (ignored on read-only serverless filesystems like Vercel)
    try {
      await fs.writeFile(DB_FILE_PATH, serialized, "utf8");
    } catch {
      // Serverless read-only FS — GitHub is the source of truth
    }
    return;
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
 * Deletes an uploaded event image safely (both locally and on GitHub if enabled).
 */
export async function deleteUploadedEventImage(
  imageUrl?: string
): Promise<boolean> {
  const filename = extractUploadedFilename(imageUrl);
  if (!filename) return false;

  const fullPath = path.join(UPLOADS_DIR, filename);
  let deleted = false;

  try {
    await fs.unlink(fullPath);
    deleted = true;
  } catch {
    // File already removed
  }

  if (isGitHubMode()) {
    await githubDeleteFile(
      `uploads/events/${filename}`,
      `chore(crm): delete replaced event image ${filename}`
    );
    deleted = true;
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
      "Only valid JPEG, PNG, or WebP images up to 5 MB are allowed."
    );
  }

  // Step 1: Delete old image FIRST before uploading the new image
  const deletedPrevious = await deleteUploadedEventImage(previousImageUrl);

  // Step 2: Persist the new validated image
  const filename = `event-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${detected.ext}`;

  if (isGitHubMode()) {
    await githubPutFile(
      `uploads/events/${filename}`,
      buffer.toString("base64"),
      `feat(crm): upload event poster ${filename}`
    );
    try {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
    } catch {
      // Serverless read-only FS — GitHub is the source of truth
    }
  } else {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
  }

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
    // Fall back to GitHub repo content when running on serverless hosts
  }

  if (isGitHubMode()) {
    try {
      const gh = await githubFetchContent(`uploads/events/${filename}`);
      if (gh?.content) {
        const buffer = Buffer.from(gh.content.replace(/\n/g, ""), "base64");
        const detected = detectValidatedImageFormat(buffer);
        if (detected) return { buffer, mime: detected.mime };
      }
    } catch {
      return null;
    }
  }

  return null;
}
