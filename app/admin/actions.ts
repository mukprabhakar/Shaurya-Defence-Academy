"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { collectionById, settingFields } from "@/lib/admin/collections";
import {
  authenticate,
  clearLoginFailures,
  createSession,
  destroySession,
  isLoginThrottled,
  loginKey,
  recordLoginFailure,
  requireCollectionAccess,
  requireEnquiryAccess,
  requireSettingsAccess,
} from "@/lib/admin/auth";
import {
  deleteAdmissionApplication,
  deleteEnquiry,
  isCollection,
  setAdmissionApplicationStatus,
  setEnquiryStatus,
  updateContent,
} from "@/lib/content/store";
import type { EnquiryStatus } from "@/lib/content/types";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Keeps public URLs unique inside a collection without changing an existing record's slug. */
function uniqueSlug(list: Array<Record<string, unknown>>, slugField: string, desired: string, id?: string) {
  const taken = new Set(
    list
      .filter((item) => item.id !== id)
      .map((item) => String(item[slugField] ?? "").toLowerCase()),
  );
  let candidate = desired || "entry";
  let suffix = 2;
  while (taken.has(candidate.toLowerCase())) {
    candidate = `${desired || "entry"}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().slice(0, 160);
  const password = String(formData.get("password") ?? "").slice(0, 200);

  if (!email || !password) redirect("/admin/login?error=missing");

  const key = loginKey(email);
  if (isLoginThrottled(key)) redirect("/admin/login?error=throttled");

  const account = authenticate(email, password);
  if (!account) {
    recordLoginFailure(key);
    redirect("/admin/login?error=invalid");
  }

  clearLoginFailures(key);
  createSession(account);
  redirect("/admin");
}

export async function logoutAction() {
  destroySession();
  redirect("/admin/login");
}

export async function saveItemAction(formData: FormData) {
  const collection = String(formData.get("collection") ?? "");
  const id = String(formData.get("id") ?? "");
  const config = collectionById(collection);
  if (!config || !isCollection(collection)) redirect("/admin");

  requireCollectionAccess(collection);

  const values: Record<string, unknown> = {};

  for (const field of config.fields) {
    const raw = formData.get(field.name);

    if (field.type === "checkbox") {
      values[field.name] = raw === "on";
    } else if (field.type === "number") {
      const parsed = Number(String(raw ?? ""));
      values[field.name] = Number.isFinite(parsed) ? parsed : 0;
    } else if (field.type === "lines") {
      values[field.name] = String(raw ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    } else if (field.type === "json") {
      const text = String(raw ?? "").trim();
      if (!text) {
        values[field.name] = [];
        continue;
      }
      try {
        values[field.name] = JSON.parse(text);
      } catch {
        redirect(
          `/admin/content/${collection}/${id || "new"}?error=${encodeURIComponent(
            `${field.label} is not valid JSON`,
          )}`,
        );
      }
    } else {
      values[field.name] = String(raw ?? "").trim();
    }
  }

  const missing = config.fields.find(
    (field) => field.required && !String(values[field.name] ?? "").trim(),
  );

  if (missing) {
    redirect(`/admin/content/${collection}/${id || "new"}?error=${encodeURIComponent(missing.label)}`);
  }

  // Guard against oversized pasted content (the store is shared by every page).
  const MAX_FIELD_LENGTH = 20_000;
  const tooLong = config.fields.find(
    (field) =>
      typeof values[field.name] === "string" &&
      (values[field.name] as string).length > MAX_FIELD_LENGTH,
  );
  if (tooLong) {
    redirect(
      `/admin/content/${collection}/${id || "new"}?error=${encodeURIComponent(
        `${tooLong.label} is too long`,
      )}`,
    );
  }

  const isNew = !id || id === "new";

  await updateContent((content) => {
    const list = content[collection] as unknown as Array<Record<string, unknown>>;

    if (config.slugField) {
      const supplied = slugify(String(values[config.slugField] ?? ""));
      const fallback = slugify(String(values[config.titleField] ?? "")) || "entry";
      values[config.slugField] = uniqueSlug(
        list,
        config.slugField,
        supplied || fallback,
        isNew ? undefined : id,
      );
    }

    if (isNew) {
      // Examination families are referenced by their id (officer, soldier…),
      // so a new family keeps the chosen id instead of a random one.
      const nextId =
        collection === "categories" ? String(values.id ?? "").trim() : randomUUID();
      list.push({ ...values, id: nextId || randomUUID() });
      return;
    }

    const index = list.findIndex((item) => item.id === id);
    if (index >= 0) list[index] = { ...list[index], ...values, id };
  });

  revalidateTag("content");
  revalidatePath("/admin");
  revalidatePath(`/admin/content/${collection}`);
  revalidatePath(config.publicHref.split("#")[0]);

  redirect(`/admin/content/${collection}?saved=1`);
}

export async function deleteItemAction(formData: FormData) {
  const collection = String(formData.get("collection") ?? "");
  const id = String(formData.get("id") ?? "");
  const config = collectionById(collection);
  if (!config || !isCollection(collection)) redirect("/admin");

  requireCollectionAccess(collection);

  await updateContent((content) => {
    const list = content[collection] as unknown as Array<Record<string, unknown>>;
    const index = list.findIndex((item) => item.id === id);
    if (index >= 0) list.splice(index, 1);
  });

  revalidateTag("content");
  revalidatePath("/admin");
  revalidatePath(`/admin/content/${collection}`);
  revalidatePath(config.publicHref.split("#")[0]);

  redirect(`/admin/content/${collection}?deleted=1`);
}

/** Values from a field list (shared by settings and collection saves). */
function readFields(fields: typeof settingFields, formData: FormData) {
  const values: Record<string, unknown> = {};

  for (const field of fields) {
    const raw = formData.get(field.name);

    if (field.type === "checkbox") {
      values[field.name] = raw === "on";
    } else if (field.type === "number") {
      const parsed = Number(String(raw ?? ""));
      values[field.name] = Number.isFinite(parsed) ? parsed : 0;
    } else if (field.type === "lines") {
      values[field.name] = String(raw ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    } else {
      values[field.name] = String(raw ?? "").trim();
    }
  }

  return values;
}

export async function saveSettingsAction(formData: FormData) {
  requireSettingsAccess();

  const values = readFields(settingFields, formData);

  const missing = settingFields.find(
    (field) => field.required && !String(values[field.name] ?? "").trim(),
  );
  if (missing) {
    redirect(`/admin/settings?error=${encodeURIComponent(missing.label)}`);
  }

  await updateContent((content) => {
    content.settings = { ...content.settings, ...(values as Partial<typeof content.settings>) };
  });

  revalidateTag("content");
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/settings");
  revalidatePath("/sitemap.xml");

  redirect("/admin/settings?saved=1");
}

export async function updateEnquiryAction(formData: FormData) {
  requireEnquiryAccess();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as EnquiryStatus;
  if (!id || !["NEW", "CONTACTED", "CLOSED"].includes(status)) redirect("/admin/enquiries");

  await setEnquiryStatus(id, status);
  revalidateTag("content");
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  redirect("/admin/enquiries?saved=1");
}

export async function updateAdmissionStatusAction(formData: FormData) {
  requireEnquiryAccess();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["NEW", "CONTACTED", "CLOSED"].includes(status)) redirect("/admin/admissions");

  await setAdmissionApplicationStatus(id, status);
  revalidatePath("/admin/admissions");
  revalidatePath("/admin");
  redirect("/admin/admissions?saved=1");
}

export async function deleteAdmissionAction(formData: FormData) {
  requireEnquiryAccess();

  const id = String(formData.get("id") ?? "");
  if (id) await deleteAdmissionApplication(id);

  revalidatePath("/admin/admissions");
  revalidatePath("/admin");
  redirect("/admin/admissions?deleted=1");
}

export async function deleteEnquiryAction(formData: FormData) {
  requireEnquiryAccess();

  const id = String(formData.get("id") ?? "");
  if (id) await deleteEnquiry(id);

  revalidateTag("content");
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  redirect("/admin/enquiries?deleted=1");
}
