import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

/** Imagen Open Graph con el render del IdeaHub, el logo BWork y el titular de la página. */
export async function renderOg({ eyebrow, headline }: { eyebrow: string; headline: string }) {
  const root = process.cwd();
  const [medium, light, poster, huawei] = await Promise.all([
    readFile(path.join(root, "src/fonts/og/HarmonyOS_Sans_Medium.ttf")),
    readFile(path.join(root, "src/fonts/og/HarmonyOS_Sans_Light.ttf")),
    readFile(path.join(root, "public/sequence/poster.jpg")),
    readFile(path.join(root, "public/assets/brand/huawei-color.png")),
  ]);
  const posterSrc = `data:image/jpeg;base64,${poster.toString("base64")}`;
  const huaweiSrc = `data:image/png;base64,${huawei.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F6F5F2", fontFamily: "Harmony", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={posterSrc} width={1200} height={675} style={{ position: "absolute", top: 40, left: 180, width: 1020, height: 574, opacity: 1 }} alt="" />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #F6F5F2 32%, rgba(246,245,242,0) 72%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
            <svg viewBox="0 0 48 64" width="30" height="40">
              <rect x="0" y="0" width="9" height="64" rx="2" fill="#1D1D1F" />
              <rect x="4.5" y="26.5" width="39" height="33" rx="7" fill="none" stroke="#1D1D1F" strokeWidth="9" />
              <circle cx="24" cy="26.5" r="2.4" fill="#C9B38A" />
            </svg>
            <span style={{ color: "#1D1D1F", fontSize: 46, letterSpacing: "-0.045em", lineHeight: 1, marginBottom: -6 }}>
              {site.name.toLowerCase()}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
            <span style={{ color: "#75603F", fontSize: 26 }}>{eyebrow}</span>
            <span style={{ color: "#1D1D1F", fontSize: 76, lineHeight: 1.02, letterSpacing: "-0.04em", marginTop: 14, whiteSpace: "pre-wrap" }}>
              {headline}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ color: "#6E6E73", fontSize: 16, letterSpacing: "0.12em", fontFamily: "HarmonyLight" }}>PARTNER AUTORIZADO</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={huaweiSrc} width={146} height={32} alt="Huawei" />
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Harmony", data: medium, weight: 500 },
        { name: "HarmonyLight", data: light, weight: 300 },
      ],
    },
  );
}
