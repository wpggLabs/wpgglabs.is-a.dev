"use client";

import { useEffect, useState } from "react";

// The bio, straight from the profile repo's voice. Each entry is a command the
// "user" runs and the deadpan output it prints.
const SESSION: { cmd: string; out: string }[] = [
  { cmd: "whoami", out: "a guy in New York who codes instead of sleeping. no one asked." },
  { cmd: "Get-Job", out: "lol no. this is a hobby. touching grass is the side project." },
  { cmd: "Get-Diagnosis", out: "ADHD: opened 14 repos, shipped 3 · OCD: rebuilt those 3 twice" },
  { cmd: "Get-Manifesto", out: "i build tools for one user (me) and let you watch. you're welcome." },
  { cmd: "Get-Pitch", out: "the thing didn't exist. now it does. that's the whole pitch." },
];

type Line = { kind: "cmd" | "out"; text: string; done: boolean };

export function Hero() {
  const [lines, setLines] = useState<Line[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      // Skip the animation: drop the full transcript in on the next tick
      // (a timeout keeps this out of the effect body — no cascading render).
      const t = setTimeout(() => {
        setLines(
          SESSION.flatMap((s) => [
            { kind: "cmd" as const, text: s.cmd, done: true },
            { kind: "out" as const, text: s.out, done: true },
          ]),
        );
        setDone(true);
      }, 0);
      return () => clearTimeout(t);
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    async function type(text: string, kind: "cmd" | "out") {
      setLines((l) => [...l, { kind, text: "", done: false }]);
      for (let i = 1; i <= text.length; i++) {
        if (cancelled) return;
        await wait(kind === "cmd" ? 34 : 9);
        setLines((l) => {
          const next = [...l];
          next[next.length - 1] = { kind, text: text.slice(0, i), done: i === text.length };
          return next;
        });
      }
    }

    (async () => {
      await wait(350);
      for (const s of SESSION) {
        await type(s.cmd, "cmd");
        await wait(160);
        await type(s.out, "out");
        await wait(360);
      }
      if (!cancelled) setDone(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section className="px-[clamp(20px,4vw,40px)] pt-24 pb-10 sm:pt-28">
      <div className="mx-auto w-full max-w-[1180px]">
        {/* terminal window */}
        <div className="overflow-hidden rounded-[10px] border border-[var(--faint)] bg-[#0c0c0c] shadow-[0_24px_90px_rgba(0,0,0,0.55)]">
          {/* title bar */}
          <div className="flex items-center gap-2 border-b border-[var(--faint)] bg-[#161616] px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[var(--red)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--amber)]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-[12px] text-[var(--dim)]">
              Windows PowerShell — wpggLabs
            </span>
            <span className="ml-auto hidden text-[12px] text-[var(--dim)] sm:inline">
              —&nbsp;&nbsp;▢&nbsp;&nbsp;✕
            </span>
          </div>

          {/* screen */}
          <div className="min-h-[19rem] px-4 py-5 text-[13px] leading-[1.7] sm:px-6 sm:text-[14px]">
            {lines.map((line, i) =>
              line.kind === "cmd" ? (
                <p key={i} className="text-[var(--fg)]">
                  <span className="text-[var(--prompt)]">PS</span>{" "}
                  <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span>{" "}
                  <span>{line.text}</span>
                  {!line.done && <span className="cursor ml-0.5" />}
                </p>
              ) : (
                <p key={i} className="pb-2 text-[var(--dim)]">
                  {line.text}
                  {!line.done && <span className="cursor ml-0.5" />}
                </p>
              ),
            )}

            {/* trailing live prompt once the session finishes */}
            {done && (
              <p className="text-[var(--fg)]">
                <span className="text-[var(--prompt)]">PS</span>{" "}
                <span className="text-[var(--dim)]">C:\wpggLabs&gt;</span>{" "}
                <span className="cursor" />
              </p>
            )}
          </div>
        </div>

        {/* the wordmark, kept as a real h1 for SEO/screen readers */}
        <h1 className="sr-only">wpggLabs — hobbyist tinkerer building local-first tools</h1>
      </div>
    </section>
  );
}
