import { ImageResponse } from "next/og";

export const alt = "Ali Hassanen software engineering portfolio";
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
          justifyContent: "center",
          background: "#000800",
          color: "#00ff41",
          padding: 72,
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8 }}>GIZA, EGYPT</div>
        <div style={{ fontSize: 72, marginTop: 18 }}>Ali Mohamed Hassanen</div>
        <div style={{ fontSize: 32, marginTop: 18, color: "#d7ffd7" }}>
          Software Engineering Portfolio
        </div>
      </div>
    ),
    size,
  );
}
