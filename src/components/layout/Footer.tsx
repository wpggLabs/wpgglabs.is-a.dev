import Link from "next/link";
import { legalLinks } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-lg font-medium tracking-tight text-white">
              wpggLabs
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600">
              Independent software laboratory. Built with restraint.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="section-label mb-4">Legal</p>
              <ul className="space-y-3">
                {legalLinks.map((item) => (
                  <li key={item.app} className="text-sm text-zinc-500">
                    <span className="text-zinc-400">{item.app}</span>
                    <span className="mx-2 text-zinc-700">·</span>
                    <Link
                      href={item.privacy}
                      className="transition-colors hover:text-white"
                    >
                      Privacy
                    </Link>
                    <span className="mx-2 text-zinc-700">·</span>
                    <Link
                      href={item.terms}
                      className="transition-colors hover:text-white"
                    >
                      Terms
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="section-label mb-4">Navigate</p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li>
                  <a href="#projects" className="transition-colors hover:text-white">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-wide text-zinc-600">
            © {year} wpggLabs. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-zinc-700">
            EST. NEAR FUTURE
          </p>
        </div>
      </div>
    </footer>
  );
}
