// Puts a caption above each capture in raw/ and writes the App Store sizes.
//   PLAYWRIGHT=/path/to/node_modules/playwright/index.mjs node store/screenshots/frame.mjs
import { readFileSync, mkdirSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const dir = new URL('.', import.meta.url).pathname;
const SIZES = { '6.9': [440, 956], '6.5': [428, 926] }; // × 3 = 1320×2868, 1284×2778
const SHOTS = [
  ['1-editor', 'A résumé that looks finished', 'Real A4 pages, ready to send'],
  ['2-designs', '150+ designs', 'Change the look, keep your words'],
  ['3-colours', 'Make it yours', 'Colours, fonts and backgrounds'],
  ['4-copilot', 'Ask the Copilot', 'It proposes changes, you apply them'],
  ['5-home', 'Résumés and jobs together', 'Saved, applied, interview, offer'],
];
const html = (img, title, sub) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;height:100%;overflow:hidden;background:#EFECE3;font-family:Poppins,system-ui,sans-serif;color:#12313a}
  body{display:flex;flex-direction:column;align-items:center}
  h1{margin:44px 24px 0;font-size:30px;line-height:1.15;font-weight:600;text-align:center;min-height:70px;display:flex;align-items:center}
  p{margin:4px 24px 26px;font-size:15px;color:#6f6656;text-align:center}
  .sheet{position:relative;width:82%}
  .sheet::before,.sheet::after{content:"";position:absolute;inset:0;background:#FBFAF6;border-radius:28px;box-shadow:0 10px 30px rgba(18,49,58,.10)}
  .sheet::before{transform:rotate(-3deg)} .sheet::after{transform:rotate(2.4deg)}
  img{position:relative;z-index:1;display:block;width:100%;border-radius:28px;box-shadow:0 18px 44px rgba(18,49,58,.22)}
</style>
<h1>${title}</h1><p>${sub}</p><div class="sheet"><img src="data:image/png;base64,${img}"></div>`;

const browser = await chromium.launch();
for (const [size, [width, height]] of Object.entries(SIZES)) {
  mkdirSync(`${dir}${size}`, { recursive: true });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 3 });
  for (const [name, title, sub] of SHOTS) {
    await page.setContent(html(readFileSync(`${dir}raw/${name}.png`).toString('base64'), title, sub), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${dir}${size}/${name}.jpg`, type: 'jpeg', quality: 90 });
  }
}
await browser.close();
