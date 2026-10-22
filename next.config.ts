import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [70, 80],
    // One format and five widths keep Vercel's optimised-image cache small.
    // Sources are already WebP capped at 1920px (scripts/optimize-images.mjs),
    // so browsers without AVIF simply get the WebP source format.
    formats: ["image/avif"],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [256, 384],
    // File names never change in place: rename an image when replacing it.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      {
        source: "/2025/10/22/why-ubud-is-the-ultimate-destination-for-wellness-tourism-2",
        destination: "/journal/why-ubud-is-the-ultimate-destination-for-wellness-tourism",
        permanent: true,
      },
      {
        source: "/2025/10/22/discover-the-essence-of-wellness-in-ubud-2",
        destination: "/journal/discover-the-essence-of-wellness-in-ubud",
        permanent: true,
      },
      {
        source: "/2025/03/21/embracing-silence-and-renewal-in-bali-2",
        destination: "/journal/embracing-silence-and-renewal-in-bali",
        permanent: true,
      },
      { source: "/wa", destination: "https://wa.me/6285253861441", permanent: false },
      { source: "/wp-com", destination: "https://chat.whatsapp.com/JExE9t1AmDxKA7lQ4DHrxX", permanent: false },
      { source: "/wig", destination: "https://www.instagram.com/ranakamiwellness", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
