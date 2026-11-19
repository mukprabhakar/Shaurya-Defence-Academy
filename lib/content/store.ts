import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { defaults } from "./defaults";
import type {
  CollectionId,
  Enquiry,
  EnquiryStatus,
  SiteContent,
} from "./types";

/**
 * File-backed content store.
 *
 * The admin panel writes to `data/content.json`; public pages read from it on
 * every request. Writes are serialised through a promise chain and committed
 * with a temporary file + rename so a half-written file is never served.
 *
 * This is intentionally dependency-free. It is suited to a single long-running
 * Node process (local or a VPS/PM2 deploy). A serverless host with an ephemeral
 * filesystem needs a database behind these same functions.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "content.json");

let lock: Promise<unknown> = Promise.resolve();

function normalize(raw: Partial<SiteContent>): SiteContent {
  return {
    leadership: Array.isArray(raw.leadership) ? raw.leadership : defaults.leadership,
    team: Array.isArray(raw.team) ? raw.team : defaults.team,
    gallery: Array.isArray(raw.gallery) ? raw.gallery : defaults.gallery,
    results: Array.isArray(raw.results) ? raw.results : defaults.results,
    facilities: Array.isArray(raw.facilities) ? raw.facilities : defaults.facilities,
    blog: Array.isArray(raw.blog) ? raw.blog : defaults.blog,
    news: Array.isArray(raw.news) ? raw.news : defaults.news,
    enquiries: Array.isArray(raw.enquiries) ? raw.enquiries : defaults.enquiries,
  };
}

async function readFile(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return normalize(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return structuredClone(defaults);
  }
}

async function writeFile(content: SiteContent) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const temporary = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(content, null, 2), "utf8");
  await fs.rename(temporary, FILE);
}

/** Reads the current content, falling back to the seed when no file exists. */
export async function readContent(): Promise<SiteContent> {
  return readFile();
}

/** Serialises a read-modify-write cycle so concurrent saves cannot overwrite. */
export async function updateContent(
  mutate: (content: SiteContent) => void,
): Promise<SiteContent> {
  const run = lock
    .catch(() => undefined)
    .then(async () => {
      const content = await readFile();
      mutate(content);
      await writeFile(content);
      return content;
    });

  lock = run.catch(() => undefined);
  return run;
}

export const isCollection = (value: string): value is CollectionId =>
  ["leadership", "team", "gallery", "results", "facilities", "blog", "news"].includes(
    value,
  );

export function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function addEnquiry(
  input: Omit<Enquiry, "id" | "createdAt" | "status">,
): Promise<string> {
  const id = randomUUID();
  await updateContent((content) => {
    content.enquiries.unshift({
      ...input,
      id,
      createdAt: new Date().toISOString(),
      status: "NEW",
    });
  });
  return id;
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus) {
  await updateContent((content) => {
    const record = content.enquiries.find((item) => item.id === id);
    if (record) record.status = status;
  });
}

export async function deleteEnquiry(id: string) {
  await updateContent((content) => {
    content.enquiries = content.enquiries.filter((item) => item.id !== id);
  });
}

/** Published (active) records, ordered for display. */
export function published<T extends { active?: boolean; order?: number }>(items: T[]): T[] {
  return sortByOrder(items.filter((item) => item.active !== false));
}
