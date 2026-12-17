import { ImageResponse } from "next/og";

export const alt = "AMANO Technologies";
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
          padding: "72px",
          background: "#071a18",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#d7b46a", fontSize: 28, letterSpacing: 6 }}>AMANO TECHNOLOGIES</div>
        <div style={{ marginTop: 28, maxWidth: 980, fontSize: 68, lineHeight: 1.05 }}>
          Practical digital systems for Kenyan organisations
        </div>
      </div>
    ),
    { ...size },
  );
}
