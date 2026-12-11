import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt = `${site.name} — ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3fbfd",
          color: "#0b1f24",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#0891b2" }}>MSY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 58, lineHeight: 1.1, maxWidth: 900 }}>
            {site.headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 24,
              color: "#4d6d75",
              maxWidth: 820,
            }}
          >
            {site.name} · Odoo · Python · Business Automation
          </div>
        </div>
      </div>
    ),
    size,
  );
}
