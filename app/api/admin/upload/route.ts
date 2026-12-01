import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import {
  buildSafeUploadFilename,
  detectImageType,
  getUploadsDir,
  MAX_UPLOAD_BYTES,
} from "@/lib/uploads";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = getSession();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Sign in to upload images." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid upload payload." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "Select an image file to upload." },
      { status: 400 },
    );
  }

  if (file.size <= 0) {
    return NextResponse.json(
      { ok: false, error: "The selected file is empty." },
      { status: 400 },
    );
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image must be 5 MB or smaller." },
      { status: 413 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectImageType(buffer);
  if (!detected) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unsupported image format. Upload a JPG, PNG, WebP, GIF, or AVIF image.",
      },
      { status: 415 },
    );
  }

  const uploadsDir = getUploadsDir();
  await mkdir(uploadsDir, { recursive: true });

  const filename = buildSafeUploadFilename(file.name, detected.ext, randomUUID().slice(0, 8));
  const targetPath = path.join(uploadsDir, filename);

  await writeFile(targetPath, buffer);

  return NextResponse.json(
    {
      ok: true,
      url: `/api/uploads/${filename}`,
      filename,
      size: file.size,
      mime: detected.mime,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
