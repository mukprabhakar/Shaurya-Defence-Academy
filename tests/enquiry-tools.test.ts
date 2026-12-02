import assert from "node:assert/strict";
import test from "node:test";
import {
  buildEnquiriesCsv,
  buildEnquiriesJson,
  buildExportQuery,
  csvCell,
  filterEnquiries,
} from "../lib/admin/enquiry-tools";
import type { Enquiry } from "../lib/content/types";

const sample: Enquiry[] = [
  {
    id: "enq-1",
    createdAt: "2026-12-01T10:30:00.000Z",
    status: "NEW",
    studentName: "Mukesh Pal",
    email: "mukesh@example.com",
    mobile: "8416982676",
    dob: "2003-04-12",
    qualification: "Graduate",
    exam: "SSC CPO",
    program: "Officer Entry Batch",
    message: "Morning batch inquiry",
    consent: true,
    consentAt: "2026-12-01T10:30:00.000Z",
  },
  {
    id: "enq-2",
    createdAt: "2026-11-20T09:00:00.000Z",
    status: "CONTACTED",
    studentName: "Aarav Sharma",
    email: "aarav@example.com",
    mobile: "9876543210",
    dob: "2008-08-05",
    qualification: "10+2",
    exam: "UPSC NDA",
    program: "Foundation + NDA",
    message: "=SUM(1,2) residential query",
    consent: true,
  },
  {
    id: "enq-3",
    createdAt: "2026-12-02T14:00:00.000Z",
    status: "CLOSED",
    studentName: "रोहित वर्मा",
    email: "rohit@example.com",
    mobile: "9123456789",
    dob: "2006-01-19",
    qualification: "12th",
    exam: "Army Agniveer",
    program: "Soldier & Police Batch",
    message: "Hostel fee question",
    consent: true,
  },
];

test("filterEnquiries filters by status, search query, exam, date range, and sorts accurately", () => {
  assert.equal(filterEnquiries(sample, { status: "NEW" }).length, 1);
  assert.equal(filterEnquiries(sample, { q: "84169" })[0]?.id, "enq-1");
  assert.equal(filterEnquiries(sample, { q: "रोहित" })[0]?.id, "enq-3");
  assert.equal(filterEnquiries(sample, { exam: "UPSC NDA" })[0]?.id, "enq-2");
  assert.equal(
    filterEnquiries(sample, { from: "2026-12-01", to: "2026-12-02" }).length,
    2,
  );

  const byName = filterEnquiries(sample, { sort: "name" }).map((item) => item.id);
  assert.equal(byName[0], "enq-2"); // Aarav first

  const oldestFirst = filterEnquiries(sample, { sort: "oldest" }).map((item) => item.id);
  assert.deepEqual(oldestFirst, ["enq-2", "enq-1", "enq-3"]);
});

test("csvCell neutralises formula injection payloads cleanly", () => {
  assert.equal(csvCell("=CMD('calc')"), "\"'=CMD('calc')\"".replace(/^"(.*)"$/, "$1"));
  assert.equal(csvCell("+1+1"), "'+1+1");
  assert.equal(csvCell("@SUM(A1:A2)"), "'@SUM(A1:A2)");
  assert.equal(csvCell("Hello, \"World\""), "\"Hello, \"\"World\"\"\"");
});

test("buildEnquiriesCsv outputs UTF-8 BOM, headers, and escaped rows", () => {
  const csv = buildEnquiriesCsv(sample);
  assert.equal(csv.startsWith("\uFEFF"), true);
  assert.match(csv, /Student Name/);
  assert.match(csv, /Mukesh Pal/);
  assert.match(csv, /'=SUM\(1,2\) residential query/);
});

test("buildEnquiriesJson and buildExportQuery preserve active filters", () => {
  const json = JSON.parse(buildEnquiriesJson([sample[0]], { status: "NEW", q: "Mukesh" }));
  assert.equal(json.totalExported, 1);
  assert.equal(json.filters.status, "NEW");
  assert.equal(json.enquiries[0].studentName, "Mukesh Pal");

  const qs = buildExportQuery("csv", { status: "CONTACTED", exam: "UPSC NDA", sort: "oldest" });
  assert.equal(qs, "format=csv&status=CONTACTED&exam=UPSC+NDA&sort=oldest");
});
