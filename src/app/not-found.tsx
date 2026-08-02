import { AppLink } from "@/context/DeploymentContext";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center px-[clamp(20px,4vw,40px)]">
      <div className="mx-auto w-full max-w-[1180px]">
        <p className="text-[13px] text-[var(--fg)] sm:text-[14px]">
          <span className="text-[var(--prompt)]">PS</span>{" "}
          <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span> Get-Item{" "}
          <span className="text-[var(--dim)]">.\this-page</span>
        </p>
        <p className="mt-3 text-[13px] text-[var(--red)]">
          Get-Item : Cannot find path because it does not exist.
        </p>
        <p className="mt-1 text-[12px] text-[var(--faint)]">
          # 404 — i probably renamed it, deleted it, or never finished it. classic.
        </p>
        <AppLink
          href="/"
          className="mt-6 inline-block text-[13px] text-[var(--prompt)] transition-opacity hover:opacity-80"
        >
          &gt; cd ~
        </AppLink>
      </div>
    </main>
  );
}
