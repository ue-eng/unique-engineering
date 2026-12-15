import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em]",
        tone === "dark" ? "text-lime-400" : "text-brand-600",
      )}
    >
      <span aria-hidden className={cn("h-px w-6", tone === "dark" ? "bg-lime-400" : "bg-signal-500")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-5xl",
          tone === "dark" ? "text-white" : "text-brand-950",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-lg",
            tone === "dark" ? "text-brand-100/80" : "text-steel-600",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "className" | "children">;

const buttonBase =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98] whitespace-nowrap";
const buttonVariants = {
  primary: "bg-lime-400 text-brand-950 hover:bg-lime-300 shadow-[0_8px_24px_-8px_rgba(170,203,28,0.6)]",
  secondary: "bg-brand-600 text-white hover:bg-brand-700",
  ghost: "border border-current/20 text-current hover:bg-current/5",
  whatsapp: "bg-[#25D366] text-[#073b1c] hover:brightness-105",
};
const buttonSizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-6 text-[15px]" };

export function ButtonLink({ variant = "primary", size = "md", className, href = "#", children, ...rest }: ButtonProps) {
  const classes = cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  if (external) {
    return (
      <a href={href} className={classes} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
