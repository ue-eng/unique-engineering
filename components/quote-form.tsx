"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { CheckCircle2, FileUp, Loader2, Send, X } from "lucide-react";
import { sendQuote, type QuoteState } from "@/app/contact/actions";
import { AS_DRAWING, OTHER, type QuoteTopic } from "@/content/quote-options";
import { cn } from "./ui";

const initial: QuoteState = { status: "idle" };

function Field({
  label,
  name,
  error,
  required,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-brand-950">
        {label}
        {required ? <span className="text-signal-500"> *</span> : <span className="text-steel-400"> (optional)</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const input =
  "block w-full rounded-xl border border-steel-300 bg-white px-3.5 py-2.5 text-base text-brand-950 placeholder:text-steel-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none aria-[invalid=true]:border-red-500 sm:text-sm";

export function QuoteForm({
  topics,
  materials,
  units,
}: {
  topics: QuoteTopic[];
  materials: { group: string; items: string[] }[];
  units: string[];
}) {
  const [state, action, pending] = useActionState(sendQuote, initial);
  const startedAt = useRef(0);
  const [files, setFiles] = useState<File[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  // Time the form was opened, for the server's spam check.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  // Bring the thank-you message or the error summary into view after sending.
  const topRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status !== "idle") topRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);
  // Submit without React's automatic form reset, so typed values, choices and attached files
  // stay in place if the server asks for a correction.
  const [, startTransition] = useTransition();
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("t", String(startedAt.current));
    startTransition(() => action(fd));
  };

  const err = state.status === "error" ? state.fields ?? {} : {};
  // Keep what the buyer typed when the form comes back with an error (React resets forms after an action).
  const values = state.status === "error" ? state.values ?? {} : {};
  const [industry, setIndustry] = useState("");
  const [product, setProduct] = useState("");
  const [material, setMaterial] = useState("");
  const products = topics.find((t) => t.name === industry)?.products ?? [];
  const showPartName = product === OTHER || (industry !== "" && products.length === 0);

  const a = (name: string) => ({
    id: name,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });

  if (state.status === "sent") {
    return (
      <div ref={topRef} className="rounded-3xl border border-lime-500/40 bg-lime-400/10 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-lime-600" aria-hidden />
        <h2 className="mt-4 font-display text-2xl font-semibold text-brand-950">Thank you. We have your enquiry.</h2>
        <p className="mt-2 text-steel-600">
          Your reference is <strong className="font-mono text-brand-950">{state.ref}</strong>. We reply to every enquiry
          within one working day, and you will receive a confirmation email shortly.
        </p>
      </div>
    );
  }

  const total = files.reduce((n, f) => n + f.size, 0);

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      {/* Spam traps: hidden from people */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-mono text-[11px] tracking-[0.16em] text-signal-500 uppercase">01 · About you</legend>
        <Field label="Your name" name="name" required error={err.name}>
          <input {...a("name")} autoComplete="name" required className={input} />
        </Field>
        <Field label="Work email" name="email" required error={err.email}>
          <input {...a("email")} type="email" autoComplete="email" required className={input} />
        </Field>
        <Field label="Company" name="company" error={err.company}>
          <input {...a("company")} autoComplete="organization" className={input} />
        </Field>
        <Field label="Country" name="country" required error={err.country}>
          <input {...a("country")} autoComplete="country-name" required placeholder="e.g. United Kingdom" className={input} />
        </Field>
        <Field label="Phone or WhatsApp" name="phone" error={err.phone} className="sm:col-span-2">
          <input {...a("phone")} type="tel" autoComplete="tel" placeholder="With country code, e.g. +44" className={input} />
        </Field>
      </fieldset>

      <fieldset className="grid gap-5 border-t border-steel-200 pt-6 sm:grid-cols-2">
        <legend className="mb-4 font-mono text-[11px] tracking-[0.16em] text-signal-500 uppercase">02 · Your part</legend>
        <Field label="Industry" name="industry" error={err.industry}>
          <select
            id="industry"
            name="industry"
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value);
              setProduct("");
            }}
            className={input}
          >
            <option value="">Choose your industry</option>
            {topics.map((t) => (
              <option key={t.name}>{t.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Product" name="product" error={err.product}>
          <select
            id="product"
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            disabled={!industry || !products.length}
            className={cn(input, "disabled:cursor-not-allowed disabled:bg-steel-50 disabled:text-steel-400")}
          >
            <option value="">{!industry ? "Choose an industry first" : products.length ? "Choose a product" : "Describe it below"}</option>
            {products.map((p) => (
              <option key={p}>{p}</option>
            ))}
            {products.length > 0 && <option>{OTHER}</option>}
          </select>
        </Field>
        {showPartName && (
          <Field label="Part name" name="part" required error={err.part} className="sm:col-span-2">
            <input {...a("part")} placeholder="e.g. Machined flange" className={input} />
          </Field>
        )}

        <Field label="Quantity" name="quantity" error={err.quantity}>
          <div className="flex gap-2">
            <input
              {...a("quantity")}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="50"
              className={cn(input, "w-28")}
            />
            <select name="unit" defaultValue={values.unit ?? units[0]} aria-label="Unit" className={cn(input, "w-28")}>
              {units.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
        </Field>
        <Field label="Material" name="material" error={err.material}>
          <select id="material" name="material" value={material} onChange={(e) => setMaterial(e.target.value)} className={input}>
            <option value="">Choose a material</option>
            <option>{AS_DRAWING}</option>
            {materials.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.items.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </optgroup>
            ))}
            <option>{OTHER}</option>
          </select>
        </Field>
        {material === OTHER && (
          <Field label="Which material?" name="materialOther" required error={err.materialOther} className="sm:col-span-2">
            <input {...a("materialOther")} placeholder="Grade or standard, e.g. Duplex 2205, AISI 4140" className={input} />
          </Field>
        )}

        <Field label="Needed by" name="needDate" error={err.needDate}>
          <input {...a("needDate")} type="date" className={cn(input, "sm:w-48")} />
        </Field>
        <Field label="Delivery notes" name="needNotes" error={err.needNotes}>
          <input {...a("needNotes")} placeholder="e.g. Delivered to Hamburg, part shipments OK" className={input} />
        </Field>
        <Field label="Details" name="message" required error={err.message} className="sm:col-span-2">
          <textarea
            {...a("message")}
            rows={5}
            required
            placeholder="Tolerances, finish or coating, testing and certificates needed, packing, anything else we should know."
            className={input}
          />
        </Field>
      </fieldset>

      <fieldset className="border-t border-steel-200 pt-6">
        <legend className="mb-4 font-mono text-[11px] tracking-[0.16em] text-signal-500 uppercase">03 · Drawings</legend>
        <label
          htmlFor="files"
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition hover:border-brand-400 hover:bg-brand-50/40",
            err.files ? "border-red-400" : "border-steel-300",
          )}
        >
          <FileUp className="size-8 text-brand-600" aria-hidden />
          <span className="mt-3 font-semibold text-brand-950">Attach drawings</span>
          <span className="mt-1 text-sm text-steel-500">PDF, STEP, IGES, DWG, DXF, JPG, PNG or ZIP · up to 4 files, 4 MB in total</span>
          <input
            ref={fileRef}
            id="files"
            name="files"
            type="file"
            multiple
            accept=".pdf,.step,.stp,.igs,.iges,.dwg,.dxf,.jpg,.jpeg,.png,.zip"
            className="sr-only"
            aria-describedby={err.files ? "files-error" : undefined}
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          />
        </label>
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f) => (
              <li key={f.name} className="flex items-center justify-between rounded-xl bg-steel-50 px-3.5 py-2 text-sm">
                <span className="truncate text-brand-950">{f.name}</span>
                <span className="ml-3 shrink-0 font-mono text-xs text-steel-500">{Math.ceil(f.size / 1024)} KB</span>
              </li>
            ))}
            <li className="flex items-center justify-between px-1 text-xs text-steel-500">
              <span className={cn(total > 4 * 1024 * 1024 && "font-semibold text-red-600")}>
                Total {(total / 1024 / 1024).toFixed(1)} MB of 4 MB
              </span>
              <button
                type="button"
                onClick={() => {
                  setFiles([]);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="inline-flex items-center gap-1 font-medium text-steel-600 hover:text-brand-700"
              >
                <X className="size-3.5" aria-hidden /> Clear
              </button>
            </li>
          </ul>
        )}
        {err.files && (
          <p id="files-error" className="mt-2 text-sm text-red-600">
            {err.files}
          </p>
        )}
        <Field label="Or a link to your files" name="link" error={err.link} className="mt-5">
          <input {...a("link")} type="url" placeholder="WeTransfer, Google Drive, Dropbox…" className={input} />
        </Field>
        <p className="mt-3 text-sm text-steel-500">Your drawings are used only to quote and make your parts. We never share or publish them.</p>
      </fieldset>

      {state.status === "error" && (
        <p ref={topRef as React.RefObject<HTMLParagraphElement | null>} role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 disabled:opacity-70 sm:w-auto"
      >
        {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
        {pending ? "Sending…" : "Send quote request"}
      </button>
    </form>
  );
}
