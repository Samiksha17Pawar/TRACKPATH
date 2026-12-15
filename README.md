# Case Study No. 1 – TRACKPATH – TRACING A REQUEST IN A COURIER TRACKING PORTAL

## Project overview
TRACKPATH is a static investigation report for **Full Stack Development – I (MCA 2026–28)**. It examines what happens between a user entering an Air Waybill (AWB) number and clicking **Track Order** on Delhivery's public tracking portal (`https://www.delhivery.com/`) and a response appearing in the browser.

This project is intentionally a **static HTML, CSS, and vanilla JavaScript** dashboard that organizes the verified Chrome DevTools network evidence, request-response sequence diagram, analytical answers, and screenshot captures. It is not a courier platform and does not implement a backend, database, or login system.

## Tech Info
- **HTML5**: semantic report layout and accessible filter controls (`index.html`)
- **CSS3**: responsive desktop/mobile layout and print stylesheet (`style.css`)
- **Vanilla JavaScript**: client-side resource-category filtering (`script.js`)
- **SVG**: labelled client–server sequence diagram (`docs/diagrams/sequence-diagram.svg`)
- **Chrome DevTools**: Elements, Console, and Network panel inspection (`Disable cache`, `No throttling` vs `Slow 4G`)
- **Presentation fonts**: `Manrope` and `DM Mono` loaded via Google Fonts in `style.css` (presentation-only; CSS falls back to `Arial, sans-serif` and `monospace` if offline)

No backend, database, authentication, framework, or external JavaScript library is used or required.

## Observation table
Captured live in Google Chrome DevTools (**Network** panel, filter **All**, **Disable cache** enabled, clean profile with no extensions) on `https://www.delhivery.com/` while repeating the AWB `123456789012` → **Track Order** action under **No throttling** and **Slow 4G**. Full details are recorded in [`docs/observations.md`](docs/observations.md).

| URL (shortened for readability) | HTTP Method | Status Code | Content-Type | Transferred Size | Time Taken (Normal) | Time Taken (Slow 4G) | Resource Type |
|---|---:|---:|---|---:|---:|---:|---|
| `https://www.delhivery.com/` | GET | 200 | `text/html` | 3.0 kB | 297.72 ms | 583.39 ms | Document |
| `/_nuxt/185fed1709e02617a69c.css` | GET | 200 | `text/css` | 6.6 kB | 37.12 ms | 734.65 ms | Stylesheet |
| `cdn.jsdelivr.net/.../materialdesignicons.min.css` | GET | 200 | `text/css; charset=utf-8` | 34.5 kB | 112.97 ms | 1,760.20 ms | Stylesheet |
| `/_nuxt/30a2ac68bc8cb6c8170e.js` | GET | 200 | `text/javascript` | 10.9 kB | 33.74 ms | 882.85 ms | Script |
| `/_nuxt/858a8866b222345e3b34.js` | GET | 200 | `text/javascript` | 91.3 kB | 118.20 ms | 2,750.37 ms | Script |
| `/_nuxt/img/Delhivery_logo.634bf46.webp` | GET | 200 | `image/webp` | 3.8 kB | 40.17 ms | 878.08 ms | Image |
| `/_nuxt/img/home-banner.c195bb1.webp` | GET | 200 | `image/webp` | 147.7 kB | 43.75 ms | 7,339.74 ms | Image |
| `fonts.gstatic.com/.../ibmplexsans/...woff2` | GET | 200 | `font/woff2` | 40.3 kB | 30.44 ms | 1,234.61 ms | Font |
| `dlv-api.delhivery.com/v3/unified-tracking-new?wbn=123456789012` | GET | 200 | `application/json` | 0.8 kB (126 B body) | 263.72 ms | 576.63 ms | Fetch/XHR |

**Tracking Fetch/XHR inspection (`04-tracking-request-details.png`):**
- **URL & Method:** `GET https://dlv-api.delhivery.com/v3/unified-tracking-new?wbn=123456789012`
- **Status & Headers:** `200 OK`, `Content-Type: application/json`, `Content-Length: 126`, `X-Cache: Miss from cloudfront`
- **Response Body:** `{"statusCode":200,"request_id":"04cc6861-3c38-48fb-ada2-9af69b0cd9d2: ","message":"invalid AWB or very old package","data":[]}`
- **Timing (Normal):** DNS `13.83 ms`, Connect `75.54 ms` (SSL `58.74 ms`), Waiting for server response (TTFB) `171.93 ms`, Total `263.72 ms`.

## Resource classification
| Resource Type | Purpose in the Courier Tracking Portal |
|---|---|
| **Document** | Loads the base HTML document structure of the page. |
| **Stylesheet (CSS)** | Controls visual layout, colors, spacing, typography, and responsive behavior. |
| **Script (JS)** | Powers interactive UI behavior, tab selection, form validation, and asynchronous tracking requests. |
| **Image** | Displays brand visuals such as the Delhivery logo and hero banner. |
| **Font** | Supplies web typography (`woff2`) used to render text consistently. |
| **Fetch/XHR** | Sends the asynchronous tracking lookup request and receives JSON data without reloading the full page. |

## Sequence diagram
![TRACKPATH request and response sequence diagram](docs/diagrams/sequence-diagram.svg)

### Layer distinction and observability boundary
- **Client-side (observable):** `User` enters the AWB number and clicks Track; `Browser` initiates HTTP requests and renders the returned tracking status in the UI.
- **Network (observable at browser edge):** `DNS` resolves the domain name to an IP address when not cached; HTTP requests and responses travel between `Browser` and `Web server` (visible in Chrome DevTools Network panel).
- **Server-side (internal steps conceptual):** `Web server` routes the request to the `Application server`, which queries the `Database` for shipment records and builds the HTTP response. Because a public website does not expose its private backend or database internals to Chrome DevTools, steps 5–8 are explicitly marked as **conceptual** rather than directly observed.

## Normal versus Slow 4G comparison
Both captures used identical DevTools settings (**Filter:** `All`, **Disable cache:** ON, clean Chrome profile) and repeated the exact same AWB `123456789012` → **Track Order** action.

| Metric | Capture A — Normal (`No throttling`) | Capture B — Slow 4G (`Slow 4G`) |
|---|---:|---:|
| Throttling profile | No throttling | Slow 4G |
| Cache setting | Disabled (`✓ Disable cache`) | Disabled (`✓ Disable cache`) |
| Total requests (DevTools summary bar)* | 124 | 118 |
| Completed HTTP requests | 93 | 90 |
| Transferred data | 2.3 MB | 2.3 MB |
| Resource size (uncompressed) | 6.6 MB | 6.6 MB |
| DOMContentLoaded | 601 ms | 4.35 s |
| Load event | 2.93 s | 15.71 s |
| Finish (including tracking action) | 6.80 s | 20.33 s |

*\*Note:* The DevTools summary bar counts inline `data:image/webp;base64,...` entries alongside HTTP requests. The minor difference in total requests (124 vs 118) comes from asynchronous third-party analytics/beacon timing under Slow 4G.

**Key observation:** Although transferred data remained **2.3 MB** in both runs, **Load** time jumped from **2.93 s** to **15.71 s** (5.4× slower) and **DOMContentLoaded** rose from **601 ms** to **4.35 s** (7.2× slower). Bandwidth-heavy assets suffered the steepest slowdown—for example, `home-banner.c195bb1.webp` (147.7 kB) went from **43.75 ms** to **7,339.74 ms** and `858a8866b222345e3b34.js` (91.3 kB) went from **118.20 ms** to **2,750.37 ms**. The tiny 126 B tracking JSON response went from **263.72 ms** to **576.63 ms**, primarily due to added Slow 4G latency.

## Analytical answers

### Q1. What do HTTP status codes 200, 304, and 404 mean?
- **HTTP 200 OK:** The HTTP request succeeded and the server returned a response body. In our verified capture, the tracking API returned `200 OK` with the JSON body `{"statusCode":200,...,"message":"invalid AWB or very old package","data":[]}`. An HTTP `200` confirms transport/request success; it does **not** guarantee that a parcel record exists.
- **HTTP 304 Not Modified:** Returned in response to a conditional request when the browser's cached copy of a resource is still valid, allowing the browser to reuse its local copy without re-downloading the response body. *Verification note:* **`304` was not observed** in either capture because **Disable cache** was enabled.
- **HTTP 404 Not Found:** The requested URL, file, or API route could not be found on the server. *Verification note:* **`404` was not observed** in either capture; its meaning is explained conceptually only.

### Q2. Why can a second visit be faster (browser caching)?
On a repeat visit with browser caching enabled, the browser can reuse fresh static assets (stylesheets, scripts, images, and fonts) directly from memory or disk cache instead of downloading them again over the network. If a cached resource requires revalidation, the browser sends a conditional request (for example using `If-None-Match` / `ETag` or `If-Modified-Since`) and the server can reply with `304 Not Modified` so the browser reuses its stored copy. This reduces transferred bytes, network wait time, and overall page load duration.

### Q3. How do frontend, network, and backend performance delays differ, and who fixes them?
- **Frontend delays** stem from large images, heavy or unused CSS/JavaScript, render-blocking resources, excessive third-party scripts, or slow DOM/layout rendering (as seen in the large asset sizes of `home-banner.c195bb1.webp` at 147.7 kB and `858a8866b222345e3b34.js` at 91.3 kB). **Frontend engineers** address these by compressing/resizing images, removing unused CSS, code-splitting or deferring non-critical JS, preloading key assets, and reducing main-thread work.
- **Network delays** stem from low bandwidth, high round-trip latency, DNS lookups, and TCP/TLS handshakes on the user's connection. In our Slow 4G capture, throttling the network alone raised **Load** from `2.93 s` to `15.71 s` and raised tracking API waiting time (`TTFB`) from `171.93 ms` to `562.50 ms`—proving that high waiting time is not automatically a backend fault.
- **Backend / infrastructure delays** stem from slow server-side application processing, unindexed or expensive database queries, slow upstream APIs, or missing server/CDN caching (as seen in `X-Cache: Miss from cloudfront` for uncached dynamic API lookups). **Backend and infrastructure engineers** address these by optimizing application code and database queries, adding server-side or CDN caching, and scaling backend capacity.
- **Diagnosis:** Always inspect the DevTools **Timing** tab (DNS, Connect, SSL, Waiting/TTFB, Content Download) and compare across network conditions before attributing delay to frontend, network, or backend.

## Screenshot evidence

### Verified Chrome DevTools Network-panel captures
1. **Capture A — Normal (`No throttling`, `Disable cache` ON, `All` filter):**
   ![Chrome DevTools Network panel — Normal connection](docs/screenshots/03-network-normal.png)
2. **Tracking Fetch/XHR Request Details (`unified-tracking-new?wbn=123456789012`):**
   ![Chrome DevTools tracking request Headers details](docs/screenshots/04-tracking-request-details.png)
3. **Capture B — Slow 4G (`Slow 4G`, `Disable cache` ON, `All` filter):**
   ![Chrome DevTools Network panel — Slow 4G](docs/screenshots/05-network-slow4g.png)

### Supplementary page-state captures
These earlier page-state captures show the Delhivery tracking UI after submitting AWB `123456789012` under Normal and Slow 4G conditions:
- [`docs/screenshots/01-delhivery-normal-action.png`](docs/screenshots/01-delhivery-normal-action.png)
- [`docs/screenshots/02-delhivery-slow4g-action.png`](docs/screenshots/02-delhivery-slow4g-action.png)

## Project execution instructions
1. Open a terminal in the `TRACKPATH` directory.
2. Start the local static server using either command:
   ```bash
   ./run.sh
   ```
   or directly:
   ```bash
   python3 -m http.server 8000
   ```
   *(If `./run.sh` is not executable on another machine, run `chmod +x run.sh` once.)*
3. Open `http://localhost:8000` in Chrome.
4. Click the resource filter buttons (`All`, `Document`, `CSS`, `Script`, `Image`, `Font`, `Fetch/XHR`) in the **Observations** section to verify interactive filtering.

## Project structure
```text
TRACKPATH/
├── index.html
├── style.css
├── script.js
├── run.sh
├── README.md
└── docs/
    ├── observations.md
    ├── capture-guide.md
    ├── viva-notes.md
    ├── viva-demo-script.md
    ├── diagrams/
    │   └── sequence-diagram.svg
    └── screenshots/
        ├── 01-delhivery-normal-action.png
        ├── 02-delhivery-slow4g-action.png
        ├── 03-network-normal.png
        ├── 04-tracking-request-details.png
        └── 05-network-slow4g.png
```

## Live demonstration
See [`docs/viva-demo-script.md`](docs/viva-demo-script.md) and [`docs/viva-notes.md`](docs/viva-notes.md) for the 5-minute walkthrough and viva Q&A preparation.

## Submission checklist
- [x] Verify HTML, CSS, JavaScript syntax, links, and resource filtering locally.
- [x] Verify sequence diagram includes Browser, DNS, Web server, Application server, and Database with conceptual server/database boundary.
- [x] Capture Chrome DevTools Network panel — Normal, Disable cache ON (`docs/screenshots/03-network-normal.png`, `04-tracking-request-details.png`).
- [x] Capture Chrome DevTools Network panel — Slow 4G, Disable cache ON (`docs/screenshots/05-network-slow4g.png`).
- [x] Update observation table and Normal vs Slow 4G metrics with verified DevTools measurements.
- [ ] Push the verified project to a public GitHub repository and submit the repository URL (manual step — not pushed automatically).
