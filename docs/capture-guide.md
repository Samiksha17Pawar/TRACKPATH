# TRACKPATH — Chrome DevTools capture checklist

This guide documents the exact Chrome DevTools reproduction procedure used to capture the verified Network-panel screenshots (`03-network-normal.png`, `04-tracking-request-details.png`, and `05-network-slow4g.png`). The earlier page-state images (`01` and `02`) are supplementary UI views only and do **not** replace Network-panel screenshots.

## Target and action
- Website: https://www.delhivery.com/
- Action: select **AWB**, enter the test value `123456789012`, click **Track Order**.
- The tracking API returns HTTP `200 OK` with an application JSON message indicating `"invalid AWB or very old package"`. Do not describe this as a successful shipment lookup.

## Capture A — Normal
1. Open the target website in Chrome.
2. Open DevTools (`Cmd + Option + I`) and select **Network**.
3. Select **All** (not only Fetch/XHR), enable **Disable cache**, and choose **No throttling**.
4. Clear the Network log, reload the page, and wait for initial resources to settle.
5. Perform the same tracking action once.
6. Ensure at least five useful request rows are visible. If possible, right-click the header and enable **Method** and **Type** columns.
7. Select the tracking Fetch/XHR row and inspect **Headers**, **Response**, and **Timing**.
8. Save screenshots showing (a) the Network list and summary bar and (b) the tracking request details.

## Capture B — Slow 4G
1. Keep **Disable cache** enabled.
2. Change throttling to **Slow 4G**.
3. Clear the Network log and reload the page.
4. Repeat the same tracking action once.
5. Save a screenshot showing the Network list, Slow 4G selection and summary bar.

## Record for each selected request
URL, HTTP method, status code, response Content-Type, transferred/resource size, duration and resource type. Use the exact values shown by DevTools. If a field is not exposed, write `Unavailable in DevTools`.

## Important accuracy checks
- Use the same website, action and DevTools filters in both runs.
- Compare request counts using the same Network filters; Chrome extensions, inline `data:` images and analytics beacons can affect totals.
- Do not invent a 304 or 404 example. Neither `304` nor `404` appeared in the verified cache-disabled captures.
- Do not claim the browser directly exposes the courier company's internal database query.
- Redact personal data before saving screenshots.
- Save the screenshots in `docs/screenshots/` using clear names such as `03-network-normal.png`, `04-tracking-request-details.png`, and `05-network-slow4g.png`.
