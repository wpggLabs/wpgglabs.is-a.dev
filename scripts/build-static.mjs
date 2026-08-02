import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const nextCli = resolve("node_modules", "next", "dist", "bin", "next");
const result = spawnSync(process.execPath, [nextCli, "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    EXPORT_STATIC: "1",
    NEXT_PUBLIC_BASE_PATH: "/wpgglabs.is-a.dev",
    NEXT_PUBLIC_SITE_URL: "https://wpgglabs.github.io/wpgglabs.is-a.dev",
  },
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
