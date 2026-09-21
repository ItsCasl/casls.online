import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: "https://casls.online", lastModified },
    { url: "https://casls.online/impressum", lastModified },
    { url: "https://casls.online/datenschutz", lastModified },
  ];
}
