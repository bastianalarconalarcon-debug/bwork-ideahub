import type { Metadata } from "next";
import { Analytics } from "@/components/analytics/Analytics";

// Versiones livianas para incrustar como iframe (HubSpot, WordPress del partner, etc.).
// Sin nav ni footer; los eventos se envían también a la página contenedora por postMessage.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function EmbedLayout({ children }: LayoutProps<"/embed">) {
  return (
    <>
      <Analytics />
      {children}
    </>
  );
}
