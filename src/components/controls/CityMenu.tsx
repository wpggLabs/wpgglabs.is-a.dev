"use client";

import { useScene } from "@/context/ScenePreferencesContext";
import { AppLink } from "@/context/DeploymentContext";

/**
 * The street directory: a slim enamel rail bolted to the near corner of the
 * left-hand building, the way a subway or building index sign would be.
 *
 * It is an ordinary <nav> of links and buttons underneath — the environment is
 * never the only way around the site — but it takes a hand's width of frame
 * instead of sitting over the signage like a dashboard sidebar.
 */

const Icon = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-full w-full"
    fill={fill ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ICONS = {
  home: "M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z",
  projects: "M4 5h6v6H4zM14 5h6v6h-6zM4 13h6v6H4zM14 13h6v6h-6z",
  news: "M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-1 1M7 9h7M7 13h7",
  about: "M12 12a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2M5 20c0-3.6 3.2-5.6 7-5.6s7 2 7 5.6",
  contact: "M3.5 6.5h17v11h-17zM3.5 7l8.5 6.2L20.5 7",
  privacy: "M12 3.5 19 6v5.5c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6z",
} as const;

export function CityMenu() {
  const { openDrawer } = useScene();

  const items: {
    label: string;
    icon: keyof typeof ICONS;
    onClick?: () => void;
    href?: string;
  }[] = [
    { label: "Home", icon: "home", href: "/" },
    { label: "Projects", icon: "projects", onClick: () => openDrawer({ kind: "directory" }) },
    { label: "News", icon: "news", onClick: () => openDrawer({ kind: "news" }) },
    { label: "About", icon: "about", onClick: () => openDrawer({ kind: "about" }) },
    { label: "Contact", icon: "contact", onClick: () => openDrawer({ kind: "contact" }) },
    { label: "Privacy", icon: "privacy", href: "/privacy" },
  ];

  const inner = "flex flex-col items-center gap-[0.16cqw] px-[0.2cqw] py-[0.45cqw] w-full transition-colors text-[color:var(--ink-faint)] hover:text-[color:var(--ink)] hover:bg-[color:var(--surface-strong)]";

  return (
    <nav
      aria-label="Site"
      className="absolute"
      style={{ top: "6.5%", left: "0.45%", width: "3.5%", zIndex: "var(--z-controls)" }}
    >
      {/* the post it is mounted on */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: "-2cqw",
          width: 3,
          height: "2cqw",
          background: "linear-gradient(180deg,#39456a,#141a2b)",
        }}
      />

      <div
        style={{
          background: "linear-gradient(180deg,#101728,#06080f)",
          border: "1px solid #2a3450",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 5px 7px 20px rgba(0,0,0,0.75)",
        }}
      >
        <p
          className="text-center font-[family-name:var(--font-display)] tracking-[0.12em] text-[color:var(--ink)]"
          style={{
            fontSize: "clamp(5px,0.42cqw,10px)",
            padding: "0.24cqw 0",
            background: "linear-gradient(180deg,#2a1030,#150a1d)",
            borderBottom: "1px solid #2a3450",
            textShadow: "0 0 6px var(--neon-magenta)",
          }}
        >
          LABS
        </p>

        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.label} className="border-b border-[#1a2136] last:border-b-0">
              {item.href ? (
                <AppLink href={item.href} className={inner}>
                  <span style={{ width: "1.15cqw", height: "1.15cqw", minWidth: 11, minHeight: 11 }}>
                    <Icon d={ICONS[item.icon]} />
                  </span>
                  <span
                    className="font-[family-name:var(--font-mono)] uppercase tracking-[0.06em]"
                    style={{ fontSize: "clamp(4px,0.34cqw,8px)" }}
                  >
                    {item.label}
                  </span>
                </AppLink>
              ) : (
                <button type="button" onClick={item.onClick} className={inner}>
                  <span style={{ width: "1.15cqw", height: "1.15cqw", minWidth: 11, minHeight: 11 }}>
                    <Icon d={ICONS[item.icon]} />
                  </span>
                  <span
                    className="font-[family-name:var(--font-mono)] uppercase tracking-[0.06em]"
                    style={{ fontSize: "clamp(4px,0.34cqw,8px)" }}
                  >
                    {item.label}
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
