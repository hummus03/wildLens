import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

// `next start` only serves files that were in /public at build time, so photos
// uploaded afterwards would 404. next.config.mjs rewrites /uploads/* here.
const UPLOAD_DIR = path.join(process.cwd(), "public/uploads");

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".heic": "image/heic",
  ".heif": "image/heif",
};

export async function GET(
  _request: Request,
  { params }: { params: { file: string } }
) {
  const name = path.basename(params.file);
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!type || name !== params.file) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new NextResponse(data, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
