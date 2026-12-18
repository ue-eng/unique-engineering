"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { homeNav, homeOnlyPreview, mailtoQuote, nav, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { cn } from "./ui";

type Item = { label: string; href: string };

/** Smooth-scroll to an in-page section under the fixed header (Lenis when running, native otherwise). */
function goTo(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  document.documentElement.style.overflow = "";
  window.__lenis?.start();
  if (window.__lenis) window.__lenis.scrollTo(target);
  else target.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
}

export function SiteHeader() {
  const pathname = usePathname();
  const items: readonly Item[] = homeOnlyPreview ? homeNav : nav;

  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");

  // Close the menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Underline the menu item for the section in the middle of the screen (in-page menu only).
  useEffect(() => {
    const targets = items
      .filter((i) => i.href.startsWith("#"))
      .map((i) => document.querySelector<HTMLElement>(i.href))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items, pathname]);

  // Freeze the page behind the open menu.
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onItem = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#")) return setOpen(false);
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => goTo(href));
  };

  const isActive = (href: string) =>
    href.startsWith("#") ? section === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* A plain white bar: logo on the left, uppercase links on the right. */}
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-24 lg:px-12">
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="shrink-0"
            onClick={(e) =>
              pathname === "/" &&
              (e.preventDefault(), window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))
            }
          >
            <Image src="/logo-transparent.png" alt={site.name} width={678} height={261} preload className="h-12 w-auto lg:h-16" />
          </Link>

          <nav aria-label="Main" className="hidden h-full min-[1150px]:block">
            <ul className="flex h-full items-center gap-2 xl:gap-4">
              {items.map((item) => (
                <li key={item.href} className="h-full">
                  <Link
                    href={item.href}
                    onClick={(e) => onItem(e, item.href)}
                    aria-current={isActive(item.href) ? "true" : undefined}
                    className="group relative flex h-full items-center px-2 text-[15px] font-medium tracking-[0.02em] text-ink uppercase xl:text-[17px] transition-colors hover:text-brand-600"
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[3px] bg-brand-600 transition-transform duration-300",
                        isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label="Open menu"
            className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-md text-ink transition-colors hover:bg-ink/5 min-[1150px]:hidden"
          >
            <span className="h-0.5 w-6 rounded-full bg-current" />
            <span className="h-0.5 w-6 rounded-full bg-current" />
            <span className="h-0.5 w-6 rounded-full bg-current" />
          </button>
        </div>
      </header>

      {/* Full-screen menu (phones and tablets) */}
      <div
        id="site-menu"
        inert={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-white transition-[clip-path] duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] min-[1150px]:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-20 items-center justify-between px-5 sm:px-8">
          <Image src="/logo-transparent.png" alt="" width={678} height={261} className="h-12 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-12 items-center justify-center rounded-full bg-ink/5 text-ink hover:bg-ink/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Menu" className="flex-1 overflow-y-auto px-5 pt-6 sm:px-8">
          <ul>
            {items.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-ink/10">
                <Link
                  href={item.href}
                  onClick={(e) => onItem(e, item.href)}
                  style={{ transitionDelay: open ? `${180 + i * 50}ms` : "0ms" }}
                  className={cn(
                    "flex items-center justify-between py-4 font-display text-[2rem] leading-none font-extrabold tracking-[-0.02em] text-ink uppercase transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-5xl",
                    open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="size-6 text-brand-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid grid-cols-3 gap-2 px-5 pt-4 pb-8 sm:px-8" style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-ink text-sm font-bold text-white">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </a>
          <a href={`tel:${site.phoneE164}`} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-ink/5 text-sm font-bold text-ink">
            <Phone className="size-5" aria-hidden /> Call
          </a>
          <a href={mailtoQuote} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-ink/5 text-sm font-bold text-ink">
            <Mail className="size-5" aria-hidden /> Email
          </a>
        </div>
      </div>
    </>
  );
}
