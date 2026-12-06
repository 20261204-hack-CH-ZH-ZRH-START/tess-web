import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Urbanist } from "next/font/google";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { TessSessionProvider } from "@/hooks/useTessSession";
import "@/styles/globals.css";

const urbanist = Urbanist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-urbanist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tess — The Trusted Vaccine Navigator | Swiss Pharmacy 2027",
  description:
    "Under-30-second Swiss pharmacy vaccination co-pilot uniting deterministic BAG Impfplan 2026 math, 26 cantonal T01 rules, KLV Art. 12a 2027, Booklet Relay, and Nemotron-3 voice diarization.",
  applicationName: "Tess Vaccine Navigator",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.svg", type: "image/svg+xml", sizes: "192x192" },
      { url: "/icons/icon-512.svg", type: "image/svg+xml", sizes: "512x512" },
    ],
    apple: [
      { url: "/icons/icon-192.svg", sizes: "192x192", type: "image/svg+xml" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Tess",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050808" },
    { media: "(prefers-color-scheme: light)", color: "#f2f6f5" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  const hdrs = await headers();
  const nonce = hdrs.get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      data-theme="dark"
      data-csp-nonce={nonce}
      className={`${urbanist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <TessSessionProvider>{children}</TessSessionProvider>
      </body>
    </html>
  );
}
