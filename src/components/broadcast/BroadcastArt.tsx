import type { ArtKind } from "@/lib/broadcast";

export function BroadcastArt({ kind }: { kind: ArtKind | "star" }) {
  switch (kind) {
    case "crt":
      return (
        <svg className="bc-art" viewBox="0 0 180 132" fill="none" aria-hidden="true">
          <rect x="20" y="14" width="140" height="90" stroke="#ece7da" strokeWidth="1.5" />
          <rect x="30" y="24" width="120" height="70" stroke="#9a9487" strokeWidth="1" />
          <line x1="66" y1="104" x2="54" y2="120" stroke="#ece7da" strokeWidth="1.5" />
          <line x1="114" y1="104" x2="126" y2="120" stroke="#ece7da" strokeWidth="1.5" />
          <line x1="42" y1="120" x2="138" y2="120" stroke="#ece7da" strokeWidth="1.5" />
          <path d="M44 48h46M44 61h28" stroke="#ece7da" strokeWidth="1.5" />
          <rect className="bc-blink" x="78" y="54" width="8" height="10" fill="#c99b52" />
          <circle cx="140" cy="98" r="2" fill="#829c86" />
        </svg>
      );
    case "mirror":
      return (
        <svg className="bc-art-sm" viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect x="26" y="18" width="64" height="64" stroke="#ece7da" strokeWidth="1.4" />
          <rect x="50" y="38" width="64" height="64" stroke="#9a9487" strokeWidth="1" />
          <line x1="70" y1="6" x2="70" y2="114" stroke="#706c62" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="14" y1="60" x2="126" y2="60" stroke="#706c62" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    case "globe":
      return (
        <svg className="bc-art-full" viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <circle cx="90" cy="90" r="64" stroke="#ece7da" strokeWidth="1.2" />
          <ellipse cx="90" cy="90" rx="64" ry="22" stroke="#9a9487" strokeWidth="0.9" />
          <ellipse cx="90" cy="90" rx="28" ry="64" stroke="#9a9487" strokeWidth="0.9" />
          <ellipse
            cx="90"
            cy="90"
            rx="82"
            ry="20"
            transform="rotate(-22 90 90)"
            stroke="#7f91a4"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle cx="164" cy="62" r="3.5" fill="#ece7da" />
        </svg>
      );
    case "floppy":
      return (
        <svg className="bc-art-sm" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M18 14h74l14 14v78H18V14Z" stroke="#ece7da" strokeWidth="1.5" />
          <rect x="34" y="14" width="44" height="30" stroke="#ece7da" strokeWidth="1.1" />
          <rect x="60" y="20" width="10" height="18" fill="#7f91a4" />
          <rect x="30" y="62" width="60" height="44" stroke="#9a9487" strokeWidth="1" />
          <line x1="38" y1="77" x2="82" y2="77" stroke="#9a9487" strokeWidth="1" />
          <line x1="38" y1="88" x2="68" y2="88" stroke="#706c62" strokeWidth="1" />
        </svg>
      );
    case "dialog":
      return (
        <svg className="bc-art" viewBox="0 0 180 102" fill="none" aria-hidden="true">
          <rect x="12" y="12" width="156" height="78" stroke="#ece7da" strokeWidth="1.5" />
          <line x1="12" y1="30" x2="168" y2="30" stroke="#ece7da" strokeWidth="1" />
          <rect x="22" y="18" width="6" height="6" fill="#c99b52" />
          <rect x="34" y="18" width="6" height="6" fill="#706c62" />
          <line x1="30" y1="49" x2="128" y2="49" stroke="#9a9487" strokeWidth="1.2" />
          <line x1="30" y1="61" x2="96" y2="61" stroke="#706c62" strokeWidth="1.2" />
          <rect x="120" y="65" width="34" height="14" stroke="#ece7da" strokeWidth="1" />
        </svg>
      );
    case "hourglass":
      return (
        <svg
          className="bc-art-sm"
          viewBox="0 0 80 100"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="14" y="10" width="52" height="5" fill="#ece7da" />
          <rect x="14" y="85" width="52" height="5" fill="#ece7da" />
          <rect x="18" y="15" width="5" height="22" fill="#ece7da" />
          <rect x="57" y="15" width="5" height="22" fill="#ece7da" />
          <rect x="23" y="37" width="5" height="7" fill="#ece7da" />
          <rect x="52" y="37" width="5" height="7" fill="#ece7da" />
          <rect x="28" y="44" width="5" height="6" fill="#ece7da" />
          <rect x="47" y="44" width="5" height="6" fill="#ece7da" />
          <rect x="33" y="50" width="5" height="5" fill="#ece7da" />
          <rect x="42" y="50" width="5" height="5" fill="#ece7da" />
          <rect x="28" y="55" width="5" height="6" fill="#ece7da" />
          <rect x="47" y="55" width="5" height="6" fill="#ece7da" />
          <rect x="23" y="61" width="5" height="7" fill="#ece7da" />
          <rect x="52" y="61" width="5" height="7" fill="#ece7da" />
          <rect x="18" y="68" width="5" height="17" fill="#ece7da" />
          <rect x="57" y="68" width="5" height="17" fill="#ece7da" />
          <rect x="27" y="29" width="26" height="5" fill="#c99b52" />
          <rect x="39" y="56" width="2" height="22" fill="#c99b52" />
          <rect x="25" y="79" width="30" height="5" fill="#c99b52" />
        </svg>
      );
    case "orbits":
      return (
        <svg className="bc-art-sm" viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <circle cx="54" cy="60" r="34" stroke="#ece7da" strokeWidth="1.2" />
          <circle cx="86" cy="60" r="34" stroke="#9a9487" strokeWidth="1.1" />
          <circle cx="70" cy="60" r="3" fill="#829c86" />
        </svg>
      );
    case "signal":
      return (
        <svg className="bc-art" viewBox="0 0 180 80" fill="none" aria-hidden="true">
          <path d="M8 40 C28 12, 48 12, 68 40 S108 68, 128 40 S156 20, 172 40" stroke="#ece7da" strokeWidth="1.4" />
          <line x1="8" y1="40" x2="172" y2="40" stroke="#706c62" strokeWidth="1" strokeDasharray="3 4" />
        </svg>
      );
    case "horizon":
      return (
        <svg className="bc-art-sm" viewBox="0 0 140 90" fill="none" aria-hidden="true">
          <path d="M36 58 A34 34 0 0 1 104 58" stroke="#c99b52" strokeWidth="1.5" />
          <line x1="10" y1="58" x2="130" y2="58" stroke="#ece7da" strokeWidth="1.5" />
          <line x1="28" y1="68" x2="112" y2="68" stroke="#706c62" strokeWidth="1" />
          <line x1="48" y1="76" x2="92" y2="76" stroke="#706c62" strokeWidth="1" />
        </svg>
      );
    case "star":
      return (
        <svg className="bc-star" viewBox="0 0 80 80" fill="none" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="38" y="14" width="4" height="52" fill="#ece7da" />
          <rect x="14" y="38" width="52" height="4" fill="#ece7da" />
          <rect x="28" y="28" width="4" height="4" fill="#9a9487" />
          <rect x="48" y="28" width="4" height="4" fill="#9a9487" />
          <rect x="28" y="48" width="4" height="4" fill="#9a9487" />
          <rect x="48" y="48" width="4" height="4" fill="#9a9487" />
          <rect x="38" y="38" width="4" height="4" fill="#c99b52" />
        </svg>
      );
  }
}
