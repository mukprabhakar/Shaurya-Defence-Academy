"use client";

import { useRef, useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";

const inputClass =
  "h-11 w-full rounded-lg border border-ink/15 bg-white px-3.5 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-olive";

export function ImageFieldInput({
  id,
  name,
  defaultValue,
  placeholder,
  describedBy,
}: {
  id: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  describedBy?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [previewError, setPreviewError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setPreviewError(false);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const rawText = await response.text();
      let data: { ok?: boolean; url?: string; error?: string } = {};
      try {
        data = JSON.parse(rawText) as { ok?: boolean; url?: string; error?: string };
      } catch {
        data = {};
      }

      if (!response.ok || !data.ok || !data.url) {
        const fallback =
          response.status === 413
            ? "Image exceeds the server upload size limit (max 5 MB)."
            : `Upload failed (HTTP ${response.status}). Try a JPG, PNG, WebP, GIF, or AVIF image.`;
        setError(data.error ?? fallback);
        return;
      }

      setValue(data.url);
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          id={id}
          name={name}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError("");
            if (previewError) setPreviewError(false);
          }}
          placeholder={placeholder ?? "/images/... or upload a file"}
          aria-describedby={describedBy}
          className={inputClass}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-olive/35 bg-olive/10 px-4 text-[12.5px] font-semibold text-olive transition hover:bg-olive hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Uploading…
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload image
            </>
          )}
        </button>
      </div>

      {error ? (
        <p className="mt-1.5 text-[12px] font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      {value ? (
        <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-paper p-2">
          <div className="flex min-w-0 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt=""
              onLoad={() => setPreviewError(false)}
              onError={() => setPreviewError(true)}
              className="h-14 w-14 shrink-0 rounded-md border border-ink/10 bg-white object-cover object-top"
            />
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] text-ink/50">{value}</p>
              {previewError ? (
                <p className="mt-0.5 text-[11px] font-medium text-amber-700">
                  Preview failed to load. Check the URL or upload an image file.
                </p>
              ) : null}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setValue("");
              setError("");
              setPreviewError(false);
            }}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-ink/12 bg-white px-2.5 text-[11px] font-medium text-ink/60 transition hover:border-red-700/30 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        </div>
      ) : null}
    </div>
  );
}
