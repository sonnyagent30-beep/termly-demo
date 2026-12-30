import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";
import { brand } from "@/data/demo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sonnyagent30-beep.github.io"),
  title: {
    default: `${brand.product} — school fees demo`,
    template: `%s · ${brand.product}`,
  },
  description:
    "A front-end concept of a school fees desk for Nigerian private schools — term bills, the student roll, a billing preview and a payments ledger. Prototype with invented data.",
  applicationName: brand.product,
  // basePath is not applied to absolute icon paths, so it is spelled out.
  icons: { icon: "/termly-demo/favicon.svg" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: `${brand.product} — school fees demo`,
    description: brand.prototypeNote,
  },
};

export const viewport: Viewport = {
  themeColor: "#FBFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
