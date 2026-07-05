import { stackItems } from "@/data/stack";

export function Stack() {
  return (
    <section id="stack" className="px-[clamp(20px,4vw,40px)] py-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <h2 className="mb-1 text-[13px] text-[var(--fg)] sm:text-[14px]">
          <span className="text-[var(--prompt)]">PS</span>{" "}
          <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span> Get-Stack
        </h2>
        <p className="mb-5 text-[12px] text-[var(--faint)]"># tools i reach for at 2am</p>

        <ul className="flex list-none flex-wrap gap-2">
          {stackItems.map((item) => (
            <li
              key={item}
              className="border border-[var(--faint)] bg-[#0c0c0c] px-3 py-1.5 text-[12px] text-[var(--dim)] transition-colors duration-300 hover:border-white/25 hover:text-[var(--fg)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
