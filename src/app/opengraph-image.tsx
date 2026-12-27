import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "KRYPTON Studio — World-class Tech Partner Engineering Your Digital Success";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          backgroundColor: "#f5f5f5",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          border: "4px solid #e5e5e5",
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                backgroundColor: "#0f172a",
                color: "#ffffff",
                fontSize: "24px",
                fontWeight: 800,
                padding: "10px 20px",
                letterSpacing: "2px",
                borderRadius: "6px",
              }}
            >
              KRYPTON
            </div>
            <div style={{ fontSize: "16px", color: "#64748b", fontWeight: 600, letterSpacing: "1px" }}>
              Kr · 36 STUDIO
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#0067F4",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 700,
              padding: "8px 16px",
              borderRadius: "20px",
              letterSpacing: "0.5px",
            }}
          >
            BUILDING BEYOND LIMITS
          </div>
        </div>

        {/* Center Main Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 900,
              color: "#0f172a",
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              maxWidth: "1000px",
            }}
          >
            World-class Tech Partner Engineering Your Digital Success
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#475569",
              lineHeight: 1.4,
              maxWidth: "900px",
            }}
          >
            Custom Web Development · High-Performance Next.js Architecture · AI Automation & UI/UX Design Systems
          </div>
        </div>

        {/* Bottom Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #cbd5e1", paddingTop: "24px" }}>
          <div style={{ fontSize: "18px", color: "#334155", fontWeight: 600 }}>
            krypton.studio
          </div>
          <div style={{ fontSize: "18px", color: "#0067F4", fontWeight: 750 }}>
            +91 90306 53454 · hello@krypton.studio
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
