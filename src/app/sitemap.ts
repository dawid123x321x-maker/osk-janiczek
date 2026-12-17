import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/zapisy", "/demo-egzaminu", "/polityka-prywatnosci", "/regulamin"].map(
    (path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.6,
    }),
  );
}
