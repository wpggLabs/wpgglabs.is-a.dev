import { ImageResponse } from "next/og";

export const alt = "wpggLabs — Somewhere on the internet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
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
          background: "#090908",
          color: "#ece7da",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 168,
            height: 7,
            marginBottom: 28,
          }}
        >
          <div style={{ flex: 1, background: "#c99b52" }} />
          <div style={{ flex: 1, background: "#829c86" }} />
          <div style={{ flex: 1, background: "#7f91a4" }} />
          <div style={{ flex: 1, background: "#b86f62" }} />
        </div>
        <div style={{ fontSize: 108, letterSpacing: -3, lineHeight: 1 }}>
          wpggLabs
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 28,
            fontFamily: "monospace",
            letterSpacing: 3,
            color: "#9a9487",
          }}
        >
          Somewhere on the internet.
        </div>
      </div>
    ),
    size,
  );
}
