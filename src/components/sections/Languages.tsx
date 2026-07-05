import type { LangSlice, Snapshot } from "@/lib/github";

// Greyscale ramp — same monochrome treatment as the profile's langs.svg.
const RAMP = ["#f2f2f2", "#c8c8c8", "#a0a0a0", "#7c7c7c", "#585858", "#404040"];

export function Languages({
  langs,
  stats,
}: {
  langs: LangSlice[];
  stats: Snapshot["stats"];
}) {
  return (
    <section id="languages" className="px-[clamp(20px,4vw,40px)] py-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <h2 className="mb-1 text-[13px] text-[var(--fg)] sm:text-[14px]">
          <span className="text-[var(--prompt)]">PS</span>{" "}
          <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span> Get-Languages
        </h2>
        <p className="mb-5 text-[12px] text-[var(--faint)]">
          # it&apos;s mostly TypeScript. i&apos;ve made peace with it.
        </p>

        <div className="rounded-[10px] border border-[var(--faint)] bg-[#0c0c0c] p-5">
          {/* the bar */}
          <div className="flex h-5 w-full overflow-hidden rounded-[3px] bg-[#1c1c1c]">
            {langs.map((l, i) => (
              <div
                key={l.name}
                style={{
                  width: `${l.pct}%`,
                  background: RAMP[Math.min(i, RAMP.length - 1)],
                }}
                title={`${l.name} ${l.pct.toFixed(1)}%`}
              />
            ))}
          </div>

          {/* legend */}
          <ul className="mt-4 flex list-none flex-wrap gap-x-5 gap-y-2">
            {langs.map((l, i) => (
              <li key={l.name} className="flex items-center gap-2 text-[12px]">
                <span
                  className="inline-block h-2.5 w-2.5"
                  style={{ background: RAMP[Math.min(i, RAMP.length - 1)] }}
                />
                <span className="text-[var(--fg)]">{l.name}</span>
                <span className="text-[var(--dim)]">{l.pct.toFixed(1)}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* stats strip */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--dim)]">
          <Stat n={stats.publicRepos} label="public repos" />
          <Sep />
          <Stat n={`+${stats.privateRepos}`} label="private builds" />
          <Sep />
          <Stat n={stats.stars} label={stats.stars === 1 ? "star" : "stars"} />
          <Sep />
          <Stat n={stats.langCount} label="languages in rotation" />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: number | string; label: string }) {
  return (
    <span>
      <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[var(--fg)]">{n}</code>{" "}
      {label}
    </span>
  );
}

function Sep() {
  return <span className="text-[var(--faint)]">·</span>;
}
