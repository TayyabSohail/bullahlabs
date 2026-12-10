import { chromium } from 'playwright-core';
import { homedir } from 'node:os';
import { join } from 'node:path';
const out = process.argv[2];
const pages = ['/', '/conscious-ai', '/conscious-ai/teams', '/upskilling', '/our-dna', '/work', '/work/rankloom', '/services', '/pricing', '/contact', '/about', '/approach', '/legal/privacy', '/nope'];
const widths = [360, 390, 768, 1024, 1440];
const browser = await chromium.launch({ executablePath: join(homedir(), 'AppData/Local/ms-playwright/chromium-1187/chrome-win/chrome.exe') });
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 700 ? 800 : 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('bl-cookie-consent', 'rejected'); localStorage.setItem('bl-course-popup', 'dismissed'); } catch {} });
  for (const p of pages) {
    const page = await ctx.newPage();
    try {
      await page.goto('http://localhost:3000' + p, { waitUntil: 'load', timeout: 240000 });
      await page.waitForTimeout(p === '/' ? 7000 : 3000);
      // scroll through so reveal animations run
      await page.evaluate(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(800);
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const sw = document.documentElement.scrollWidth;
        const bad = [];
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const cs = getComputedStyle(el);
          if (cs.position === 'fixed') continue;
          if (r.right > vw + 1 || r.left < -1) {
            // ignore if an ancestor clips it
            let a = el.parentElement, clipped = false;
            while (a && a !== document.body) { const s = getComputedStyle(a); if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) { const ar = a.getBoundingClientRect(); if (ar.right <= vw + 1 && ar.left >= -1) { clipped = true; break; } } a = a.parentElement; }
            if (!clipped) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} [${Math.round(r.left)}..${Math.round(r.right)}]`);
          }
        }
        return { vw, sw, bad: bad.slice(0, 4) };
      });
      const flag = res.sw > res.vw + 1 || res.bad.length ? 'OVERFLOW' : 'ok';
      if (flag !== 'ok') console.log(w, p, flag, `scrollW=${res.sw} vw=${res.vw}`, JSON.stringify(res.bad));
      if ([390, 768, 1024].includes(w)) await page.screenshot({ path: join(out, `${w}-${p.replace(/\W/g, '') || 'home'}.png`), fullPage: true });
    } catch (e) { console.log(w, p, 'FAIL', String(e).slice(0, 100)); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log('done');
