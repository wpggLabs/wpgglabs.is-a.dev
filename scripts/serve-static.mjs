import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const host = "127.0.0.1";
const port = 4173;
const prefix = "/wpgglabs.is-a.dev";
const root = resolve("out");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

function resolveRequestPath(rawUrl) {
  const pathname = decodeURIComponent(new URL(rawUrl, `http://${host}:${port}`).pathname);
  if (pathname !== prefix && !pathname.startsWith(`${prefix}/`)) return null;

  let relative = pathname.slice(prefix.length) || "/";
  if (relative.endsWith("/")) relative += "index.html";

  const candidate = resolve(root, `.${relative}`);
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) return null;
  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;

  if (!extname(candidate)) {
    const html = `${candidate}.html`;
    if (existsSync(html) && statSync(html).isFile()) return html;
  }
  return null;
}

const server = createServer((request, response) => {
  let file;
  try {
    file = resolveRequestPath(request.url ?? "/");
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  const headers = {
    "Content-Type": contentTypes[extname(file)] ?? "application/octet-stream",
    "Content-Length": statSync(file).size,
    "Cache-Control": "no-store",
  };
  response.writeHead(200, headers);
  if (request.method === "HEAD") response.end();
  else createReadStream(file).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Static preview: http://${host}:${port}${prefix}/`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
