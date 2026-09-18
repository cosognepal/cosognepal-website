import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/programs/code-for-charity",
        destination: "/focus/charity",
        permanent: true,
      },
      {
        source: "/programs/cs-awareness",
        destination: "/focus/schools",
        permanent: true,
      },
      {
        source: "/programs/skill-development",
        destination: "/focus/skills",
        permanent: true,
      },
      {
        source: "/programs/code-for-charity/web-development",
        destination: "/programs/web-development-wordpress",
        permanent: true,
      },
      {
        source: "/featured",
        destination: "/about/press",
        permanent: true,
      },
      {
        source: "/events/summerprogram",
        destination: "https://summercamp.cosognepal.org",
        permanent: true,
      },
      {
        source: "/programs/tech-paila",
        destination: "https://techpaila.cosognepal.org",
        permanent: false,
      },
      {
        source: "/techpaila",
        destination: "https://techpaila.cosognepal.org",
        permanent: false,
      },
      {
        source: "/discord",
        destination: "https://discord.gg/6KX7p3qhQn",
        permanent: false,
      },
      {
        source: "/whatsapp",
        destination: "https://chat.whatsapp.com/FpMFQuijM1jJqZvAbSBw0W",
        permanent: false,
      },
      {
        source: "/instagram",
        destination: "https://www.instagram.com/cosognepal",
        permanent: false,
      },
      {
        source: "/facebook",
        destination: "https://www.facebook.com/Cosognepal",
        permanent: false,
      },
      {
        source: "/linkedin",
        destination: "https://linkedin.com/company/cosognepal",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "cdn.hashnode.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
