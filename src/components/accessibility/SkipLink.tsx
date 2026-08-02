export function SkipLink() {
  return (
    <a
      href="#project-index"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:rounded-[6px] focus:border focus:border-[color:var(--neon-cyan)] focus:bg-[color:var(--night-0)] focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:tracking-[0.14em] focus:text-[color:var(--ink)] focus:uppercase"
      style={{ zIndex: "var(--z-skip)" }}
    >
      Skip the scene — open the text project list
    </a>
  );
}
