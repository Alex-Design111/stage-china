// IndexNow: tells Bing, Yandex and the other IndexNow engines which pages changed, right after a production build.
// Runs on Netlify production deploys only (CONTEXT=production) and never fails the build.
// Sends the pages whose sitemap <lastmod> is within the last 3 days; INDEXNOW_ALL=1 sends every page once.
import fs from "node:fs";

const HOST = "stagencychina.com";
const KEY = "2042c73d54ad932b33150fff48e48fb0"; // must match public/<KEY>.txt

if (process.env.CONTEXT !== "production" && !process.env.INDEXNOW_FORCE) {
  console.log("indexnow: skipped (not a production deploy)");
  process.exit(0);
}

try {
  const xml = fs.readFileSync("dist/sitemap.xml", "utf8");
  const since = Date.now() - 3 * 24 * 3600 * 1000;
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)]
    .filter(([, , d]) => process.env.INDEXNOW_ALL || new Date(d).getTime() >= since)
    .map(([, u]) => u);
  if (!urls.length) { console.log("indexnow: nothing changed recently"); process.exit(0); }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  console.log(`indexnow: sent ${urls.length} URLs, status ${res.status}`);
} catch (e) {
  console.log("indexnow: failed, build continues —", e?.message ?? e);
}
process.exit(0);
