import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/components/ui";

/**
 * A photo that stays still while the page scrolls past it.
 * The section clips a viewport-sized fixed layer (clip-path does not trap position: fixed),
 * so it works on iOS too, unlike background-attachment: fixed.
 */
export function FixedBackdrop({
  src,
  alt,
  preload = false,
  position = "50% 50%",
  overlay,
  className,
  id,
  children,
}: {
  src: StaticImageData;
  alt: string;
  preload?: boolean;
  position?: string;
  overlay?: ReactNode;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative [clip-path:inset(0)]", className)}>
      <div aria-hidden={alt === "" ? true : undefined} className="fixed inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
        {overlay}
      </div>
      <div className="relative">{children}</div>
    </section>
  );
}
