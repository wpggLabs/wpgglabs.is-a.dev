// Post-build smoke test: assert the static export actually produced a real,
// data-bearing site. Runs in CI after `next build`. No browser needed.
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const OUT = resolve(process.cwd(), "out");
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exitCode = 1;
};
const ok = (msg) => console.log(`✓ ${msg}`);

function checkFile(rel) {
  const p = resolve(OUT, rel);
  if (existsSync(p)) ok(`exists: ${rel}`);
  else fail(`missing: ${rel}`);
  return existsSync(p) ? readFileSync(p, "utf8") : "";
}

// core artifacts
if (!checkFile("CNAME").includes("wpgglabs.is-a.dev")) fail("CNAME wrong domain");
checkFile("og.png");
checkFile("404.html");
checkFile("robots.txt");
checkFile("sitemap.xml");

// homepage must carry the terminal voice + at least one real repo card
const index = checkFile("index.html");
for (const needle of ["whoami", "Get-Builds", "Get-Languages", "Get-Contact"]) {
  if (index.includes(needle)) ok(`homepage has "${needle}"`);
  else fail(`homepage missing "${needle}"`);
}
if (/github\.com\/wpggLabs\/[a-z0-9._-]+/i.test(index)) ok("homepage links at least one repo");
else fail("homepage has no repo links");

// Diagnostic: what stat counts actually landed in the emitted HTML.
const grab = (label) => (index.match(new RegExp(`([+0-9]+)</code>[^<]*<!-- -->${label}`)) || [, "?"])[1];
console.log(
  `[smoke] emitted stats → public=${grab("public repos")} private=${grab("private builds")} langs=${grab("languages")}`,
);

// privacy routes still shipped
checkFile("privacy/index.html");
checkFile("privacy/quickreceipt/index.html");

if (process.exitCode) {
  console.error("\nsmoke test FAILED");
} else {
  console.log("\nsmoke test passed");
}
