import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { homeOnlyPreview, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (homeOnlyPreview) return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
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
