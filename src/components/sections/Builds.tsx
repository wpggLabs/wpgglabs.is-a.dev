import type { Build } from "@/lib/github";

function relTime(iso: string): string {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function Builds({ builds }: { builds: Build[] }) {
  return (
    <section id="builds" className="px-[clamp(20px,4vw,40px)] py-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <h2 className="mb-1 text-[13px] text-[var(--fg)] sm:text-[14px]">
          <span className="text-[var(--prompt)]">PS</span>{" "}
          <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span> Get-Builds{" "}
          <span className="text-[var(--dim)]">-Where Status -eq &quot;Actually Finished&quot;</span>
        </h2>
        <p className="mb-5 text-[12px] text-[var(--faint)]">
          {/* live — pulled from the GitHub API, sorted by last push */}
          # live from github, most-recently-pushed first
        </p>

        <ul className="grid list-none gap-px overflow-hidden rounded-[10px] border border-[var(--faint)] bg-[var(--faint)] sm:grid-cols-2 lg:grid-cols-3">
          {builds.map((b) => (
            <li
              key={b.name}
              className="group flex flex-col bg-[#0c0c0c] p-4 transition-colors duration-300 hover:bg-white/[0.02]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-base" aria-hidden>
                  {b.icon}
                </span>
                <span className="text-[10px] text-[var(--faint)]">
                  {relTime(b.pushedAt)}
                </span>
              </div>

              <a
                href={b.url}
                className="text-[14px] font-bold tracking-tight text-[var(--fg)] transition-colors hover:text-[var(--prompt)]"
              >
                {b.name}
              </a>
              <p className="mt-1.5 line-clamp-3 text-[12px] leading-5 text-[var(--dim)]">
                {b.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                {b.language ? (
                  <span className="border border-white/[0.12] px-2 py-0.5 text-[10px] text-[var(--dim)]">
                    {b.language}
                  </span>
                ) : (
                  <span />
                )}
                {b.homepage ? (
                  <a
                    href={b.homepage}
                    className="text-[11px] text-[var(--prompt)] transition-opacity hover:opacity-80"
                  >
                    live ↗
                  </a>
                ) : (
                  <span className="text-[10px] text-[var(--faint)]">local only</span>
                )}
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[11px] leading-5 text-[var(--faint)]">
          <span className="text-[var(--dim)]">🔒</span> there&apos;s a boneyard of private
          repos back there too — tools i built for one problem i had once, abandoned
          experiments, and a couple i won&apos;t show you until they stop embarrassing me.
          they still count in the numbers. the numbers are very forgiving.
        </p>
      </div>
    </section>
  );
}
