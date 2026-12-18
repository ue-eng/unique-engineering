"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion, mounted once in the root layout: smooth, weighted scrolling (Lenis), with in-page
 * anchor links scrolled under the fixed header, and --scroll-progress (0–1) on <html> for the header's
 * progress line. Scroll reveals and parallax live in PageMotion below.
 * With reduced motion, scrolling is native and nothing is animated.
 */
export function Motion() {
  const pathname = usePathname();

  // Smooth scrolling, created once.
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: true, autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Scroll progress for the header's progress line.
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}

/**
 * Scroll reveals and parallax for one page. Render it once at the end of a page, so it starts only after
 * that page has hydrated (changing elements earlier makes React report a hydration mismatch).
 * - [data-reveal]: fades and lifts in; [data-reveal="image"]: photo wipes in from below;
 *   [data-reveal="title"]: rises out of a mask; [data-reveal-stagger]: children one after another.
 * - [data-parallax="0.12"]: drifts against the scroll by that fraction.
 */
export function PageMotion() {
  // Parallax, on every frame that scrolls.
  useEffect(() => {
    const still = reducedMotion();
    let frame = 0;
    const update = () => {
      frame = 0;
      if (still) return;
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) continue;
        const speed = Number(el.dataset.parallax) || 0.1;
        const offset = (box.top + box.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Wait for the page to finish loading (and hydrating) before touching element styles.
    const start = () => onScroll();
    if (document.readyState === "complete") requestAnimationFrame(start);
    else window.addEventListener("load", start, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", start);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll reveals. Also picks up elements that arrive later (streamed content, re-renders).
  useEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    const seen = new WeakSet<Element>();
    const SELECTOR = "[data-reveal], [data-reveal-stagger] > *";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.shown = "";
          // Hand transitions back to the element's own hover effects once it has arrived.
          window.setTimeout(() => (el.dataset.revealed = ""), 1800);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const scan = (first: boolean) => {
      for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (seen.has(el)) continue;
        seen.add(el);
        if ("shown" in el.dataset) continue;
        // On first load, anything already on screen stays put: no flash.
        if (first && el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          el.dataset.shown = "";
          el.dataset.revealed = "";
          continue;
        }
        io.observe(el);
      }
    };

    scan(true);
    root.classList.add("reveal-ready");

    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan(false)));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(queued);
      mo.disconnect();
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
