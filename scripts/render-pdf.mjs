// Renders the /print route to a clean 7-page 16:9 PDF using the
// system Chrome via puppeteer-core (no browser download). Each slide
// is one 1280x720 page.
//
// Run against a PRODUCTION server (dev mode injects CSS via JS, which
// headless Chrome does not pick up for print):
//   npm run build
//   npx next start -p 3100
//   npm install --no-save puppeteer-core
//   node scripts/render-pdf.mjs
import puppeteer from "puppeteer-core";

const CHROME =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const URL = "http://localhost:3100/print";
const OUT = "compliance-droid-deck.pdf";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
await page.goto(URL, { waitUntil: "networkidle0" });
// give web fonts a beat to settle
await new Promise((r) => setTimeout(r, 800));

await page.pdf({
  path: OUT,
  width: "1280px",
  height: "720px",
  printBackground: true,
  pageRanges: "1-7",
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
});

await browser.close();
console.log("wrote", OUT);
