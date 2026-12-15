# Verified Chrome DevTools Observation Log

**Target:** Delhivery public website — `https://www.delhivery.com/`  
**Tool:** Google Chrome DevTools → **Network** panel (clean profile, no browser extensions)  
**Action:** Select **AWB** tab → enter `123456789012` → click **Track Order**  
**Filters & cache:** Filter set to **All**, **Disable cache** enabled in both runs; Capture A = **No throttling**, Capture B = **Slow 4G**.

## Matched HTTP requests (Normal vs Slow 4G)

| Resource | URL (shortened for readability) | Method | Status | Content-Type | Transferred Size | Normal | Slow 4G |
|---|---|---:|---:|---|---:|---:|---:|
| Document | `https://www.delhivery.com/` | GET | 200 | `text/html` | 3.0 kB (3,015 B) | 297.72 ms | 583.39 ms |
| Stylesheet | `/_nuxt/185fed1709e02617a69c.css` | GET | 200 | `text/css` | 6.6 kB (6,617 B) | 37.12 ms | 734.65 ms |
| Stylesheet | `cdn.jsdelivr.net/.../materialdesignicons.min.css` | GET | 200 | `text/css; charset=utf-8` | 34.5 kB (34,457 B) | 112.97 ms | 1,760.20 ms |
| Script | `/_nuxt/30a2ac68bc8cb6c8170e.js` | GET | 200 | `text/javascript` | 10.9 kB (10,851 B) | 33.74 ms | 882.85 ms |
| Script | `/_nuxt/858a8866b222345e3b34.js` | GET | 200 | `text/javascript` | 91.3 kB (91,282 B) | 118.20 ms | 2,750.37 ms |
| Image | `/_nuxt/img/Delhivery_logo.634bf46.webp` | GET | 200 | `image/webp` | 3.8 kB (3,844 B) | 40.17 ms | 878.08 ms |
| Image | `/_nuxt/img/home-banner.c195bb1.webp` | GET | 200 | `image/webp` | 147.7 kB (147,713 B) | 43.75 ms | 7,339.74 ms |
| Font | `fonts.gstatic.com/.../ibmplexsans/...woff2` | GET | 200 | `font/woff2` | 40.3 kB (40,272 B) | 30.44 ms | 1,234.61 ms |
| Fetch/XHR | `dlv-api.delhivery.com/v3/unified-tracking-new?wbn=123456789012` | GET | 200 | `application/json` | 0.8 kB (789 B; 126 B body) | 263.72 ms | 576.63 ms |

## Tracking Fetch/XHR request details (`04-tracking-request-details.png`)
- **Request URL:** `https://dlv-api.delhivery.com/v3/unified-tracking-new?wbn=123456789012`
- **Request Method:** `GET`
- **Status Code:** `200 OK`
- **Remote Address:** `13.227.249.42:443`
- **Key Response Headers:** `Content-Type: application/json`, `Content-Length: 126`, `X-Cache: Miss from cloudfront`, `Via: 1.1 ... cloudfront.net (CloudFront)`
- **Observed Response Body:**
  ```json
  {"statusCode":200,"request_id":"04cc6861-3c38-48fb-ada2-9af69b0cd9d2: ","message":"invalid AWB or very old package","data":[]}
  ```
- **Observed Timing (Normal):** DNS `13.83 ms`, Initial connection `75.54 ms` (SSL `58.74 ms`), Waiting for server response (TTFB) `171.93 ms`, Total `263.72 ms`.
- **Observed Timing (Slow 4G):** Waiting for server response (TTFB) `562.50 ms`, Total `576.63 ms`.

## Page-level comparison (DevTools Network summary bar)

| Metric | Capture A — Normal (`No throttling`) | Capture B — Slow 4G (`Slow 4G`) |
|---|---:|---:|
| Cache setting | Disabled (`✓ Disable cache`) | Disabled (`✓ Disable cache`) |
| Filter | `All` | `All` |
| Total requests (summary bar)* | 124 | 118 |
| Completed HTTP requests | 93 | 90 |
| Transferred data | 2.3 MB | 2.3 MB |
| Resource size (uncompressed) | 6.6 MB | 6.6 MB |
| DOMContentLoaded | 601 ms | 4.35 s |
| Load event | 2.93 s | 15.71 s |
| Finish (after tracking action) | 6.80 s | 20.33 s |

*\*Note:* The DevTools summary bar includes inline `data:image/webp;base64,...` entries alongside HTTP requests. The slight request-count difference (124 vs 118) reflects asynchronous third-party analytics/beacon requests firing at different times under Slow 4G. Both runs used the exact same filter (`All`) and `Disable cache` setting in a clean browser profile.

## Status-code verification
- **`200 OK`:** Observed across all primary document, stylesheet, script, image, font, and tracking API requests (89 HTTP 200 responses in Normal; 88 in Slow 4G). For the tracking API, HTTP `200` indicates transport/HTTP success even though the JSON payload reports `"invalid AWB or very old package"`.
- **`304 Not Modified`:** **Not observed** in either capture because **Disable cache** was enabled. Explained conceptually for cache-enabled revisits.
- **`404 Not Found`:** **Not observed** in either capture. Explained conceptually only.

## Screenshot evidence
- [`screenshots/03-network-normal.png`](screenshots/03-network-normal.png) — Chrome DevTools Network panel (Normal, `Disable cache` checked, `All` filter, summary bar).
- [`screenshots/04-tracking-request-details.png`](screenshots/04-tracking-request-details.png) — Chrome DevTools Headers/details view for `unified-tracking-new?wbn=123456789012`.
- [`screenshots/05-network-slow4g.png`](screenshots/05-network-slow4g.png) — Chrome DevTools Network panel (`Slow 4G`, `Disable cache` checked, `All` filter, summary bar).
- [`screenshots/01-delhivery-normal-action.png`](screenshots/01-delhivery-normal-action.png) & [`screenshots/02-delhivery-slow4g-action.png`](screenshots/02-delhivery-slow4g-action.png) — Supplementary page-state captures of the Delhivery tracking UI.

## Interpretation of timing
Under Slow 4G throttling, total **Load** time rose from **2.93 s** to **15.71 s** (5.4× slower) and **DOMContentLoaded** rose from **601 ms** to **4.35 s** (7.2× slower), even though transferred data remained identical (**2.3 MB**). Bandwidth-heavy frontend assets experienced the largest absolute slowdown—for example, `home-banner.c195bb1.webp` (147.7 kB) jumped from **43.75 ms** to **7,339.74 ms** and `858a8866b222345e3b34.js` (91.3 kB) jumped from **118.20 ms** to **2,750.37 ms**. Meanwhile, the small `126 B` JSON tracking API call increased from **263.72 ms** to **576.63 ms**, primarily reflecting added Slow 4G round-trip latency (`TTFB` 171.93 ms → 562.50 ms).
