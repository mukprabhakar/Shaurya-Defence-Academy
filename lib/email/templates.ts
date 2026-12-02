import { campusLocation, site } from "@/lib/site";

export type EmailRow = {
  label: string;
  value: string;
  href?: string;
};

export type EmailAction = {
  label: string;
  href: string;
  primary?: boolean;
};

export const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );

function safeLink(href: string): string {
  const trimmed = href.trim();
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }
  return "#";
}

export function mailtoLink(email: string): string | undefined {
  const clean = email.trim();
  return clean && clean.includes("@") ? `mailto:${encodeURIComponent(clean)}` : undefined;
}

export function telLink(phone: string): string | undefined {
  const digits = phone.replace(/[^+\d]/g, "");
  return digits.length >= 6 ? `tel:${digits}` : undefined;
}

export function renderEmailHtml({
  preheader,
  eyebrow,
  title,
  referenceBadge,
  intro,
  rows,
  nextStepsTitle,
  nextSteps,
  actions,
  footnote,
}: {
  preheader: string;
  eyebrow: string;
  title: string;
  referenceBadge?: string;
  intro: string;
  rows: EmailRow[];
  nextStepsTitle?: string;
  nextSteps?: string[];
  actions?: EmailAction[];
  footnote: string;
}): string {
  const baseUrl = site.url.replace(/\/$/, "");
  const logoUrl = `${baseUrl}/images/brand/navbar-logo.png`;
  const address = site.addressLines.filter(Boolean).join(", ");
  const visibleRows = rows.filter((row) => Boolean(row.value?.trim()));

  const rowsHtml = visibleRows
    .map((row, index) => {
      const bg = index % 2 === 0 ? "#F8FAF6" : "#FFFFFF";
      const valHtml = row.href
        ? `<a href="${escapeHtml(safeLink(row.href))}" style="color:#142B1E;text-decoration:underline;font-weight:600">${escapeHtml(
            row.value,
          )}</a>`
        : escapeHtml(row.value);
      return `<tr>
        <td style="padding:10px 14px;background:${bg};border-bottom:1px solid #E5EAE0;color:#5D675B;font:600 11px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;width:36%">${escapeHtml(
          row.label,
        )}</td>
        <td style="padding:10px 14px;background:${bg};border-bottom:1px solid #E5EAE0;color:#142B1E;font:14px/1.5 Arial,Helvetica,sans-serif;vertical-align:top">${valHtml}</td>
      </tr>`;
    })
    .join("");

  const stepsHtml =
    nextSteps && nextSteps.length > 0
      ? `<div style="margin:22px 0 0;padding:16px 18px;background:#F4F6F0;border-left:3px solid #637345;border-radius:4px">
          <p style="margin:0 0 10px;color:#142B1E;font:700 12px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:0.08em">${escapeHtml(
            nextStepsTitle ?? "What happens next",
          )}</p>
          <ul style="margin:0;padding:0 0 0 18px;color:#2D3B31;font:13px/1.6 Arial,Helvetica,sans-serif">
            ${nextSteps.map((step) => `<li style="margin:0 0 4px">${escapeHtml(step)}</li>`).join("")}
          </ul>
        </div>`
      : "";

  const actionsHtml =
    actions && actions.length > 0
      ? `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:22px 0 4px;border-collapse:collapse">
          <tr>
            ${actions
              .map((action, idx) => {
                const bg = action.primary ? "#142B1E" : "#FFFFFF";
                const color = action.primary ? "#FFFFFF" : "#142B1E";
                const border = action.primary ? "1px solid #142B1E" : "1px solid #C8D0C1";
                const padRight = idx < actions.length - 1 ? "padding-right:10px;" : "";
                return `<td style="${padRight}padding-bottom:8px">
                  <a href="${escapeHtml(safeLink(action.href))}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 18px;background:${bg};color:${color};border:${border};border-radius:6px;font:700 12px Arial,Helvetica,sans-serif;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none">${escapeHtml(
                    action.label,
                  )}</a>
                </td>`;
              })
              .join("")}
          </tr>
        </table>`
      : "";

  const refHtml = referenceBadge
    ? `<span style="display:inline-block;margin-top:10px;padding:4px 10px;background:#243E2E;border:1px solid #637345;border-radius:4px;color:#E2E8D5;font:700 11px 'Courier New',monospace;letter-spacing:0.12em;text-transform:uppercase">${escapeHtml(
        referenceBadge,
      )}</span>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#EEF1EC;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px">${escapeHtml(
    preheader,
  )}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#EEF1EC;padding:24px 12px">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#FFFFFF;border:1px solid #DCE2D6;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(20,43,30,0.06)">
          <tr>
            <td style="background:#FFFFFF;padding:18px 26px;border-bottom:3px solid #637345">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" valign="middle">
                    <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">
                      <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(
                        site.name,
                      )}" width="210" style="display:block;width:210px;max-width:100%;height:auto;border:0" />
                    </a>
                  </td>
                  <td align="right" valign="middle" style="color:#5D675B;font:600 10px Arial,Helvetica,sans-serif;letter-spacing:0.14em;text-transform:uppercase">
                    Meerut · Uttar Pradesh
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#142B1E;padding:22px 26px">
              <p style="margin:0;color:#B9C998;font:700 11px Arial,Helvetica,sans-serif;letter-spacing:0.18em;text-transform:uppercase">${escapeHtml(
                eyebrow,
              )}</p>
              <h1 style="margin:8px 0 0;color:#FFFFFF;font:700 22px/1.25 Arial,Helvetica,sans-serif;letter-spacing:0.01em">${escapeHtml(
                title,
              )}</h1>
              ${refHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:26px">
              <p style="margin:0 0 18px;color:#1F2E23;font:14.5px/1.65 Arial,Helvetica,sans-serif">${escapeHtml(
                intro,
              )}</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E5EAE0;border-radius:8px;overflow:hidden;border-collapse:collapse">
                ${rowsHtml}
              </table>
              ${stepsHtml}
              ${actionsHtml}
              <p style="margin:20px 0 0;color:#6A7367;font:12px/1.6 Arial,Helvetica,sans-serif">${escapeHtml(
                footnote,
              )}</p>
            </td>
          </tr>
          <tr>
            <td style="background:#F7F9F5;padding:18px 26px;border-top:1px solid #E2E7DC">
              <p style="margin:0 0 6px;color:#142B1E;font:700 12px Arial,Helvetica,sans-serif;letter-spacing:0.06em;text-transform:uppercase">${escapeHtml(
                site.name,
              )}</p>
              <p style="margin:0 0 6px;color:#5D675B;font:12px/1.55 Arial,Helvetica,sans-serif">${escapeHtml(
                address,
              )} · GPS: <a href="${escapeHtml(campusLocation.mapSearchUrl)}" target="_blank" rel="noopener noreferrer" style="color:#4E5E36;text-decoration:underline">${escapeHtml(
                campusLocation.dms,
              )}</a></p>
              <p style="margin:0;color:#5D675B;font:12px/1.55 Arial,Helvetica,sans-serif">Phone: <a href="${escapeHtml(
                site.phoneHref,
              )}" style="color:#142B1E;text-decoration:none">${escapeHtml(site.phone)}</a>${
                site.landline ? ` / ${escapeHtml(site.landline)}` : ""
              } · Email: <a href="mailto:${escapeHtml(site.email)}" style="color:#142B1E;text-decoration:underline">${escapeHtml(
                site.email,
              )}</a> · <a href="${escapeHtml(baseUrl)}" target="_blank" rel="noopener noreferrer" style="color:#4E5E36;text-decoration:underline">${escapeHtml(
                baseUrl.replace(/^https?:\/\//, ""),
              )}</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderEmailText({
  eyebrow,
  title,
  referenceBadge,
  intro,
  rows,
  nextStepsTitle,
  nextSteps,
  footnote,
}: {
  eyebrow: string;
  title: string;
  referenceBadge?: string;
  intro: string;
  rows: EmailRow[];
  nextStepsTitle?: string;
  nextSteps?: string[];
  footnote: string;
}): string {
  const baseUrl = site.url.replace(/\/$/, "");
  const lines = [
    `${site.name.toUpperCase()} — ${eyebrow.toUpperCase()}`,
    title,
    ...(referenceBadge ? [referenceBadge] : []),
    "",
    intro,
    "",
    ...rows
      .filter((row) => Boolean(row.value?.trim()))
      .map((row) => `${row.label}: ${row.value}`),
  ];

  if (nextSteps && nextSteps.length > 0) {
    lines.push("", `${nextStepsTitle ?? "What happens next"}:`);
    for (const step of nextSteps) {
      lines.push(`- ${step}`);
    }
  }

  lines.push(
    "",
    footnote,
    "",
    "---",
    `${site.name} | ${site.addressLines.filter(Boolean).join(", ")}`,
    `Google Maps (${campusLocation.dms}): ${campusLocation.mapSearchUrl}`,
    `Phone: ${site.phone}${site.landline ? ` / ${site.landline}` : ""} | Email: ${site.email}`,
    `Website: ${baseUrl}`,
  );

  return lines.join("\n");
}
