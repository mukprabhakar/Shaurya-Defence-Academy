import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSafeUploadFilename,
  detectImageType,
  mimeForUploadFilename,
  UPLOAD_FILENAME_RE,
} from "../lib/uploads";

test("detectImageType verifies supported raster formats by magic bytes", () => {
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual(detectImageType(jpg), { ext: "jpg", mime: "image/jpeg" });

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  assert.deepEqual(detectImageType(png), { ext: "png", mime: "image/png" });

  const gif = Buffer.from("GIF89a000000", "ascii");
  assert.deepEqual(detectImageType(gif), { ext: "gif", mime: "image/gif" });

  const webp = Buffer.from("RIFF1234WEBP", "ascii");
  assert.deepEqual(detectImageType(webp), { ext: "webp", mime: "image/webp" });

  const avif = Buffer.from("\x00\x00\x00\x1cftypavif", "ascii");
  assert.deepEqual(detectImageType(avif), { ext: "avif", mime: "image/avif" });
});

test("detectImageType rejects SVG, HTML, and disguised payloads", () => {
  assert.equal(detectImageType(Buffer.from("<svg><script>alert(1)</script></svg>")), null);
  assert.equal(detectImageType(Buffer.from("<html><body>hi</body></html>")), null);
  assert.equal(detectImageType(new Uint8Array([0x00, 0x01, 0x02])), null);
});

test("buildSafeUploadFilename sanitizes names and forces verified extension", () => {
  const name = buildSafeUploadFilename("../../My Campus Photo!.svg", "jpg", "Ab12Cd34");
  assert.equal(name, "my-campus-photo-ab12cd34.jpg");
  assert.equal(UPLOAD_FILENAME_RE.test(name), true);
  assert.equal(mimeForUploadFilename(name), "image/jpeg");
});

test("UPLOAD_FILENAME_RE and mimeForUploadFilename block path traversal", () => {
  assert.equal(UPLOAD_FILENAME_RE.test("../secret.png"), false);
  assert.equal(UPLOAD_FILENAME_RE.test("foo/bar.png"), false);
  assert.equal(UPLOAD_FILENAME_RE.test("payload.svg"), false);
  assert.equal(mimeForUploadFilename("../secret.png"), null);
});
