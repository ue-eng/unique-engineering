"use client";

import { useEffect } from "react";

/**
 * Fades and lifts every [data-reveal] element into place as it scrolls into view.
 * Without JavaScript (or with reduced motion) everything simply shows.
 * Children of a [data-reveal-stagger] parent come in one after another.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger] > *"));

    els.forEach((el) => {
      const parent = el.parentElement;
      if (parent?.hasAttribute("data-reveal-stagger")) {
        const i = Array.prototype.indexOf.call(parent.children, el);
        el.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
      }
      // Anything already on screen stays visible: no flash on load.
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.dataset.shown = "";
        el.dataset.revealed = "";
        el.style.transitionDelay = "";
      }
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.shown = "";
          io.unobserve(el);
          // Hand transitions back to the element's own hover effects once it has arrived.
          window.setTimeout(() => {
            el.dataset.revealed = "";
            el.style.transitionDelay = "";
          }, 1400);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.filter((el) => !("shown" in el.dataset)).forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
