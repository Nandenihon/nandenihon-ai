import type { NextConfig } from "next";
import path from "path";
import createBundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const uploadUrl = process.env.NEXT_PUBLIC_UPLOAD_BASE_URL;
const studentPortalUrl = (
  process.env.NEXT_PUBLIC_STUDENT_PORTAL_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://student.nandenihon.com")
).replace(/\/$/, "");
const legacyUploadHosts = new Set(["nandenihon.com", "www.nandenihon.com"]);

function createUploadImagePattern(value: string | undefined, pathname?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (legacyUploadHosts.has(url.hostname)) {
      return null;
    }
    return {
      protocol: url.protocol.replace(":", "") as "http" | "https",
      hostname: url.hostname,
      port: url.port,
      pathname: pathname || `${url.pathname.replace(/\/$/, "") || ""}/**`,
    };
  } catch {
    return null;
  }
}

const uploadImagePatterns = [
  createUploadImagePattern(apiUrl, "/uploads/**"),
  createUploadImagePattern(uploadUrl),
].filter((pattern): pattern is NonNullable<typeof pattern> => Boolean(pattern));

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/database", "@repo/types", "@repo/utils"],
  serverExternalPackages: ["ssh2", "mysql2", "sharp"],
  turbopack: {
    root: path.resolve(__dirname, "../../"),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "nandenihon.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.nandenihon.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "**.r2.dev",
        pathname: "/**",
      },
      ...uploadImagePatterns,
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/class/:flow(register|quiz|result|payment|confirm|submitted|information-and-rules)",
        destination: `${studentPortalUrl}/register`,
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig as Parameters<typeof withBundleAnalyzer>[0]) as NextConfig;
