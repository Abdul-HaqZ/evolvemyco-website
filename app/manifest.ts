import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EvolveMyCo — Websites, Business Systems & AI Integration",
    short_name: "evolvemyco",
    description: "Websites, management systems and AI-powered tools for shops, mills, traders and new online businesses.",
    start_url: "/en",
    display: "standalone",
    background_color: "#EDEEE8",
    theme_color: "#444233",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
