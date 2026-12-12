// Retakes the screenshots of the sites in drafts/examples/ that the service
// pages show: thumbnails in several widths for srcset, and full pages for the
// viewer. Run with `npm run screenshots`, or `npm run screenshots -- <slug>...`
// for some sites only. Resizing needs ImageMagick 7 (`magick`).
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = `${root}drafts/screenshots/`;
const pages = ["drafts/websites/index.html", "drafts/web-apps/index.html"];

// Thumbnail widths match the srcset on the service pages.
const sites = {
  "fallow-and-finch": [480, 720, 960, 1200, 1440],
  "juniper": [240, 360, 480, 720],
  "longway-supply": [240, 360, 480, 720],
  "ellery-property-services": [240, 360, 480, 720],
  "sidwell-phone-repairs": [480, 720, 960, 1200, 1440],
};

// 4:3 crops for the "What I can build" lists. Each page marks the area to show
// with data-shot and can set its window size with <meta name="shot-viewport">.
const details = [
  "coldharbour-lido",
  "mudlark-pottery",
  "hartley-roofing",
  "harland-vosper",
  "moorland-coaches",
  "penrose-joinery",
  "teign-heating",
  "wednesday-walkers",
  "wrenfold-veg-app",
];
const detailWidths = [240, 360, 480, 720, 1080];
// Captured at 3× so the 1080 version stays sharp full width on phones.
const detailScale = 3;

const only = process.argv.slice(2);
const wanted = (slug) => only.length === 0 || only.includes(slug);

const createdAt = new Date().toISOString();
const capture = `${out}capture-${process.pid}.png`;
const fullSizes = {};

const magick = (...args) => execFileSync("magick", args, { encoding: "utf8" });
const sizeOf = (file) => magick("identify", "-format", "%wx%h", file);

// Playwright's bundled browser rounds each letter's width to a whole pixel,
// which leaves gaps inside words. Exact spacing matches a normal browser.
async function openExample(browser, slug, options) {
  const page = await browser.newPage(options);
  await page.goto(pathToFileURL(`${root}drafts/examples/${slug}/index.html`).href);
  await page.addStyleTag({ content: "html { text-rendering: geometricPrecision; }" });
  return page;
}

function writeSource(file, description) {
  const prompt = `Source: ${description}. Photos are credited in drafts/examples/CREDITS.md.`;
  writeFileSync(`${file}.json`, `${JSON.stringify({ prompt, createdAt }, null, 2)}\n`);
}

async function screenshot(browser, slug, viewport, fullPage) {
  const page = await openExample(browser, slug, { viewport, deviceScaleFactor: 2 });
  // Load lazy images now so full-page captures include them.
  await page.evaluate(async () => {
    const images = [...document.images].filter((image) => image.offsetParent);
    for (const image of images) image.loading = "eager";
    await Promise.all(images.map((image) => image.complete ||
      new Promise((done) => { image.onload = image.onerror = done; })));
    await document.fonts.ready;
  });
  await page.screenshot({ path: capture, fullPage });
  await page.close();
}

async function screenshotDetail(browser, slug) {
  const page = await openExample(browser, slug, { viewport: { width: 1280, height: 960 }, deviceScaleFactor: detailScale });
  const viewport = await page.evaluate(() => document.querySelector('meta[name="shot-viewport"]')?.content);
  if (viewport) {
    const [width, height] = viewport.split("x").map(Number);
    await page.setViewportSize({ width, height });
  }
  await page.evaluate(async () => {
    await Promise.all([...document.images].map((image) => image.complete ||
      new Promise((done) => { image.onload = image.onerror = done; })));
    await document.fonts.ready;
  });
  const region = await page.evaluate(() => {
    let { x, y, width, height } = document.querySelector("[data-shot]").getBoundingClientRect();
    x += scrollX;
    y += scrollY;
    if (width / height > 4 / 3) {
      const grown = (width * 3) / 4;
      y -= (grown - height) / 2;
      height = grown;
    } else {
      const grown = (height * 4) / 3;
      x -= (grown - width) / 2;
      width = grown;
    }
    const page = document.documentElement;
    x = Math.max(0, Math.min(x, page.scrollWidth - width));
    y = Math.max(0, Math.min(y, page.scrollHeight - height));
    return { x, y, width, height };
  });
  await page.screenshot({ path: capture, fullPage: true, clip: region });
  await page.close();
  return region;
}

const browser = await chromium.launch();

for (const slug of details.filter(wanted)) {
  const source = `drafts/examples/${slug}/index.html`;
  const region = await screenshotDetail(browser, slug);
  for (const width of detailWidths) {
    const file = `${out}${slug}-${width}.avif`;
    const sharpen = width <= 480 ? ["-unsharp", "0x0.6+0.6+0.01"] : [];
    magick(capture, "-filter", "Lanczos", "-resize", `${width}x${(width * 3) / 4}!`, ...sharpen,
      "-strip", "-quality", "92", "-define", "heic:chroma=444", file);
    writeSource(file, `${source}, the ${Math.round(region.width)}×${Math.round(region.height)} area marked data-shot at ${detailScale}× scale, resized to ${sizeOf(file)}`);
  }
  console.log(`Captured ${slug}`);
}

for (const [slug, widths] of Object.entries(sites).filter(([slug]) => wanted(slug))) {
  const source = `drafts/examples/${slug}/index.html`;

  await screenshot(browser, slug, { width: 1440, height: 1008 }, false);
  for (const width of widths) {
    const file = `${out}${slug}-${width}.avif`;
    const sharpen = width <= 480 ? ["-unsharp", "0x0.6+0.6+0.01"] : [];
    magick(capture, "-filter", "Lanczos", "-resize", `${width}x`, ...sharpen,
      // Keep colour at full resolution (4:4:4) so small coloured text stays sharp.
      "-strip", "-quality", "92", "-define", "heic:chroma=444", file);
    writeSource(file, `${source}, first 1440×1008 view at 2× scale, resized to ${sizeOf(file)}`);
  }

  for (const [view, viewport] of [["desktop", { width: 1440, height: 1008 }], ["phone", { width: 390, height: 844 }]]) {
    const file = `${out}${slug}-full-${view}.webp`;
    await screenshot(browser, slug, viewport, true);
    magick(capture, "-quality", "84", "-define", "webp:method=6", file);
    fullSizes[`${slug}-full-${view}`] = sizeOf(file);
    writeSource(file, `${source}, full page at ${viewport.width}px wide and 2× scale`);
  }
  console.log(`Captured ${slug}`);
}

await browser.close();
rmSync(capture, { force: true });

// The viewer reserves space for each full-page image from these sizes.
for (const page of Object.keys(fullSizes).length ? pages : []) {
  const file = `${root}${page}`;
  let html = readFileSync(file, "utf8");
  for (const [name, size] of Object.entries(fullSizes)) {
    const view = name.endsWith("desktop") ? "desktop" : "phone";
    html = html.replace(
      new RegExp(`(data-${view}="../screenshots/${name}.webp" data-${view}-size=")\\d+x\\d+`),
      `$1${size}`,
    );
  }
  writeFileSync(file, html);
}
