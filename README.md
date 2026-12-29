# CouponClimb

Static site for **couponclimb.com** — an independent code-check site for SaaS and developer-tool discounts.
Published build lives in `site/` and is served by Cloudflare Pages (project `couponclimb`, production branch `main`).

## What the site says about itself

- What it does: takes discount codes that coupon aggregators and vendor pages advertise, tests each one in the vendor's own checkout in a logged-out browser, and publishes only the ones that still change the price. Failures stay on the page with a date.
- Who it is for: indie developers, students, and small teams paying for writing tools, domains and cloud credit out of their own pocket.
- Launch topics (the three core queries): `grammarly student discount`, `porkbun coupon code`, `digitalocean coupon code`. Each has its own section and anchor id on the homepage.

## Layout

```
site/
  index.html          homepage (hero + three topic sections + method)
  404.html            not-found page
  robots.txt          allow-all + sitemap pointer
  sitemap.xml         single homepage URL, lastmod 2026-12-29
  _headers            security and cache headers (Cloudflare Pages)
  assets/style.css    all styling, no external fonts or JS
```

## Deploy

```powershell
$env:CLOUDFLARE_API_TOKEN = (Get-Content -LiteralPath 'C:\Users\Administrator\DoubaoWork\cf-token.txt' -Raw).Trim()
$env:CLOUDFLARE_ACCOUNT_ID = '5bf3e10969049a0a63bec2f73a467796'
& 'C:\Users\Administrator\DoubaoWork\seo\node_modules\.bin\wrangler.cmd' pages deploy site --project-name couponclimb --branch main
```

Custom domain `couponclimb.com` is attached to the Pages project; the zone is in the same Cloudflare account
(`2ba271708593f50a289206f342c0e87e`), so DNS and the certificate are provisioned by Cloudflare.

## Editing rules

- No code is listed without a checkout attempt on the date shown. Untested claims get `not confirmed`, never a number.
- Every status line carries a date; expired or unconfirmed entries stay visible instead of being deleted.
- No Lorem ipsum, no "coming soon" hero copy, no placeholder text shipped to production.
- Vendor names appear only to describe what is being checked; the site states it is unaffiliated.
