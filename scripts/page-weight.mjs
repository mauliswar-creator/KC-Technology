// Measures the compressed bytes and request count of HTML + JS + CSS that a
// first visit to each page downloads (images and fonts excluded), and the
// server response time for the HTML. Usage: node scripts/page-weight.mjs <baseUrl> [paths...]
import zlib from "node:zlib";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ["/", "/courses", "/contact"];

async function gzSize(url) {
  const r = await fetch(url);
  const buf = Buffer.from(await r.arrayBuffer());
  return zlib.gzipSync(buf, { level: 6 }).length;
}

for (const p of paths) {
  const t0 = performance.now();
  const res = await fetch(base + p);
  const html = await res.text();
  const ttfb = Math.round(performance.now() - t0);
  const assets = new Set();
  for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.(?:js|css))"/g)) assets.add(m[1]);
  let js = 0, css = 0;
  for (const a of assets) {
    const s = await gzSize(base + a);
    if (a.endsWith(".css")) css += s; else js += s;
  }
  const htmlGz = zlib.gzipSync(Buffer.from(html)).length;
  const kb = (n) => (n / 1024).toFixed(1);
  console.log(`${p.padEnd(32)} HTML ${kb(htmlGz)} KB | JS ${kb(js)} KB | CSS ${kb(css)} KB | total ${kb(htmlGz + js + css)} KB | ${assets.size + 1} requests | HTML ${ttfb} ms`);
}
