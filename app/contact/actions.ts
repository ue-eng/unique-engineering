"use server";

import { site } from "@/lib/site";
import { OTHER } from "@/content/quote-options";

export type QuoteState =
  | { status: "idle" }
  | { status: "error"; message: string; fields?: Partial<Record<string, string>>; values?: Record<string, string> }
  | { status: "sent"; ref: string };

const MAX_FILES = 4;
const MAX_TOTAL = 4 * 1024 * 1024; // 4 MB, under the host's request limit
const ALLOWED = ["pdf", "step", "stp", "igs", "iges", "dwg", "dxf", "jpg", "jpeg", "png", "zip"];

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function sendQuote(_prev: QuoteState, fd: FormData): Promise<QuoteState> {
  // Spam checks: a hidden field people never fill, and a minimum time on the page.
  if (str(fd, "website")) return { status: "sent", ref: "UE-0" };
  const started = Number(fd.get("t"));
  if (!started || Date.now() - started < 3000) {
    return { status: "error", message: "Please take a moment to check your details, then send again.", values: Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string> };
  }

  const data = {
    name: str(fd, "name", 120),
    email: str(fd, "email", 200),
    company: str(fd, "company", 200),
    country: str(fd, "country", 100),
    phone: str(fd, "phone", 50),
    industry: str(fd, "industry", 100),
    product: str(fd, "product", 200),
    part: str(fd, "part", 200),
    quantity: str(fd, "quantity", 20),
    unit: str(fd, "unit", 20),
    material: str(fd, "material", 200),
    materialOther: str(fd, "materialOther", 200),
    needDate: str(fd, "needDate", 20),
    needNotes: str(fd, "needNotes", 300),
    link: str(fd, "link", 500),
    message: str(fd, "message", 5000),
  };

  const fields: Record<string, string> = {};
  if (!data.name) fields.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fields.email = "Please enter a valid email address.";
  if (!data.country) fields.country = "Please enter your country.";
  if (!data.message) fields.message = "Please tell us what you need.";
  if (data.link && !/^https?:\/\//i.test(data.link)) fields.link = "Links should start with https://";
  if (data.product === OTHER && !data.part) fields.part = "Please tell us the part name.";
  if (data.quantity && !/^\d{1,9}$/.test(data.quantity)) fields.quantity = "Please enter a whole number.";
  if (data.material === OTHER && !data.materialOther) fields.materialOther = "Please tell us the material.";
  if (data.needDate) {
    const d = new Date(`${data.needDate}T00:00:00Z`);
    if (Number.isNaN(d.getTime())) fields.needDate = "Please choose a valid date.";
    else if (d.getTime() < Date.now() - 2 * 86400000) fields.needDate = "Please choose a date in the future.";
  }

  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) fields.files = `Please attach up to ${MAX_FILES} files.`;
  else if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL)
    fields.files = "Files are over 4 MB in total. Please add a download link instead, or email them to us.";
  else if (files.some((f) => !ALLOWED.includes(f.name.split(".").pop()?.toLowerCase() ?? "")))
    fields.files = "Please attach PDF, STEP, IGES, DWG, DXF, JPG, PNG or ZIP files.";

  if (Object.keys(fields).length) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fields,
      values: data,
    };
  }

  const ref = `UE-${Date.now().toString(36).toUpperCase()}`;
  const rows = [
    ["Reference", ref],
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company],
    ["Country", data.country],
    ["Phone / WhatsApp", data.phone],
    ["Industry", data.industry],
    ["Product", data.product === OTHER ? "" : data.product],
    ["Part name", data.part],
    ["Quantity", data.quantity ? `${data.quantity} ${data.unit}` : ""],
    ["Material", data.material === OTHER ? data.materialOther : data.material],
    ["Needed by", data.needDate],
    ["Delivery notes", data.needNotes],
    ["File link", data.link],
    ["Files attached", files.map((f) => `${f.name} (${Math.ceil(f.size / 1024)} KB)`).join(", ")],
  ].filter(([, v]) => v);

  const table = rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#64748b">${esc(k)}</td><td style="padding:6px 12px">${esc(v)}</td></tr>`)
    .join("");
  const ownerHtml = `<h2 style="font-family:sans-serif">New quote request ${esc(ref)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${table}</table><p style="font-family:sans-serif;white-space:pre-wrap">${esc(data.message)}</p>`;
  const ackHtml = `<div style="font-family:sans-serif;font-size:15px;line-height:1.6"><p>Dear ${esc(data.name)},</p><p>Thank you for your enquiry. We have received it under reference <strong>${esc(ref)}</strong> and will reply within one working day (India time, UTC+5:30).</p><p>If you need us sooner, message us on WhatsApp at ${esc(site.phoneDisplay)}.</p><p>Kind regards,<br>${esc(site.owner)}, ${esc(site.ownerTitle)}<br>${esc(site.name)}, Vadodara, India</p></div>`;

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.QUOTE_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.QUOTE_FROM;

  // Optional enquiry log (e.g. a Google Sheets Apps Script URL).
  const logUrl = process.env.QUOTE_LOG_WEBHOOK;
  const log = logUrl
    ? fetch(logUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, ...data, files: files.map((f) => f.name), at: new Date().toISOString() }),
      }).catch(() => null)
    : Promise.resolve(null);

  if (!key || !to.length || !from) {
    await log;
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote form] Email not configured. Enquiry:", ref, data, files.map((f) => f.name));
      return { status: "sent", ref };
    }
    return {
      status: "error",
      message: `Sorry, the form is not available right now. Please email ${site.email} or WhatsApp ${site.phoneDisplay}.`,
    };
  }

  const attachments = await Promise.all(
    files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()).toString("base64") })),
  );

  const send = (body: object) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  const res = await send({
    from,
    to,
    reply_to: data.email,
    subject: `Quote request ${ref}: ${data.part || (data.product !== OTHER && data.product) || data.industry || "new enquiry"} (${data.country})`,
    html: ownerHtml,
    attachments,
  });

  if (!res.ok) {
    console.error("[quote form] Resend error", res.status, await res.text().catch(() => ""));
    await log;
    return {
      status: "error",
      message: `Sorry, we could not send your request. Please email ${site.email} or WhatsApp ${site.phoneDisplay}.`,
    };
  }

  // Acknowledgement to the buyer; a failure here should not fail the enquiry.
  await Promise.all([
    send({ from, to: [data.email], reply_to: to[0], subject: `We received your enquiry (${ref})`, html: ackHtml }).catch(() => null),
    log,
  ]);

  return { status: "sent", ref };
}
