import { chromium } from 'playwright-core';
import { homedir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
const out = process.argv[2]; const tag = process.argv[3] || 'before';
const browser = await chromium.launch({ executablePath: join(homedir(), 'AppData/Local/ms-playwright/chromium-1187/chrome-win/chrome.exe') });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => { try { localStorage.setItem('bl-cookie-consent', 'rejected'); localStorage.setItem('bl-course-popup', 'dismissed'); } catch {} });
const page = await ctx.newPage();
await page.goto('http://localhost:3000/conscious-ai', { waitUntil: 'load', timeout: 240000 });
await page.waitForTimeout(5000);
await page.evaluate(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0, 0); });
await page.waitForTimeout(1500);
const f = join(out, `${tag}-full.png`);
await page.screenshot({ path: f, fullPage: true });
const m = await sharp(f).metadata();
const n = Math.ceil(m.height / 2400);
for (let i = 0; i < n; i++) {
  const top = i * 2400; const h = Math.min(2400, m.height - top);
  await sharp(f).extract({ left: 0, top, width: m.width, height: h }).resize({ width: 720 }).toFile(join(out, `${tag}-${i}.png`));
}
console.log('parts', n);
await browser.close();
