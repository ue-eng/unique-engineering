import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Mail, Phone } from "lucide-react";
import { mailtoQuote, site, whatsappLink } from "@/lib/site";
import type { WorkItem } from "@/content/work";
import { WhatsAppIcon } from "./icons";
import { ButtonLink, Container, Eyebrow, cn } from "./ui";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1 font-mono text-[11px] tracking-[0.12em] uppercase",
          tone === "dark" ? "text-brand-200" : "text-steel-500",
        )}
      >
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3 opacity-60" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={tone === "dark" ? "hover:text-white" : "hover:text-brand-700"}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-lime-400" : "text-brand-700"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string | StaticImageData;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-steel-100 bg-gradient-to-b from-brand-50/70 via-white to-white">
      <div aria-hidden className="bg-graph absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-32 -right-24 -z-10 size-[30rem] rounded-full bg-lime-300/25 blur-3xl" />
      <Container className="pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className={cn("mt-8 grid items-center gap-10 lg:mt-12", image && "lg:grid-cols-12 lg:gap-12")}>
          <div className={cn("animate-rise", image ? "lg:col-span-7" : "max-w-3xl")}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] font-semibold tracking-tight text-balance text-brand-950 sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {intro ? <p className="mt-6 max-w-2xl text-base leading-relaxed text-steel-600 sm:text-lg">{intro}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {image ? (
            <div className="relative lg:col-span-5">
              <div aria-hidden className="absolute -right-3 -bottom-3 -z-10 h-2/3 w-2/3 rounded-3xl bg-lime-400" />
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border-4 border-white bg-steel-100 shadow-2xl shadow-brand-950/15">
                <Image
                  src={image}
                  alt={imageAlt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export function QuoteButtons({
  message,
  className,
  tone = "light",
}: {
  message?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <ButtonLink href={whatsappLink(message)} size="lg">
        <WhatsAppIcon className="size-5" /> Send your drawing
      </ButtonLink>
      <ButtonLink href={mailtoQuote} size="lg" variant="ghost" className={tone === "dark" ? "text-white" : "text-brand-950"}>
        <Mail className="size-5" aria-hidden /> Email us
      </ButtonLink>
    </div>
  );
}

/** Sticky contact card for page sidebars. */
export function ContactCard({ title, text, message }: { title: string; text: string; message: string }) {
  return (
    <aside className="overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white text-brand-950 shadow-xl shadow-brand-950/5">
      <div className="p-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">Request a quote</p>
        <h2 className="mt-3 font-display text-2xl leading-tight font-semibold">{title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-steel-600">{text}</p>
        <div className="mt-6 grid gap-2.5">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-[#073b1c] transition hover:brightness-105"
          >
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </a>
          <a
            href={mailtoQuote}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-lime-400 text-sm font-semibold text-brand-950 transition hover:bg-lime-300"
          >
            <Mail className="size-4" aria-hidden /> Email your drawing
          </a>
          <a
            href={`tel:${site.phoneE164}`}
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white text-sm font-semibold text-brand-950 transition hover:border-brand-400"
          >
            <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
          </a>
        </div>
        <p className="mt-5 border-t border-brand-100 pt-4 font-mono text-[10px] leading-relaxed tracking-[0.1em] text-steel-500 uppercase">
          {site.replyPromise}
          <br />
          {site.hours}
        </p>
      </div>
    </aside>
  );
}

export function WorkCard({ w, className }: { w: WorkItem; className?: string }) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-steel-200 bg-white transition hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/5",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
        <Image
          src={w.image}
          alt={w.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] uppercase",
            w.kind === "Exported" ? "bg-signal-500 text-white" : "bg-lime-400 text-brand-950",
          )}
        >
          {w.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg leading-snug font-semibold text-brand-950">{w.title}</h3>
        <p className="mt-1 text-sm text-steel-500">{w.client}</p>
        <dl className="mt-5 space-y-3 border-t border-dashed border-steel-200 pt-4 text-sm">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">Material</dt>
            <dd className="mt-0.5 text-steel-700">{w.material}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">Scope</dt>
            <dd className="mt-0.5 text-steel-700">{w.scope}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

/** Swipe row on phones, grid on desktop. */
export function CardRail({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 }) {
  return (
    <div
      className={cn(
        "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:gap-6 lg:overflow-visible lg:px-0",
        cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2",
        "[&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] lg:[&>*]:w-auto",
      )}
    >
      {children}
    </div>
  );
}
