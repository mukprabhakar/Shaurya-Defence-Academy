import assert from "node:assert/strict";
import test from "node:test";
import { collectionById } from "../lib/admin/collections";
import {
  buildCollectionCsv,
  buildCollectionJson,
  buildContentExportQuery,
  collectionHasDateField,
  filterCollectionRows,
  primaryFilterMetaField,
} from "../lib/admin/content-tools";

test("primaryFilterMetaField & collectionHasDateField adapt to different collections", () => {
  const blogConfig = collectionById("blog");
  assert.ok(blogConfig);
  assert.equal(primaryFilterMetaField(blogConfig), "category");
  assert.equal(collectionHasDateField(blogConfig), true);

  const teamConfig = collectionById("team");
  assert.ok(teamConfig);
  assert.equal(primaryFilterMetaField(teamConfig), "department");
});

test("filterCollectionRows filters published/draft status, category meta, query, and sorts cleanly", () => {
  const newsConfig = collectionById("news");
  assert.ok(newsConfig);

  const rows: Array<Record<string, unknown>> = [
    {
      id: "news-1",
      order: 2,
      active: true,
      title: "NDA II Notification Open",
      category: "UPSC",
      date: "2026-11-10",
      summary: "UPSC opens NDA registration portal",
    },
    {
      id: "news-2",
      order: 1,
      active: false,
      title: "Army Agniveer Rally Schedule",
      category: "Army",
      date: "2026-12-01",
      summary: "=CMD('bad') Meerut Zone dates",
    },
    {
      id: "news-3",
      order: 3,
      active: true,
      title: "AFCAT Ground Test Guidelines",
      category: "Air Force",
      date: "2026-12-02",
      summary: "Updated checklist for aspirants",
    },
  ];

  assert.equal(filterCollectionRows(rows, newsConfig, { status: "PUBLISHED" }).length, 2);
  assert.equal(filterCollectionRows(rows, newsConfig, { status: "DRAFT" })[0]?.id, "news-2");
  assert.equal(filterCollectionRows(rows, newsConfig, { meta: "UPSC" })[0]?.id, "news-1");
  assert.equal(filterCollectionRows(rows, newsConfig, { q: "checklist" })[0]?.id, "news-3");

  const byOrder = filterCollectionRows(rows, newsConfig, { sort: "order" }).map((r) => r.id);
  assert.deepEqual(byOrder, ["news-2", "news-1", "news-3"]);

  const byTitle = filterCollectionRows(rows, newsConfig, { sort: "title" }).map((r) => r.id);
  assert.deepEqual(byTitle, ["news-3", "news-2", "news-1"]);

  const byNewest = filterCollectionRows(rows, newsConfig, { sort: "newest" }).map((r) => r.id);
  assert.deepEqual(byNewest, ["news-3", "news-2", "news-1"]);
});

test("buildCollectionCsv, buildCollectionJson, and buildContentExportQuery output safe downloadable payloads", () => {
  const blogConfig = collectionById("blog");
  assert.ok(blogConfig);

  const rows: Array<Record<string, unknown>> = [
    {
      id: "post-1",
      order: 1,
      active: true,
      title: "SSB Interview Guide",
      slug: "ssb-interview-guide",
      category: "SSB & Interviews",
      date: "2026-12-01",
      excerpt: "@SUM(A1) GTO & Psych tips",
      featured: true,
    },
  ];

  const csv = buildCollectionCsv(rows, blogConfig);
  assert.equal(csv.startsWith("\uFEFF"), true);
  assert.match(csv, /SSB Interview Guide/);
  assert.match(csv, /'@SUM\(A1\) GTO & Psych tips/);
  assert.match(csv, /,Yes,1,Yes\r\n/);

  const programsConfig = collectionById("programs");
  assert.ok(programsConfig);
  const progCsv = buildCollectionCsv(
    [{ id: "prog-1", title: "NDA Batch", outcomes: ["OAT Practice", "GD Structure"], active: true }],
    programsConfig,
  );
  assert.match(progCsv, /OAT Practice \| GD Structure/);

  const json = JSON.parse(buildCollectionJson(rows, blogConfig, { status: "PUBLISHED", meta: "SSB & Interviews" }));
  assert.equal(json.collection, "blog");
  assert.equal(json.totalExported, 1);
  assert.equal(json.filters.status, "PUBLISHED");

  const query = buildContentExportQuery("json", {
    q: "SSB",
    status: "PUBLISHED",
    meta: "SSB & Interviews",
    sort: "newest",
  });
  assert.match(query, /format=json/);
  assert.match(query, /q=SSB/);
  assert.match(query, /status=PUBLISHED/);
  assert.match(query, /sort=newest/);
});
