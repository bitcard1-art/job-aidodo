import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const ROOT = "/workspace/work/job-aidodo";
const PORT = Number(process.argv[2] || 8899);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png" };
http.createServer(async (req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname.startsWith("/v1/")) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const headers = { accept: "application/json" };
    if (req.headers["content-type"]) headers["content-type"] = req.headers["content-type"];
    if (req.headers["x-job-test"]) headers["x-job-test"] = req.headers["x-job-test"];
    try {
      const r = await fetch("https://api.aidodo.kr" + u.pathname + u.search, { method: req.method, headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks), signal: AbortSignal.timeout(30000) });
      const buf = Buffer.from(await r.arrayBuffer());
      res.writeHead(r.status, { "content-type": r.headers.get("content-type") || "application/json", "access-control-allow-origin": "*" });
      res.end(buf);
    } catch (e) {
      res.writeHead(502, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "proxy_failed" }));
    }
    return;
  }
  let p = u.pathname === "/" ? "/index.html" : u.pathname;
  const fp = path.join(ROOT, decodeURIComponent(p));
  if (!fp.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }); res.end("not found"); return; }
    res.writeHead(200, { "content-type": MIME[path.extname(fp)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(PORT, "127.0.0.1", () => console.log("listening", PORT));
