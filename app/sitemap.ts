import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/beispielbericht`, priority: 0.8 },
    { url: `${site.url}/impressum`, priority: 0.2 },
    { url: `${site.url}/datenschutz`, priority: 0.2 },
    { url: `${site.url}/agb`, priority: 0.2 },
  ]
}
