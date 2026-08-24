import { ImageResponse } from "next/og";

export const alt = "SBT Websites & Services — Build. Brand. Market. Grow.";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#040406",
          backgroundImage:
            "radial-gradient(60% 60% at 50% 0%, rgba(131,71,255,0.35) 0%, rgba(4,4,6,0) 70%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 24,
            background: "linear-gradient(135deg, #9a6dff 0%, #5f19cc 100%)",
            marginBottom: 40,
            fontSize: 44,
            fontWeight: 700,
            color: "white",
          }}
        >
          S
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 700,
            color: "white",
            letterSpacing: -2,
            display: "flex",
            textAlign: "center",
            padding: "0 60px",
          }}
        >
          BUILD. BRAND. MARKET. GROW.
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            color: "#b394ff",
            display: "flex",
          }}
        >
          SBT Websites &amp; Services
        </div>
      </div>
    ),
    { ...size }
  );
}
