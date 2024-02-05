/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.NEXT_PUBLIC_PUBLIC_URL,
  generateRobotsTxt: true, // (optional)
  generateIndexSitemap: false,
  sitemapSize: 1000,
};

module.exports = config;
