import type { MetadataRoute } from "next";

const url = (pathname: string) =>
  new URL(pathname, process.env.NEXT_PUBLIC_BASE_URL).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: url("/"),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: url("/work/how-this-site-is-built"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: url("/about"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/contact"),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];
}
