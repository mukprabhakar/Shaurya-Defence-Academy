import path from "node:path";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export type VerifiedImageType = {
  ext: "jpg" | "png" | "webp" | "gif" | "avif";
  mime: string;
};

export const UPLOAD_FILENAME_RE = /^[a-z0-9][a-z0-9-]{0,110}\.(jpg|png|webp|gif|avif)$/;

const MIME_BY_EXT: Record<VerifiedImageType["ext"], string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export function getUploadsDir(): string {
  return path.join(process.cwd(), "uploads");
}

/**
 * Inspects file magic bytes to verify an image is a genuine JPG, PNG, WebP, GIF, or AVIF.
 * Rejects SVG, HTML, scripts, and disguised payloads regardless of file extension or MIME header.
 */
export function detectImageType(buffer: Uint8Array): VerifiedImageType | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: "jpg", mime: MIME_BY_EXT.jpg };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: "png", mime: MIME_BY_EXT.png };
  }

  // GIF87a / GIF89a
  const header6 = String.fromCharCode(...buffer.subarray(0, 6));
  if (header6 === "GIF87a" || header6 === "GIF89a") {
    return { ext: "gif", mime: MIME_BY_EXT.gif };
  }

  // WebP: RIFF....WEBP
  const riff = String.fromCharCode(...buffer.subarray(0, 4));
  const webp = String.fromCharCode(...buffer.subarray(8, 12));
  if (riff === "RIFF" && webp === "WEBP") {
    return { ext: "webp", mime: MIME_BY_EXT.webp };
  }

  // AVIF / ISOBMFF: ....ftypavif or ....ftypavis
  const ftyp = String.fromCharCode(...buffer.subarray(4, 12));
  if (ftyp === "ftypavif" || ftyp === "ftypavis") {
    return { ext: "avif", mime: MIME_BY_EXT.avif };
  }

  return null;
}

export function buildSafeUploadFilename(
  originalName: string,
  ext: VerifiedImageType["ext"],
  uniqueSuffix: string,
): string {
  const base = originalName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const safeBase = base || "image";
  const safeSuffix = uniqueSuffix.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12) || "upload";
  return `${safeBase}-${safeSuffix}.${ext}`;
}

export function mimeForUploadFilename(filename: string): string | null {
  const match = UPLOAD_FILENAME_RE.exec(filename);
  if (!match) return null;
  const ext = match[1] as VerifiedImageType["ext"];
  return MIME_BY_EXT[ext] ?? null;
}
