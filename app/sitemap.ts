import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/capabilities",
    "/heatsinks",
    "/crusher-machines",
    "/hvac",
    "/industries",
    "/work",
    "/contact",
    "/special-machines",
    "/inspection",
    "/quality",
    "/infrastructure",
  ];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/heatsinks" || p === "/industries" ? 0.9 : 0.8,
    })),
    ...industries.map((i) => ({
      url: `${site.url}/industries/${i.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
