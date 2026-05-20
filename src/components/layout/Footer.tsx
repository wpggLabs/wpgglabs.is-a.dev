import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative border-t border-white/[0.07]">
      <div className="mx-auto w-full max-w-[1760px] px-[clamp(20px,4vw,64px)] py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-wide text-zinc-600">
            © {year} wpggLabs. All rights reserved.
          </p>
          <div className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
            <a
              href="https://github.com/wpggLabs/wpgglabs"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a href="mailto:wpgglabs@gmail.com" className="transition-colors hover:text-white">
              Email
            </a>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
