import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "KRYPTON — Engineering Digital Products Built to Lead";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          backgroundColor: "#061329",
          backgroundImage:
            "radial-gradient(circle at 86% 18%, rgba(34, 224, 255, 0.18), transparent 44%), radial-gradient(circle at 14% 88%, rgba(22, 101, 245, 0.24), transparent 48%), linear-gradient(145deg, #050f22 0%, #061329 52%, #0c234a 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
          overflow: "hidden",
          border: "1px solid rgba(199, 220, 247, 0.16)",
        }}
      >
        {/* Decorative Giant Faceted K Watermark */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 100 100"
          style={{
            position: "absolute",
            right: "-36px",
            top: "105px",
            opacity: 0.08,
          }}
        >
          <polygon points="0,0 26,0 26,42 0,100" fill="#22E0FF" />
          <polygon points="65,0 100,0 26,42" fill="#26E4FF" />
          <polygon points="100,0 26,79.5 0,100 26,42" fill="#1665F5" />
          <polygon points="0,100 26,79.5 26,100" fill="#1038B8" />
          <polygon points="58.2,55.3 100,100 40.8,74" fill="#0EC7FF" />
          <polygon points="40.8,74 100,100 64.8,100" fill="#1854E0" />
        </svg>

        {/* Top Header Lockup */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg width="52" height="52" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="ogStem" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22E0FF" />
                  <stop offset="55%" stopColor="#0AB8FF" />
                  <stop offset="100%" stopColor="#1665F5" />
                </linearGradient>
                <linearGradient id="ogArmTop" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#26E4FF" />
                  <stop offset="100%" stopColor="#0BB6FF" />
                </linearGradient>
                <linearGradient id="ogArmRibbon" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1A75FF" />
                  <stop offset="100%" stopColor="#164BD0" />
                </linearGradient>
                <linearGradient id="ogBevel" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1D54E8" />
                  <stop offset="100%" stopColor="#1038B8" />
                </linearGradient>
                <linearGradient id="ogLegTop" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#0EC7FF" />
                  <stop offset="100%" stopColor="#0095F6" />
                </linearGradient>
                <linearGradient id="ogLegBottom" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1854E0" />
                  <stop offset="100%" stopColor="#1137A8" />
                </linearGradient>
              </defs>
              <polygon points="0,0 26,0 26,42 0,100" fill="url(#ogStem)" />
              <polygon points="65,0 100,0 26,42" fill="url(#ogArmTop)" />
              <polygon points="100,0 26,79.5 0,100 26,42" fill="url(#ogArmRibbon)" />
              <polygon points="0,100 26,79.5 26,100" fill="url(#ogBevel)" />
              <polygon points="58.2,55.3 100,100 40.8,74" fill="url(#ogLegTop)" />
              <polygon points="40.8,74 100,100 64.8,100" fill="url(#ogLegBottom)" />
            </svg>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 600,
                color: "#EAF4FF",
                letterSpacing: "0.26em",
              }}
            >
              KRYPTON
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(22, 101, 245, 0.16)",
              border: "1px solid rgba(34, 224, 255, 0.34)",
              color: "#EAF4FF",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "#22E0FF",
              }}
            />
            ENGINEERING · AI · DESIGN
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "72px",
              height: "4px",
              borderRadius: "999px",
              backgroundImage: "linear-gradient(90deg, #22E0FF 0%, #1665F5 100%)",
            }}
          />
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            KRYPTON — Engineering Digital Products Built to Lead
          </div>
          <div
            style={{
              fontSize: "23px",
              color: "#B6D0F5",
              lineHeight: 1.45,
              maxWidth: "820px",
              fontWeight: 400,
            }}
          >
            Full-Stack Web Engineering · High-Velocity Next.js Systems · AI
            Automation &amp; Precision UI/UX Craft
          </div>
        </div>

        {/* Bottom Architectural Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(199, 220, 247, 0.18)",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              color: "#8FB1E3",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            krypton.studio
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "19px",
              fontWeight: 700,
            }}
          >
            <span style={{ color: "#22E0FF" }}>+91 90306 53454</span>
            <span style={{ color: "rgba(199, 220, 247, 0.35)" }}>·</span>
            <span style={{ color: "#EAF4FF" }}>hello@krypton.studio</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
