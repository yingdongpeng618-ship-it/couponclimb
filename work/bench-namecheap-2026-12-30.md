# 对标表 — namecheap coupon code（2026-12-30 实读）

关键词与前三（28 天锁定）：`namecheap coupon code`
1. https://www.namecheap.com/promos/coupons/
2. https://couponfollow.com/site/namecheap.com
3. https://www.retailmenot.com/view/namecheap.com

读法：本机 Chrome（登录态 yingdongpeng618@gmail.com，hl=en&gl=us）逐页打开亲眼看，2026-12-30 读；数字均为页面上当时显示的原话。

## 一、三页各写了什么

| 页面 | 页面主题 | 它们讲了什么（12-30 当时） |
| --- | --- | --- |
| 官方 promos/coupons | 官方月度优惠码页 | 标题 “Namecheap Monthly Coupons”，日期 “Valid December 1 - December 31, 2026”；三条码：WRAPDOM（域名注册/转入，按 TLD 列注册价与转入价）、WRAPPE（“Up to 40% OFF All Plans - Professional Business Email”，按 plan 与 1/2 年列折后价）、WRAPSSL（“Up to 34% OFF High Assurance SSL”）。正文只有码 + 价目表 + “Register domain / Get email / Secure your site” 按钮，没有结账步骤、没有失效排查、没有登录态说明 |
| CouponFollow | 第三方聚合品牌页 | 标题 “Namecheap Promo Codes \| 80% Off \| December 2026”；“Top Namecheap Promo Codes for December 29, 2026”；约 19–20 条码（头牌 “Up to 80% off Domains”，其余 30/40/10/65/47/22/50/67/5/70% 等）；Savings Snapshot：best 80% Off、Typical saving “$2.71 (9%)”、今天成功使用 7 条、最近生效 “2 hours ago”；FAQ（有没有码/多少条/最常用是哪个）、省钱技巧、退款政策、四步结账图示、码失效四条排查、不可叠加说明 |
| RetailMeNot | 第三方聚合品牌页 | 标题 “Namecheap Promo Codes - 70% off Code - December 2026”；“21 VERIFIED OFFERS ON DECEMBER 29TH, 2026”，Coupon Codes 20；头部四条 “47% Off Sitewide / Up to 65% Off Sitewide for Members / Up to 80% Off Domains & Transfers / Black Friday…”；每条码带 “N interested users”；店铺 FAQ（不可叠加、域名 5 天退款、主机 30 天退款、单条码/单次）；页脚自报 “last verified offers … December 19th, 2026” |

## 二、它们全都没有的（本页有机会的空白）

1. 登录态 vs 登出态的差别：三页一个字都没有。实际测到的是“登出用不了、登录能用”“登出看到登录墙”。
2. 金额级的实测：三页全用百分比标语（80%/47%/65%），没有一条给出“这条码在真实购物车里把小计从多少降到多少”。
3. “接受但没降价”的坑：99SPECIAL 在车里提示接受，小计不动；三页都把“Verified/接受”当成功。
4. 报错原话的含义：“This coupon has expired or has already been applied to your account(s)…” 实际是“这个账号已经用过/额度用完”，不是真的过期；三页只写“可能过期”。
5. 官方三条码（WRAPDOM/WRAPPE/WRAPSSL）各自到底管哪个产品、按 TLD 与年限的真实价目：只有官方页有，两个聚合页都没抄全。
6. 一单只能一条码、且多数码只对新单/首年有效：只有 CouponFollow/RetailMeNot 的 FAQ 顺口一提，没有实测口径。

## 三、我能补的独家料从哪取

- 登录态六条码单车实测（2026-12-30，账号 ccnc680861，小计 $12.28 / .com 行 $12.08）：
  WRAPDOM → 12.08 / 11.88；NEWCOM648 → 6.68 / 6.48；WELCOME30 → 11.39 / 11.19；HONEY → 11.68 / 11.48；BL1ZD27 → 11.18 / 10.98；99SPECIAL 提示“COUPON CODE SUCCESSFULLY APPLIED”，小计 12.28 / 12.08 原地不动。
  证据：`C:\Users\Administrator\DoubaoWork\chats\2026-12-30\new-chat\nc_evidence\recheck.json`、logged_in_tests.json、final_*.png
- 登出态 2026-12-30 复测（新购物车，小计 $15.46 / 行 $12.08）：WRAPDOM 弹 “You need to be logged in before you can apply this promo code.”；NEWCOM648、WELCOME30、HONEY、BL1ZD27 四条返回 “This coupon has expired or has already been applied to your account(s)…”。
  证据：signedout_tests.json
- 登出态 2026-12-29 记录（已写进本站页面）：COUPONFCNC 把 $12.28 的车降到 $11.98；其余五条撞登录墙。
  证据：本站 /namecheap-coupon-code/ 页面现存表格与 12-29 当日证据
- 官方三条码原文与价目表：官方页 12-30 当时内容（本文件第一节）
- 已上线页面自身：https://couponclimb.com/namecheap-coupon-code/（登录态六行表 + 官方两条专表 + 7–9 步方法），可直接内链互引

## 四、缺口排序（大的先写）

| 序 | 缺口 | 独家来源 | 建议标题方向 |
| --- | --- | --- | --- |
| 1 | 登录态 vs 登出态到底差多少 | 12-29 / 12-30 两套实测 | “Do Namecheap coupon codes work without signing in?” |
| 2 | 每条码在车里降多少美元 | 五条登录态前后小计 | “Namecheap coupon codes tested in a real $12.28 .com cart” |
| 3 | 接受但没降价 / 报错原话 | 99SPECIAL + 四条报错 | “Code accepted but total unchanged? What Namecheap’s message means” |
| 4 | 官方三条码各自管什么产品 | 官方页价目表 | “WRAPDOM vs WRAPPE vs WRAPSSL: which one applies to your order” |
| 5 | 一单一条码、只对新单/首年 | 实测 + 两站 FAQ | “Stacking, renewals, and second orders: what still works” |

约束：一篇一个缺口；第一屏给答案；独家内容 ≥30%；数字只用上面证据里的值，取不到写 Not obtained。
