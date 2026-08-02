import type { ProjectCategory } from "@/types/project";

/**
 * A small abstract mark for each project category.
 *
 * Deliberately not a screenshot: a fake product screenshot would be inventing
 * evidence, and a real one would be a raster download per billboard. These are
 * ~200 bytes of vector each and tint themselves from the billboard's accent.
 */
export function ProjectGlyph({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  const stroke = "var(--accent)";
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 4px color-mix(in srgb, var(--accent) 60%, transparent))" }}
    >
      {category === "product" && (
        <>
          <rect x="7" y="2.5" width="10" height="19" rx="2.4" {...common} />
          <line x1="10" y1="5.6" x2="14" y2="5.6" {...common} />
          <line x1="9.4" y1="10" x2="14.6" y2="10" {...common} opacity={0.7} />
          <line x1="9.4" y1="13" x2="13" y2="13" {...common} opacity={0.5} />
        </>
      )}

      {category === "platform" && (
        <>
          <circle cx="12" cy="5" r="2.2" {...common} />
          <circle cx="5" cy="17" r="2.2" {...common} />
          <circle cx="19" cy="17" r="2.2" {...common} />
          <line x1="10.6" y1="6.9" x2="6.4" y2="15.1" {...common} opacity={0.8} />
          <line x1="13.4" y1="6.9" x2="17.6" y2="15.1" {...common} opacity={0.8} />
          <line x1="7.2" y1="17" x2="16.8" y2="17" {...common} opacity={0.8} />
        </>
      )}

      {category === "automation" && (
        <>
          <rect x="2.5" y="8.5" width="6" height="7" rx="1.4" {...common} />
          <rect x="15.5" y="8.5" width="6" height="7" rx="1.4" {...common} />
          <line x1="8.5" y1="12" x2="15.5" y2="12" {...common} />
          <polyline points="13.2,10 15.5,12 13.2,14" {...common} />
        </>
      )}

      {category === "experiment" && (
        <>
          <path d="M9.5 2.8v6.1L5.2 17.6a2.1 2.1 0 0 0 1.9 3.1h9.8a2.1 2.1 0 0 0 1.9-3.1L14.5 8.9V2.8" {...common} />
          <line x1="8.4" y1="2.8" x2="15.6" y2="2.8" {...common} />
          <circle cx="10.6" cy="16.4" r="0.9" fill={stroke} stroke="none" />
          <circle cx="13.8" cy="18.1" r="0.7" fill={stroke} stroke="none" opacity={0.7} />
        </>
      )}

      {category === "infrastructure" && (
        <>
          <rect x="3.2" y="3.4" width="17.6" height="5" rx="1.4" {...common} />
          <rect x="3.2" y="10.5" width="17.6" height="5" rx="1.4" {...common} opacity={0.85} />
          <rect x="3.2" y="17.6" width="17.6" height="3.6" rx="1.4" {...common} opacity={0.6} />
          <circle cx="6.6" cy="5.9" r="0.8" fill={stroke} stroke="none" />
          <circle cx="6.6" cy="13" r="0.8" fill={stroke} stroke="none" opacity={0.8} />
        </>
      )}
    </svg>
  );
}
