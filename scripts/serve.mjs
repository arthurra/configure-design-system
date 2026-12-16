#!/usr/bin/env node
// Zero-dependency static server for the playground.
//   node scripts/serve.mjs [port]   → http://localhost:4310/playground/
// Also serves /examples/index.json: every examples/<group>/<name>.html file.
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const port = Number(process.argv[2] ?? process.env.PORT ?? 4310);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

async function listExamples() {
  const dir = join(root, "examples");
  const out = [];
  for (const group of await readdir(dir)) {
    if (!(await stat(join(dir, group))).isDirectory()) continue;
    for (const f of await readdir(join(dir, group))) if (f.endsWith(".html")) out.push(`${group}/${f}`);
  }
  return out.sort();
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/") { res.writeHead(302, { location: "/playground/" }); return res.end(); }
    if (url.pathname === "/examples/index.json") {
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      return res.end(JSON.stringify(await listExamples()));
    }
    let path = normalize(join(root, decodeURIComponent(url.pathname)));
    if (!path.startsWith(root)) { res.writeHead(403); return res.end(); }
    if ((await stat(path)).isDirectory()) path = join(path, "index.html");
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(await readFile(path));
  } catch {
    res.writeHead(404); res.end("Not found");
  }
}).listen(port, () => console.log(`Playground: http://localhost:${port}/playground/`));
