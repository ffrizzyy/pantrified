import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import { Pwa } from "@/components/Pwa";
import { withBasePath } from "@/lib/basePath";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700"],
});

const shareTitle = "Pantrified — masak dari isi kulkas";
const shareDescription =
  "Foto kulkas jadi tiga rencana makan dan satu daftar belanja sesuai budget.";

export const metadata: Metadata = {
  // Absolute origin so shared links resolve even though the app lives under a subpath.
  metadataBase: new URL("https://ffrizzyy.github.io"),
  title: "Pantrified",
  applicationName: "Pantrified",
  description: shareDescription,
  manifest: withBasePath("/manifest.webmanifest"),
  appleWebApp: {
    capable: true,
    title: "Pantrified",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: withBasePath("/icon.svg"), type: "image/svg+xml" }],
    apple: withBasePath("/apple-touch-icon.png"),
  },
  openGraph: {
    type: "website",
    siteName: "Pantrified",
    locale: "id_ID",
    url: withBasePath("/"),
    title: shareTitle,
    description: shareDescription,
    images: [
      {
        url: withBasePath("/og.png"),
        width: 1200,
        height: 630,
        alt: "Pantrified: masak dari isi kulkas.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [withBasePath("/og.png")],
  },
};

export const viewport: Viewport = {
  // Light is the product default; `UiProvider` swaps this meta when dark is chosen.
  themeColor: "#f7f1e7",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeBoot = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("pantrified.theme");var dark=t==="dark";d.dataset.theme=dark?"dark":"light";d.style.colorScheme=dark?"dark":"light";var setMeta=function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=dark?"#121a16":"#f7f1e7";};setMeta();document.addEventListener("DOMContentLoaded",setMeta);var l=localStorage.getItem("pantrified.locale");if(l==="en"||l==="id")d.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <Pwa />
        {children}
      </body>
    </html>
  );
}
