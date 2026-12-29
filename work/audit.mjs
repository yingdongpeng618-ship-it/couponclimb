import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [url, output] = process.argv.slice(2);
const kit = join(process.env.TEMP, 'joker-rule-audit-kit');
const require = createRequire(join(kit, 'package.json'));
const { chromium, devices } = require('playwright-core');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const results = [];
let browser;
try {
  browser = await chromium.launch({ executablePath: chrome, headless: true });
  for (const [mode, opts, scheme] of [
    ['mobile-light', devices['Pixel 7'], 'light'],
    ['desktop-light', { viewport: { width: 1280, height: 850 } }, 'light'],
  ]) {
    const context = await browser.newContext({ ...opts, colorScheme: scheme });
    const page = await context.newPage();
    const vitals = await (await import('node:fs/promises')).readFile(join(kit, 'node_modules/web-vitals/dist/web-vitals.iife.js'), 'utf8');
    await page.addInitScript({ content: vitals + '\nwindow.auditVitals={}; for (const key of ["LCP","CLS","INP"]) webVitals["on"+key](m=>{window.auditVitals[key]=m.value},{reportAllChanges:true});' });
    const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(2500);
    // generate a couple of interactions so INP has candidates
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(600);
    await page.mouse.click(20, 200);
    await page.keyboard.press('Tab');
    await page.waitForTimeout(1200);
    await page.waitForFunction(() => window.auditVitals && window.auditVitals.LCP !== undefined, null, { timeout: 15000 }).catch(() => {});
    const metrics = await page.evaluate(() => window.auditVitals);
    const dom = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()),
      images: [...document.images].map(i => i.getAttribute('alt')),
      overflow: document.documentElement.scrollWidth > innerWidth,
      tables: document.querySelectorAll('table').length,
    }));
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const axe = await page.evaluate(async () => {
      const audit = await axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] });
      return { violations: audit.violations.map(v => v.id), incomplete: audit.incomplete.map(v => v.id) };
    });
    await page.screenshot({ path: output.replace('.json', '-' + mode + '.png'), fullPage: false });
    results.push({ mode, status: response?.status(), ...dom, metrics, axe });
    await context.close();
  }
  const sitemap = await fetch('https://couponclimb.com/sitemap.xml');
  const xml = await sitemap.text();
  const count = xml.split('<loc>https://couponclimb.com/namecheap-coupon-code/</loc>').length - 1;
  const pass = results.every(r => r.status === 200 && r.canonical === 'https://couponclimb.com/namecheap-coupon-code/' &&
    r.h1.length === 1 && !r.overflow && !r.axe.violations.length && r.metrics.LCP <= 2500 && (r.metrics.CLS ?? 0) <= 0.1 &&
    (r.metrics.INP ?? 0) <= 200) && sitemap.ok && count === 1;
  const evidence = JSON.stringify({ url, sitemapStatus: sitemap.status, sitemapCount: count, pass, results }, null, 2);
  await writeFile(output, evidence);
  console.log(evidence);
  if (!pass) process.exitCode = 1;
} finally {
  await browser?.close();
}
