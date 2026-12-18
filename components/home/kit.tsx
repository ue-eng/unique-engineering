import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/components/ui";

/** Small label above a section title: a square marker and spaced capitals. */
export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase",
        light ? "text-white/80" : "text-ink/70",
      )}
    >
      <span aria-hidden className={cn("h-0.5 w-6", light ? "bg-white" : "bg-brand-600")} />
      {children}
    </p>
  );
}

/** Extra-bold section title. */
export function BigTitle({ children, className, light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <h2
      className={cn(
        "mt-5 font-display text-[2rem] leading-[0.98] font-extrabold tracking-[-0.025em] text-balance uppercase sm:text-5xl lg:text-[3.6rem]",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Black pill link with a round arrow, as on the reference site. */
export function PillLink({
  href,
  children,
  tone = "ink",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "ink" | "light" | "outline";
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex h-13 items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-[15px] font-bold whitespace-nowrap transition duration-300",
        tone === "ink" && "bg-ink text-white hover:bg-brand-600",
        tone === "light" && "bg-white text-ink hover:bg-white/85",
        tone === "outline" && "border-2 border-ink/80 text-ink hover:bg-ink hover:text-white",
        className,
      )}
    >
      {children}
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-full transition duration-300 group-hover:rotate-45",
          tone === "ink" && "bg-white text-ink",
          tone === "light" && "bg-ink text-white",
          tone === "outline" && "bg-ink text-white group-hover:bg-white group-hover:text-ink",
        )}
      >
        <ArrowUpRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}
