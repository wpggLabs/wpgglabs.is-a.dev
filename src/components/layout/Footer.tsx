import Link from "next/link";

const links = [
  { href: "https://github.com/wpggLabs", label: "github" },
  { href: "https://twitter.com/wpggLabs", label: "x" },
  { href: "mailto:wpgglabs@gmail.com", label: "email" },
];

export function Footer({ live }: { live: boolean }) {
  const stamp = new Date().toISOString().replace("T", " ").slice(0, 16);

  return (
    <footer id="contact" className="mt-6 border-t border-[var(--faint)] px-[clamp(20px,4vw,40px)]">
      <div className="mx-auto w-full max-w-[1180px] py-8">
        <p className="text-[13px] text-[var(--fg)] sm:text-[14px]">
          <span className="text-[var(--prompt)]">PS</span>{" "}
          <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span> Get-Contact
        </p>
        <p className="mb-5 text-[12px] text-[var(--faint)]">
          # not a startup, not a &quot;brand&quot;, not free for a &quot;quick call&quot;
        </p>

        <ul className="flex list-none flex-wrap gap-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-[13px] text-[var(--dim)] transition-colors hover:text-[var(--fg)]"
              >
                <span className="text-[var(--prompt)]">&gt;</span> {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/privacy"
              className="text-[13px] text-[var(--dim)] transition-colors hover:text-[var(--fg)]"
            >
              <span className="text-[var(--prompt)]">&gt;</span> privacy
            </Link>
          </li>
        </ul>

        <div className="mt-8 flex flex-col gap-1 text-[11px] text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
          <span>built for an audience of one © {new Date().getFullYear()} wpggLabs</span>
          <span>
            {live ? "last sync" : "cached"}: {stamp} UTC — refreshed hourly from the github api
          </span>
        </div>
      </div>
    </footer>
  );
}
