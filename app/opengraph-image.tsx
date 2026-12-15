import { ImageResponse } from "next/og";

export const alt = "Unique Engineers: fabrication, precision machining and heatsinks, made to your drawing in India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#0e0c26",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 4, color: "#bfdb3a" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#bfdb3a" }} />
          UNIQUE ENGINEERS · VADODARA, INDIA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Your drawing,</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#bfdb3a" }}>
            made precisely in India.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#c5c1e9" }}>
            Fabrication · CNC machining · Heatsinks · Special-purpose machines
          </div>
        </div>
        <div style={{ display: "flex", height: 10, width: "100%" }}>
          <div style={{ flex: 3, background: "#3a3184" }} />
          <div style={{ flex: 2, background: "#aacb1c" }} />
          <div style={{ flex: 1, background: "#ee7d22" }} />
        </div>
      </div>
    ),
    size,
  );
}
