import assert from "node:assert/strict";
import test from "node:test";
import {
  buildAdmissionExportQuery,
  buildAdmissionsCsv,
  buildAdmissionsJson,
  filterAdmissions,
  type AdmissionRecord,
} from "../lib/admin/admission-tools";
import { maskAadhaar } from "../lib/admin/csv";

const sampleApplications: AdmissionRecord[] = [
  {
    id: "adm-100001-full",
    createdAt: "2026-12-01T10:00:00.000Z",
    status: "NEW",
    fullName: "Vikramaditya Singh",
    email: "vikram@example.com",
    mobile: "9876543210",
    targetForce: "Indian Army",
    targetEntry: "NDA / CDS / AFCAT / CAPF AC (officer)",
    programTrack: "Officer Entry Batch",
    data: {
      fatherName: "Rajendra Singh",
      district: "Meerut",
      state: "Uttar Pradesh",
      aadhaar: "123456789012",
      achievements: "=HYPERLINK(\"http://bad.example\",\"click\")",
    },
    consent: true,
    consentAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "adm-200002-full",
    createdAt: "2026-11-18T08:00:00.000Z",
    status: "CONTACTED",
    fullName: "Ananya Verma",
    email: "ananya@example.com",
    mobile: "9123456789",
    targetForce: "Indian Air Force",
    targetEntry: "NDA / CDS / AFCAT / CAPF AC (officer)",
    programTrack: "Foundation + NDA",
    data: {
      fatherName: "Suresh Verma",
      district: "Hapur",
      state: "Uttar Pradesh",
      aadhaar: "9876 5432 1098",
    },
    consent: true,
    consentAt: "2026-11-18T08:00:00.000Z",
  },
  {
    id: "adm-300003-full",
    createdAt: "2026-12-02T12:15:00.000Z",
    status: "CLOSED",
    fullName: "रोहित कुमार",
    email: "rohit.adm@example.com",
    mobile: "8416982676",
    targetForce: "CAPF (BSF / CISF / CRPF / ITBP / SSB)",
    targetEntry: "SSC GD / Police Constable",
    programTrack: "Soldier & Police Batch",
    data: {
      fatherName: "Mahesh Kumar",
      district: "Muzaffarnagar",
      state: "Uttar Pradesh",
    },
    consent: true,
    consentAt: "2026-12-02T12:15:00.000Z",
  },
];

test("filterAdmissions filters by status, search (ref/district/mobile/hindi), force, track, and dates", () => {
  assert.equal(filterAdmissions(sampleApplications, { status: "NEW" }).length, 1);
  assert.equal(filterAdmissions(sampleApplications, { q: "Meerut" })[0]?.id, "adm-100001-full");
  assert.equal(filterAdmissions(sampleApplications, { q: "adm-2000" })[0]?.id, "adm-200002-full");
  assert.equal(filterAdmissions(sampleApplications, { q: "रोहित" })[0]?.id, "adm-300003-full");
  assert.equal(
    filterAdmissions(sampleApplications, { force: "Indian Air Force" })[0]?.id,
    "adm-200002-full",
  );
  assert.equal(
    filterAdmissions(sampleApplications, { track: "Officer Entry Batch" })[0]?.id,
    "adm-100001-full",
  );
  assert.equal(
    filterAdmissions(sampleApplications, { from: "2026-12-01", to: "2026-12-02" }).length,
    2,
  );

  const byName = filterAdmissions(sampleApplications, { sort: "name" }).map((item) => item.id);
  assert.equal(byName[0], "adm-200002-full"); // Ananya first

  const oldest = filterAdmissions(sampleApplications, { sort: "oldest" }).map((item) => item.id);
  assert.deepEqual(oldest, ["adm-200002-full", "adm-100001-full", "adm-300003-full"]);
});

test("maskAadhaar redacts leading digits in exports and UI helpers", () => {
  assert.equal(maskAadhaar("1234 5678 9012"), "XXXXXXXX9012");
  assert.equal(maskAadhaar("1234"), "••••");
  assert.equal(maskAadhaar(""), "");
});

test("buildAdmissionsCsv & buildAdmissionsJson mask Aadhaar, prevent formula injection, and serialize query", () => {
  const csv = buildAdmissionsCsv(sampleApplications);
  assert.equal(csv.startsWith("\uFEFF"), true);
  assert.match(csv, /Vikramaditya Singh/);
  assert.match(csv, /XXXXXXXX9012/);
  assert.doesNotMatch(csv, /123456789012/);
  assert.match(csv, /'=HYPERLINK/);

  const json = JSON.parse(buildAdmissionsJson([sampleApplications[1]], { force: "Indian Air Force" }));
  assert.equal(json.totalExported, 1);
  assert.equal(json.applications[0].data.aadhaar, "XXXXXXXX1098");

  const query = buildAdmissionExportQuery("csv", {
    q: "Meerut",
    status: "NEW",
    force: "Indian Army",
    track: "Officer Entry Batch",
    from: "2026-12-01",
    sort: "name",
  });
  assert.match(query, /format=csv/);
  assert.match(query, /q=Meerut/);
  assert.match(query, /status=NEW/);
  assert.match(query, /force=Indian\+Army/);
  assert.match(query, /sort=name/);
});
