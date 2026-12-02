import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "VentureForge AI — From idea to investor-ready business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card generated at the edge (used by WhatsApp, LinkedIn, X, Slack…). */
export default async function OgImage() {
  const iconData = await fetch(new URL("./icon.png", import.meta.url)).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#050807",
          backgroundImage: "linear-gradient(135deg, #0d3326 0%, #050807 45%, #050807 60%, #1d1240 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iconData as unknown as string} alt="VentureForge AI" width={56} height={56} style={{ borderRadius: 16 }} />
          <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em", display: "flex" }}>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>Venture</span>
            <span style={{ color: "#FF9E01", fontWeight: 800 }}>Forge</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, display: "flex", flexDirection: "column" }}>
            <span>Turn any idea into an</span>
            <span style={{ color: "#2EE59D" }}>investor-ready business.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(255,255,255,0.65)", display: "flex" }}>
            Web-researched market sizing · competitors · financials · roadmap
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "rgba(255,255,255,0.75)" }}>
          {["14 analysis sections", "Cited sources", "~1 minute", "Built for India"].map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.05)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
