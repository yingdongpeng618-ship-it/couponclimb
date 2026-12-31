import { createRequire } from 'node:module';
import { join } from 'node:path';

const kit = join(process.env.TEMP, 'joker-rule-audit-kit');
const require = createRequire(join(kit, 'package.json'));
const { chromium } = require('playwright-core');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const [url, output] = process.argv.slice(2);
let browser;
try {
  browser = await chromium.launch({ executablePath: chrome, headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
  const page = await context.newPage();
  const r = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(1500);
  const el = page.locator('#renewals');
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await el.screenshot({ path: output });
  const box = await el.boundingBox();
  const headings = await page.evaluate(() => Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()));
  console.log(JSON.stringify({ status: r?.status(), sectionBox: box, h2s: headings }, null, 2));
  await context.close();
} finally {
  await browser?.close();
}
