import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  redirects: async () => [
    { source: "/about", destination: "/#about", permanent: true },
    { source: "/contact", destination: "/#contact", permanent: true },
    // temporary: becomes a list page once there are more articles
    { source: "/work", destination: "/#work", permanent: false },
  ],
};

const withMDX = createMDX();

export default withMDX(nextConfig);
