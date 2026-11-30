import { NextResponse } from "next/server";
import { requireAdminApiAuth } from "@/lib/auth";
import { replaceEventImage } from "@/lib/db-adapter";

/**
 * Protected Owner-Only image upload route.
 * STRICT ORDER: Deletes previous uploaded image FIRST, then uploads new validated image.
 */
export async function POST(request: Request) {
  const session = await requireAdminApiAuth(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Owner sign-in required." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const previousImageUrl = formData.get("previousImageUrl");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await replaceEventImage(
      buffer,
      typeof previousImageUrl === "string" ? previousImageUrl : undefined
    );

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("[api/events/upload POST]", err);
    const message =
      err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
