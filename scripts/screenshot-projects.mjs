import { existsSync } from "node:fs";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const PROJECTS_DIR = "src/data/projects";
const OUT_DIR = "public/og-images/projects";
const VIEWPORT = { width: 1280, height: 800 };

const BROWSER_PATHS = [
  process.env.CHROME_PATH,
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

const log = message => process.stdout.write(`${message}\n`);

const executablePath = BROWSER_PATHS.find(candidate => existsSync(candidate));
if (!executablePath) {
  process.stderr.write(
    "No Chrome or Chromium found. Set CHROME_PATH to its binary.\n"
  );
  process.exit(1);
}

const only = process.argv.slice(2);
const files = (await readdir(PROJECTS_DIR)).filter(file =>
  /\.mdx?$/.test(file)
);

const browser = await chromium.launch({ executablePath });
const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  colorScheme: "dark",
  reducedMotion: "reduce",
});

await mkdir(OUT_DIR, { recursive: true });
let failed = 0;

for (const file of files) {
  const slug = file.replace(/\.mdx?$/, "");
  if (only.length > 0 && !only.includes(slug)) continue;

  const filePath = path.join(PROJECTS_DIR, file);
  const source = await readFile(filePath, "utf8");
  const preview = source.match(/^preview:\s*(\S+)\s*$/m)?.[1];
  if (!preview) {
    log(`skip  ${slug} (no preview URL)`);
    continue;
  }

  const page = await context.newPage();
  try {
    await page.goto(preview, { waitUntil: "load", timeout: 45_000 });
    await page
      .waitForLoadState("networkidle", { timeout: 10_000 })
      .catch(() => {});
    await page.waitForTimeout(1_500);

    const imagePath = `/og-images/projects/${slug}.jpg`;
    await page.screenshot({
      path: path.join("public", imagePath),
      type: "jpeg",
      quality: 82,
    });

    const updated = /^image:.*$/m.test(source)
      ? source.replace(/^image:.*$/m, `image: ${imagePath}`)
      : source.replace(/^preview:/m, `image: ${imagePath}\npreview:`);
    if (updated !== source) await writeFile(filePath, updated);

    log(`ok    ${slug} <- ${preview}`);
  } catch (error) {
    failed += 1;
    const reason = error instanceof Error ? error.message.split("\n")[0] : error;
    process.stderr.write(`fail  ${slug} <- ${preview}: ${reason}\n`);
  } finally {
    await page.close();
  }
}

await browser.close();
process.exit(failed > 0 ? 1 : 0);
