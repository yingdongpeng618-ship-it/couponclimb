import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [output] = process.argv.slice(2);
const kit = join(process.env.TEMP, 'joker-rule-audit-kit');
const require = createRequire(join(kit, 'package.json'));
const { chromium } = require('playwright-core');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let browser;
try {
  browser = await chromium.launch({ executablePath: chrome, headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
  const page = await context.newPage();
  const response = await page.goto('https://www.namecheap.com/promos/coupons/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(4000);
  const text = await page.evaluate(() => document.body.innerText);
  const sentences = text
    .split(/\n+/)
    .map(s => s.trim())
    .filter(s => /first-year|premium|aftermarket|Valid December|renewal|WRAPDOM|WRAPPE|WRAPSSL|GHOSTDOT/i.test(s));
  const evidence = {
    url: 'https://www.namecheap.com/promos/coupons/',
    status: response?.status(),
    finalUrl: page.url(),
    title: await page.title(),
    readAt: new Date().toISOString(),
    matchedLines: sentences,
    disclaimerPresent: /first-year registrations and transfers only/i.test(text),
  };
  await page.screenshot({ path: output.replace('.json', '.png'), fullPage: false });
  await writeFile(output, JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify(evidence, null, 2));
  await context.close();
} finally {
  await browser?.close();
}
