#!/usr/bin/env node
// Zero-dependency static server for the playground.
//   node scripts/serve.mjs [port]   → http://localhost:4310/playground/
// Also serves /examples/index.json: every examples/<group>/<name>.html file,
// /examples/guides.json: every guidance file (<name>.md) and usage audit (<name>.usage.json),
// and /src/index.json: every Sass partial, so pages can list the tokens a component uses.
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const port = Number(process.argv[2] ?? process.env.PORT ?? 4310);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".md": "text/plain; charset=utf-8", ".scss": "text/plain; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

async function listExamples(ext = ".html") {
  const dir = join(root, "examples");
  const out = [];
  for (const group of await readdir(dir)) {
    if (!(await stat(join(dir, group))).isDirectory()) continue;
    for (const f of await readdir(join(dir, group))) if (f.endsWith(ext)) out.push(`${group}/${f}`);
  }
  return out.sort();
}

async function listSource(dir = "src") {
  const out = [];
  for (const entry of await readdir(join(root, dir), { withFileTypes: true })) {
    if (entry.isDirectory()) out.push(...(await listSource(`${dir}/${entry.name}`)));
    else if (entry.name.endsWith(".scss")) out.push(`${dir}/${entry.name}`);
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
    if (url.pathname === "/examples/guides.json") {
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      return res.end(JSON.stringify([...(await listExamples(".md")), ...(await listExamples(".usage.json"))].sort()));
    }
    if (url.pathname === "/src/index.json") {
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      return res.end(JSON.stringify(await listSource()));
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
