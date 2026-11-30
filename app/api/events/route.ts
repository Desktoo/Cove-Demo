import { NextResponse, connection } from "next/server";
import { requireAdminApiAuth } from "@/lib/auth";
import {
  buildNewEvent,
  deleteUploadedEventImage,
  readDbEvents,
  writeDbEvents,
  type CreateEventPayload,
} from "@/lib/db-adapter";

/** Public read-only endpoint for customer Home page & overlay. */
export async function GET() {
  await connection();
  const events = await readDbEvents();
  return NextResponse.json(
    { events },
    { headers: { "Cache-Control": "no-store" } }
  );
}

/** Protected Owner-Only endpoint: create event in Db_data.json. */
export async function POST(request: Request) {
  const session = await requireAdminApiAuth(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Owner sign-in required." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<CreateEventPayload>;
    if (!body.title?.trim() || !body.dateLabel?.trim()) {
      return NextResponse.json(
        { error: "Title and date are required." },
        { status: 400 }
      );
    }

    const existing = await readDbEvents();
    const created = buildNewEvent({
      title: body.title,
      dateLabel: body.dateLabel,
      timeLabel: body.timeLabel || "6:30 PM onwards",
      space: body.space || "Aravali Hills Rooftop",
      entry: body.entry || "Free Entry",
      description:
        body.description ||
        "Join us at The Cove for specialty brews and warm evening vibes.",
      image: body.image,
      featured: body.featured ?? true,
      collabName: body.collabName,
      collabWebsiteUrl: body.collabWebsiteUrl,
      collabNote: body.collabNote,
    });

    const nextEvents = created.featured
      ? [created, ...existing.map((e) => ({ ...e, featured: false }))]
      : [created, ...existing];

    await writeDbEvents(nextEvents);
    return NextResponse.json(
      { event: created, events: nextEvents },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/events POST]", err);
    const message =
      err instanceof Error
        ? err.message
        : "Could not save event to storage.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Protected Owner-Only endpoint: pin/update event in Db_data.json. */
export async function PATCH(request: Request) {
  const session = await requireAdminApiAuth(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Owner sign-in required." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      featured?: boolean;
      image?: string;
    };
    if (!body.id) {
      return NextResponse.json(
        { error: "Event id is required." },
        { status: 400 }
      );
    }

    const existing = await readDbEvents();
    const nextEvents = existing.map((e) => {
      if (e.id === body.id) {
        return {
          ...e,
          ...(typeof body.featured === "boolean"
            ? { featured: body.featured }
            : {}),
          ...(typeof body.image === "string" ? { image: body.image } : {}),
        };
      }
      return body.featured ? { ...e, featured: false } : e;
    });

    await writeDbEvents(nextEvents);
    return NextResponse.json({ events: nextEvents });
  } catch (err) {
    console.error("[api/events PATCH]", err);
    const message =
      err instanceof Error ? err.message : "Could not update event.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Protected Owner-Only endpoint: delete event & clean up its uploaded image. */
export async function DELETE(request: Request) {
  const session = await requireAdminApiAuth(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Owner sign-in required." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Missing event id." },
        { status: 400 }
      );
    }

    const existing = await readDbEvents();
    const target = existing.find((e) => e.id === id);
    if (target?.image) {
      await deleteUploadedEventImage(target.image);
    }

    const remaining = existing.filter((e) => e.id !== id);
    if (remaining.length > 0 && !remaining.some((e) => e.featured)) {
      remaining[0] = { ...remaining[0], featured: true };
    }

    await writeDbEvents(remaining);
    return NextResponse.json({ events: remaining });
  } catch (err) {
    console.error("[api/events DELETE]", err);
    const message =
      err instanceof Error ? err.message : "Could not delete event.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
