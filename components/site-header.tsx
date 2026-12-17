"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X, FileUp } from "lucide-react";
import { industries } from "@/content/industries";
import { homeOnlyPreview, mailtoQuote, moreNav, nav, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon, industryIcons } from "./icons";
import { cn } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileInd, setMobileInd] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fromMenu = useRef(false);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMega(false);
    setMobileInd(false);
  }

  // A page opened from a menu always starts at the top, without a smooth-scroll animation.
  useEffect(() => {
    if (!fromMenu.current) return;
    fromMenu.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  /** Close menus the moment a link inside them is tapped, before the next page loads. */
  const onMenuClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const href = a.getAttribute("href") ?? "";
    if (href.startsWith("/") && !href.includes("#")) fromMenu.current = true;
    document.documentElement.style.overflow = "";
    setOpen(false);
    setMega(false);
    setMobileInd(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const hoverOpenedAt = useRef(0);
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!mega) hoverOpenedAt.current = Date.now();
    setMega(true);
  };
  // A click right after hover-open should keep the menu open, not toggle it shut.
  const toggleMega = () => {
    if (mega && Date.now() - hoverOpenedAt.current < 600) return;
    setMega((v) => !v);
  };
  const closeMegaSoon = () => {
    closeTimer.current = setTimeout(() => setMega(false), 120);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open || mega
          ? cn(pathname === "/" ? "bg-paper/95" : "bg-white/95", "shadow-[0_1px_0_0_var(--color-steel-200)] backdrop-blur-xl")
          : pathname === "/"
            ? "bg-paper"
            : "bg-white",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image src="/logo-transparent.png" alt={site.name} width={678} height={261} priority className="h-10 w-auto xl:h-12" />
        </Link>

        <nav aria-label="Main" className={homeOnlyPreview ? "hidden" : "hidden lg:block"}>
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {nav.map((item) =>
              item.href === "/industries" ? (
                <li key={item.href} onMouseEnter={openMega} onMouseLeave={closeMegaSoon} className="relative">
                  <button
                    type="button"
                    aria-expanded={mega}
                    aria-controls="industries-menu"
                    onClick={toggleMega}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap transition hover:bg-steel-100 xl:px-3.5 hover:text-brand-700",
                      isActive(item.href) ? "text-brand-700" : "text-steel-700",
                    )}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition", mega && "rotate-180")} aria-hidden />
                  </button>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap transition hover:bg-steel-100 xl:px-3.5 hover:text-brand-700",
                      isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-steel-700",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={homeOnlyPreview ? whatsappLink() : "/contact"}
            {...(homeOnlyPreview ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="hidden h-11 items-center gap-2 rounded-full bg-brand-600 px-4 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-brand-700 sm:inline-flex xl:px-5"
          >
            Get a quote
            <ArrowUpRight className="size-4 lg:hidden xl:block" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "size-11 items-center justify-center rounded-full border border-steel-200 text-brand-950 transition hover:bg-steel-100 lg:hidden",
              homeOnlyPreview ? "hidden" : "inline-flex",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop industries mega menu: a floating panel with its own tint, over a dimmed page */}
      <div
        aria-hidden
        onClick={() => setMega(false)}
        className={cn(
          "fixed inset-x-0 top-20 hidden h-[calc(100dvh-5rem)] bg-brand-950/25 backdrop-blur-[2px] transition-opacity duration-200 lg:block",
          mega ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id="industries-menu"
        inert={!mega}
        onMouseEnter={openMega}
        onMouseLeave={closeMegaSoon}
        onClick={onMenuClick}
        className={cn(
          "absolute inset-x-0 top-full hidden px-6 pt-3 transition duration-200 ease-out lg:block",
          mega ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-brand-200 bg-brand-50 shadow-[0_30px_80px_-20px_rgba(14,12,38,0.45)] ring-1 ring-white/60">
          <div aria-hidden className="h-1.5 bg-gradient-to-r from-brand-600 via-lime-400 to-signal-500" />
          <div className="grid grid-cols-12 gap-6 p-6">
            <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-brand-600 p-6 text-white">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-lime-300 uppercase">Industries</p>
                <p className="mt-3 font-display text-xl leading-snug font-semibold">
                  Components made to drawing for {industries.length} industries.
                </p>
              </div>
              <Link href="/industries" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime-300 hover:text-white">
                All industries <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="col-span-9 grid max-h-[min(70vh,34rem)] grid-cols-2 gap-1.5 overflow-y-auto pr-1 xl:grid-cols-3">
              {industries.map((ind) => {
                const Icon = industryIcons[ind.icon];
                return (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-brand-200 hover:bg-white hover:shadow-sm"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-lime-300">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-brand-950">{ind.name}</span>
                        <span className="mt-0.5 line-clamp-1 text-xs text-steel-500">{ind.summary}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        onClick={onMenuClick}
        className={cn(
          "fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-white transition duration-200 ease-out lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="px-4 pt-4 pb-32">
          <ul className="divide-y divide-steel-100 border-y border-steel-100">
            <li>
              <Link href="/" className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-brand-950">
                Home
              </Link>
            </li>
            {nav.map((item) =>
              item.href === "/industries" ? (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => setMobileInd((v) => !v)}
                    aria-expanded={mobileInd}
                    className="flex w-full items-center justify-between py-4 font-display text-2xl font-semibold text-brand-950"
                  >
                    {item.label}
                    <ChevronDown className={cn("size-5 text-steel-400 transition duration-200", mobileInd && "rotate-180")} aria-hidden />
                  </button>
                  <div
                    inert={!mobileInd}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                      mobileInd ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <ul className="mb-4 grid min-h-0 gap-1 overflow-hidden">
                      <li>
                        <Link href="/industries" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-600">
                          All industries <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </li>
                      {industries.map((ind) => {
                        const Icon = industryIcons[ind.icon];
                        return (
                          <li key={ind.slug}>
                            <Link
                              href={`/industries/${ind.slug}`}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-steel-700 active:bg-steel-50"
                            >
                              <Icon className="size-4 text-brand-500" aria-hidden />
                              {ind.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-2xl font-semibold",
                      isActive(item.href) ? "text-brand-600" : "text-brand-950",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <ul className="mt-6 grid grid-cols-2 gap-2">
            {moreNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded-xl bg-steel-50 px-3.5 py-3 text-sm font-semibold",
                    isActive(item.href) ? "text-brand-600" : "text-brand-950",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <Link href="/contact" className="flex h-13 items-center justify-center gap-2 rounded-full bg-lime-400 font-semibold text-brand-950">
              <FileUp className="size-5" aria-hidden /> Request a quote with drawings
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-[#073b1c]"
            >
              <WhatsAppIcon className="size-5" /> Send drawing on WhatsApp
            </a>
            <a href={mailtoQuote} className="flex h-13 items-center justify-center gap-2 rounded-full bg-brand-600 font-semibold text-white">
              <Mail className="size-5" aria-hidden /> Email your drawing
            </a>
            <a
              href={`tel:${site.phoneE164}`}
              className="flex h-13 items-center justify-center gap-2 rounded-full border border-steel-200 font-semibold text-brand-950"
            >
              <Phone className="size-5" aria-hidden /> {site.phoneDisplay}
            </a>
          </div>
          <p className="mt-6 text-center font-mono text-xs text-steel-500">{site.hours}</p>
        </nav>
      </div>
    </header>
  );
}
