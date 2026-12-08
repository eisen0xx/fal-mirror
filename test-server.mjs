import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
const root = resolve(process.argv[2] ?? ".");
const port = Number(process.env.PORT ?? 8904);
const MIME = { ".html":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".map":"application/json",".webmanifest":"application/manifest+json",".txt":"text/plain",".xml":"application/xml",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".webp":"image/webp",".avif":"image/avif",".ico":"image/x-icon",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".mp4":"video/mp4",".webm":"video/webm",".mp3":"audio/mpeg",".wav":"audio/wav",".pdf":"application/pdf" };
function findFile(u) {
  let p = decodeURIComponent(u.split("?")[0]);
  if (p.endsWith("/")) p = p.slice(0, -1);
  let file = join(root, p);
  const ext = extname(p).toLowerCase();
  const order = [];
  if (MIME[ext]) order.push(file);
  else order.push(file + ".html", file, join(file, "index.html"));
  for (const f of order) {
    if (!f.startsWith(root + sep) && f !== root) continue;
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}
createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/relay-e" || u.pathname.startsWith("/api/") || u.pathname.endsWith("/llms.txt")) { res.writeHead(204); return res.end(); }
  if (u.pathname === "/_next/image") { res.writeHead(302, { Location: u.searchParams.get("url") ?? "/" }); return res.end(); }
  const f = findFile(u.pathname);
  if (!f) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "Content-Type": MIME[extname(f).toLowerCase()] ?? "application/octet-stream" });
  createReadStream(f).pipe(res);
}).listen(port, "0.0.0.0", () => console.log("test on :" + port));
