/* eslint-disable @typescript-eslint/no-var-requires */
const { withSentryConfig } = require("@sentry/nextjs");
const { i18n } = require("./next-i18next.config");
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

const package = require("./package.json");
const path = require("path");
const isSentryActive = !!(
  process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN
);

const withBundle = (config) => {
  if (process.env.NODE_ENV !== "production") {
    return withBundleAnalyzer(config);
  }
  if (!isSentryActive) return { ...config, output: "standalone" };
  return withSentryConfig(
    { ...config, sentry: { hideSourceMaps: true }, output: "standalone" },
    {
      release: package.name + "@" + package.version,
      silent: false,
      hideSourceMaps: true,
    }
  );
};

/** @type {import('next').NextConfig} */
module.exports = withBundle({
  i18n: {
    ...i18n,
    defaultLocale: "fr",
    localeDetection: false,
  },
  trailingSlash: true,
  // images: {
  //   domains: [""],
  // },
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
});
