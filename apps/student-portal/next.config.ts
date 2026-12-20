import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";
import path from "path";
import createBundleAnalyzer from "@next/bundle-analyzer";

loadEnvConfig(__dirname);

const withBundleAnalyzer = createBundleAnalyzer({
    enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
    transpilePackages: ["@repo/ui", "@repo/database", "@repo/types", "@repo/utils"],
    serverExternalPackages: ["ssh2", "mysql2", "sharp"],
    env: {
        JWT_SECRET: process.env.JWT_SECRET ?? "",
    },
    turbopack: {
        root: path.resolve(__dirname, "../../"),
    },
    webpack: (config, { isServer }) => {
        if (isServer) {
            config.externals = [
                ...(Array.isArray(config.externals) ? config.externals : [config.externals].filter(Boolean)),
                "sharp",
            ];
        }
        return config;
    },
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 2592000,
        remotePatterns: [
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
        ],
    },
};

export default withBundleAnalyzer(nextConfig);
