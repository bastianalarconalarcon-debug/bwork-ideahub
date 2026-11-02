import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/site/MotionProvider";
import { site } from "@/config/site";
import { getDictionary } from "@/i18n";
import "./globals.css";

// HarmonyOS Sans recortada a latín (scripts/subset-fonts.mjs).
// Solo el peso de los titulares se precarga: es el que pinta el h1 (LCP). El resto llega después.
const harmony = localFont({
  variable: "--font-harmony",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/HarmonyOSSans-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/HarmonyOSSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/HarmonyOSSans-Medium.woff2", weight: "500", style: "normal" },
  ],
});
const harmonyDisplay = localFont({
  variable: "--font-harmony-display",
  display: "swap",
  src: [{ path: "../fonts/HarmonyOSSans-Medium.woff2", weight: "500", style: "normal" }],
});

const t = getDictionary();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: t.meta.title, template: `%s · ${site.name}` },
  description: t.meta.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    title: t.meta.title,
    description: t.meta.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  alternates: { canonical: "/" },
  ...(site.indexable ? {} : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#f6f5f2",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${harmony.variable} ${harmonyDisplay.variable} antialiased`}>
      <body className="min-h-full">
        {/* Sin JavaScript, el contenido que aparece al hacer scroll se muestra igual. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}canvas{display:none}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
