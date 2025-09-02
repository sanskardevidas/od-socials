// sitemap.ts
import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://yourdomain.com/", priority: 1 },
    { url: "https://yourdomain.com/#services" },
    { url: "https://yourdomain.com/#work" },
    { url: "https://yourdomain.com/#testimonials" },
    { url: "https://yourdomain.com/#contact" }
  ];
}
