import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "40px solid #caf300",
            opacity: 0.08,
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#e5e2e3",
            display: "flex",
          }}
        >
          CalcKaro
          <span style={{ color: "#caf300", marginLeft: 20 }}>SaveKaro</span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            color: "#c5c9ac",
            letterSpacing: 4,
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          Precision Financial Calculators
        </div>
      </div>
    ),
    { ...size }
  );
}
