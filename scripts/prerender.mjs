// Post-build prerender: render each route in headless Chrome and write static
// HTML (with react-helmet-managed <head>) so every page ships crawlable markup.
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = join(__dirname, "..", "dist");

const ROUTES = [
  "/",
  "/about",
  "/faith",
  "/gospel",
  "/give",
  "/sponsor-a-child",
  "/global-outreach",
  "/kenya-maasai",
  "/kenya-mcdc",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
];

const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

const indexHtml = await readFile(join(dist, "index.html"), "utf8");

const server = createServer(async (req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  let filePath = join(dist, url);
  const ext = extname(url);
  if (!ext) filePath = join(dist, "index.html"); // SPA fallback for routes
  try {
    const body = await readFile(filePath);
    res.setHeader("Content-Type", MIME[ext] || "text/html");
    res.end(body);
  } catch {
    res.setHeader("Content-Type", "text/html");
    res.end(indexHtml);
  }
});
// Bind to an OS-assigned free port so a stuck server from a prior crashed run
// can't block the build (EADDRINUSE).
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port;

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

for (const route of ROUTES) {
  const page = await browser.newPage();
  // Block media so the hero video doesn't hold up "network idle".
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const type = req.resourceType();
    if (type === "media") req.abort();
    else req.continue();
  });
  await page.goto(`http://localhost:${PORT}${route}`, {
    waitUntil: "networkidle2",
    timeout: 60000,
  });
  await page.evaluate(() => new Promise((r) => setTimeout(r, 250)));
  const html = "<!doctype html>\n" + (await page.content()).replace(/^<!DOCTYPE html>/i, "");
  const outDir = route === "/" ? dist : join(dist, route);
  if (!existsSync(outDir)) await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), html, "utf8");
  console.log("prerendered", route);
  await page.close();
}

await browser.close();
server.close();
console.log("Prerender complete:", ROUTES.length, "routes");
