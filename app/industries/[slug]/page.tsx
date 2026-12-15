import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { productImage } from "@/content/product-images";
import { industries, industryBySlug } from "@/content/industries";
import { workForIndustry } from "@/content/work";
import { WhatsAppIcon, industryIcons } from "@/components/icons";
import { CardRail, ContactCard, PageHero, QuoteButtons, WorkCard } from "@/components/page-parts";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { CtaBand } from "@/components/home/cta-band";
import { site, whatsappLink } from "@/lib/site";

// The whole page depends on which industry/project is open, so there is no shared shell to
// prefetch across links. Pages are still prerendered by generateStaticParams.
export const instant = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) return {};
  return {
    title: `${ind.name} Components Manufacturer, India`,
    description: `${ind.summary} Made to your drawing by ${site.name}, Vadodara, India. Send your drawing for a quote.`,
    alternates: { canonical: `/industries/${ind.slug}` },
    openGraph: { title: `${ind.name} | ${site.name}`, description: ind.summary, images: [{ url: ind.image.src }] },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();

  const Icon = industryIcons[ind.icon];
  const related = workForIndustry(ind.slug).slice(0, 3);
  const others = industries.filter((i) => i.slug !== ind.slug);
  const message = `Hello Unique Engineers, I am looking for ${ind.name.toLowerCase()} components. I can share the drawing.`;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.name }]}
        eyebrow={ind.name}
        title={ind.headline}
        intro={ind.summary}
        image={ind.image.src}
        imageAlt={ind.image.alt}
      >
        <QuoteButtons message={message} />
      </PageHero>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-8 lg:space-y-20">
            {/* Overview */}
            <div>
              <Eyebrow>Overview</Eyebrow>
              <div className="mt-5 flex items-start gap-4">
                <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-lime-400 sm:flex">
                  <Icon className="size-7" aria-hidden />
                </span>
                <div className="space-y-4 text-lg leading-relaxed text-steel-700">
                  {ind.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Products */}
            <div>
              <Eyebrow>What we make</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">
                Products for {ind.short.toLowerCase()} customers
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {ind.products.map((p, i) => {
                  const img = productImage(ind.slug, p.name);
                  return (
                    <li
                      key={p.name}
                      className="group relative flex gap-4 rounded-2xl border border-steel-200 bg-white p-3 transition hover:border-brand-300 hover:shadow-lg hover:shadow-brand-950/5 sm:p-4"
                    >
                      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-steel-100 sm:size-28">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="112px"
                          placeholder={typeof img.src === "string" ? "empty" : "blur"}
                          className="object-cover transition duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col py-0.5">
                        <span className="font-mono text-[11px] text-steel-400">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="mt-0.5 font-display text-lg leading-snug font-semibold text-brand-700">
                          {p.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{p.detail}</p>
                        <a
                          href={whatsappLink(`Hello Unique Engineers, I need a quote for ${p.name.toLowerCase()} (${ind.name}). I can share the drawing.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-600 hover:text-brand-800"
                        >
                          Ask for a quote <ArrowUpRight className="size-4" aria-hidden />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-steel-500">
                Don&rsquo;t see your part? We make to drawing, so send it anyway. Photos show typical parts; see our own projects below.
              </p>
            </div>

            {/* Full component list from the client */}
            {ind.components?.length ? (
              <div className="rounded-3xl border border-steel-200 bg-steel-50/60 p-5 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <Eyebrow>Component list</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-brand-950 sm:text-3xl">
                      {ind.short} components we make
                    </h2>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-steel-500 uppercase ring-1 ring-steel-200">
                    {ind.components.reduce((n, g) => n + g.items.length, 0)} items
                  </span>
                </div>
                <div className="mt-6 space-y-6">
                  {ind.components.map((g) => (
                    <div key={g.group}>
                      <h3 className="font-mono text-[11px] tracking-[0.16em] text-signal-600 uppercase">{g.group}</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {g.items.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-2 rounded-full border border-steel-200 bg-white px-3 py-1.5 text-sm text-steel-700"
                          >
                            <span aria-hidden className="size-1.5 rounded-full bg-lime-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-steel-500">Every part is made to your drawing or sample. Ask about anything not listed.</p>
              </div>
            ) : null}

            {/* Inline CTA on phones and tablets */}
            <div className="rounded-3xl bg-lime-400 p-6 lg:hidden">
              <p className="font-display text-xl font-semibold text-brand-950">Need {ind.short.toLowerCase()} parts made?</p>
              <p className="mt-1 text-sm text-brand-950/75">{site.replyPromise}</p>
              <ButtonLink href={whatsappLink(message)} variant="secondary" size="lg" className="mt-5 w-full">
                <WhatsAppIcon className="size-5" /> Send your drawing
              </ButtonLink>
            </div>

            {/* How we serve */}
            <div>
              <Eyebrow>Why Unique Engineers</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">
                How we serve {ind.short.toLowerCase()} buyers
              </h2>
              <div className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-steel-200 bg-steel-200 sm:grid-cols-2">
                {ind.serve.map((s) => (
                  <div key={s.title} className="bg-white p-6">
                    <span className="flex size-8 items-center justify-center rounded-full bg-lime-400 text-brand-950">
                      <Check className="size-4" strokeWidth={3} aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-brand-950">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials & processes */}
            <div className="grid gap-8 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 text-brand-950 sm:grid-cols-2 sm:p-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">Materials</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ind.materials.map((m) => (
                    <li key={m} className="rounded-full border border-brand-200 bg-white text-steel-700 px-3 py-1.5 text-sm">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase">Processes</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ind.processes.map((m) => (
                    <li key={m} className="rounded-full border border-brand-200 bg-white text-steel-700 px-3 py-1.5 text-sm">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-steel-500 sm:col-span-2">
                Processes we do not run in-house are carried out through approved partners, under our control.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ContactCard
                title={`Send us your ${ind.short.toLowerCase()} drawing`}
                text="Share the drawing, material, quantity and delivery country. We'll review it and come back with questions or a quote."
                message={message}
              />
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-steel-50 py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Proof</Eyebrow>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">
                  Our work in {ind.short.toLowerCase()}
                </h2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800">
                See all our work <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-10">
              <CardRail>
                {related.map((w) => (
                  <WorkCard key={w.id} w={w} />
                ))}
              </CardRail>
            </div>
          </Container>
        </section>
      )}

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Eyebrow>More industries</Eyebrow>
          <ul className="no-scrollbar -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
            {others.map((o) => {
              const OIcon = industryIcons[o.icon];
              return (
                <li key={o.slug} className="shrink-0">
                  <Link
                    href={`/industries/${o.slug}`}
                    className="flex items-center gap-2.5 rounded-full border border-steel-200 bg-white py-2 pr-4 pl-2 text-sm font-medium text-brand-950 transition hover:border-brand-300 hover:bg-brand-50"
                  >
                    <span className="relative size-8 overflow-hidden rounded-full bg-brand-50">
                      <Image src={o.image.src} alt="" fill sizes="32px" className="object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center bg-brand-950/50 text-white">
                        <OIcon className="size-4" aria-hidden />
                      </span>
                    </span>
                    {o.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
