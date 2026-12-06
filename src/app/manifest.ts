import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tess — The Trusted Vaccine Navigator",
    short_name: "Tess",
    description:
      "Swiss pharmacy vaccination decision support: 26 cantons, BAG Impfplan 2026, KLV Art. 12a 2027, Booklet Relay, and Nemotron-3 voice diarization.",
    start_url: "/",
    display: "standalone",
    background_color: "#050808",
    theme_color: "#050808",
    orientation: "any",
    categories: ["medical", "health", "productivity"],
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
