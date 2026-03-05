import { NextRequest, NextResponse } from "next/server";
import { generateUploadSignature } from "@/lib/cloudinary/upload";

// TODO Phase 3: verify Supabase session before signing

const VALID_FOLDERS = [
  "products",
  "store-logos",
  "store-banners",
  "coa-documents",
] as const;

type ValidFolder = (typeof VALID_FOLDERS)[number];

function isValidFolder(folder: unknown): folder is ValidFolder {
  return VALID_FOLDERS.includes(folder as ValidFolder);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const folder =
    body !== null && typeof body === "object" && "folder" in body
      ? (body as Record<string, unknown>).folder
      : undefined;

  if (!isValidFolder(folder)) {
    return NextResponse.json(
      { error: `Invalid folder. Must be one of: ${VALID_FOLDERS.join(", ")}` },
      { status: 400 },
    );
  }

  const { signature, timestamp, cloudName, apiKey } =
    generateUploadSignature(folder);

  return NextResponse.json({ signature, timestamp, cloudName, apiKey, folder });
}
