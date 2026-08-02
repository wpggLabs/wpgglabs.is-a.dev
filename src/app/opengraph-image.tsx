import { ImageResponse } from "next/og";

/**
 * The social preview, drawn at build time from the same palette as the city.
 * Original artwork — no screenshot, no third-party imagery.
 */
export const alt = "WPGG Labs — The City of Projects";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The card never changes between builds, so it is generated once at build time.
// This is also what lets the static export target emit it as a plain file.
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
          background:
            "linear-gradient(180deg, #03040a 0%, #070a14 42%, #131a33 52%, #06080f 70%, #04060c 100%)",
          position: "relative",
        }}
      >
        {/* neon bloom off the district */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 180,
            height: 300,
            background:
              "radial-gradient(50% 100% at 25% 100%, rgba(255,45,155,0.42), transparent 70%), radial-gradient(50% 100% at 76% 100%, rgba(38,230,255,0.36), transparent 70%)",
          }}
        />

        {/* kerb lines running to the vanishing point */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 0,
            height: 0,
            borderLeft: "600px solid transparent",
            borderRight: "600px solid transparent",
            borderBottom: "230px solid rgba(20,28,49,0.9)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            border: "2px solid rgba(38,230,255,0.55)",
            borderRadius: 18,
            padding: "44px 76px",
            background: "rgba(5,8,18,0.82)",
            boxShadow: "0 0 60px rgba(38,230,255,0.25)",
          }}
        >
          <div
            style={{
              fontSize: 26,
              letterSpacing: 14,
              color: "#ff2d9b",
              textTransform: "uppercase",
            }}
          >
            Welcome to
          </div>
          <div
            style={{
              fontSize: 116,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#ffffff",
              lineHeight: 1.05,
            }}
          >
            WPGG LABS
          </div>
          <div style={{ fontSize: 34, letterSpacing: 8, color: "#26e6ff", marginTop: 6 }}>
            THE CITY OF PROJECTS
          </div>
        </div>

        <div
          style={{
            marginTop: 34,
            fontSize: 27,
            color: "#a8b1cf",
            letterSpacing: 1,
          }}
        >
          Independent software built in public, one experiment at a time.
        </div>
      </div>
    ),
    size,
  );
}
