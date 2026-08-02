"use client";

import { useScene } from "@/context/ScenePreferencesContext";

/**
 * The figure standing in the intersection. Atmosphere, not an avatar: no face,
 * no customisation, no controls — it exists to give the frame a human scale and
 * to make the visitor feel placed inside the street rather than in front of it.
 */
export function VisitorSilhouette() {
  const { motion } = useScene();
  const idle = motion === "full";

  return (
    <div
      className="layer"
      style={{ zIndex: "var(--z-visitor)" }}
      aria-hidden="true"
    >
      {/* Small, and standing back near the crossing rather than looming in the
          foreground — the figure is there to give the street a human scale, not
          to be the subject of the shot. */}
      <div
        className="absolute -translate-x-1/2"
        style={{
          left: "47%",
          bottom: "17%",
          width: "2.1%",
          height: "13%",
          animation: idle ? "bob 6.5s ease-in-out infinite" : "none",
        }}
      >
        <svg viewBox="0 0 40 120" className="h-full w-full">
          <defs>
            <linearGradient id="visitor-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a0d18" />
              <stop offset="100%" stopColor="#04060c" />
            </linearGradient>
            {/* rim light picked up from the signs on either side */}
            <linearGradient id="visitor-rim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff2d9b" stopOpacity="0.55" />
              <stop offset="50%" stopColor="transparent" stopOpacity="0" />
              <stop offset="100%" stopColor="#26e6ff" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          {/* head, shoulders, long coat */}
          <circle cx="20" cy="12" r="7" fill="url(#visitor-body)" />
          <path
            d="M20 19 c-8 0 -12 6 -13 13 l-2 34 c0 3 1 5 3 5 l3 30 c0 2 1 3 3 3 l4 0 l1 -28 l2 0 l1 28 l4 0 c2 0 3 -1 3 -3 l3 -30 c2 0 3 -2 3 -5 l-2 -34 c-1 -7 -5 -13 -13 -13 Z"
            fill="url(#visitor-body)"
          />
          {/* the rim, drawn as a stroke over the same outline */}
          <path
            d="M20 19 c-8 0 -12 6 -13 13 l-2 34 c0 3 1 5 3 5 l3 30"
            fill="none"
            stroke="url(#visitor-rim)"
            strokeWidth="1.4"
          />
          <path
            d="M20 19 c8 0 12 6 13 13 l2 34 c0 3 -1 5 -3 5 l-3 30"
            fill="none"
            stroke="url(#visitor-rim)"
            strokeWidth="1.4"
          />
          <circle cx="20" cy="12" r="7" fill="none" stroke="url(#visitor-rim)" strokeWidth="1.1" />
        </svg>

        {/* reflection in the wet road */}
        <div
          className="absolute inset-x-0"
          style={{
            top: "100%",
            height: "44%",
            background:
              "linear-gradient(180deg, rgba(10,14,26,0.5), transparent 78%)",
            transform: "scaleY(-1)",
            filter: "blur(2.5px)",
            opacity: 0.5,
            maskImage: "linear-gradient(180deg, rgba(0,0,0,0.7), transparent)",
          }}
        />
      </div>
    </div>
  );
}
