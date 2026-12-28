# After Class · Faster, more accessible Pune walks

Week 4 of the YuvaIntern Frontend Web Developer internship. The same three walks, filters, local shortlist and colour themes from Week 3 are available here. No install or account is required.

## Run the guide

Serve this folder with `python -m http.server 8000` and open <http://localhost:8000>. Searches stay in memory. The browser stores saved route names and the theme on this origin. The map links open Google Maps when selected.

## What changed and how to check it

The Week 3 landscape alone accounted for 589,088 of 606,935 downloaded body bytes. A phone that displayed it at 351 CSS pixels still fetched the full 1,536-pixel image. The revised page provides 480, 768 and 1,280 pixel WebP candidates. The browser uses the slot size and display density to choose one. A slightly larger size hint in the tablet range allows for cropping the near-square frame. Only the main image receives high priority. Route illustrations have reserved dimensions and can load lazily.

The stylesheet shares colour variables across the themes. Added rules support forced colours, the skip link and accessible text. CSS grew slightly, so the file-size reduction comes primarily from the images. The figures below count what each test loaded, not every candidate on disk.

| Viewport | Version | Selected image | Page body bytes | Median LCP |
| --- | --- | ---: | ---: | ---: |
| 390 px | Week 3 | 589,088 B | 606,935 | 1,424 ms |
| 390 px | Week 4 | 34,738 B | 54,278 | 280 ms |
| 1280 px | Week 3 | 589,088 B | 606,935 | 1,436 ms |
| 1280 px | Week 4 | 83,104 B | 102,644 | 416 ms |

[All 20 measurements](measurements.csv) · [Illustrated report](AfterClass_Week4_Report.docx)

Serve the previous and current folders over the same local HTTP server. Use Chromium 141 with a fresh context per trial, cache off, 850 px height, device scale factor 1, 80 ms network latency, 500,000 bytes/s download and 200,000 bytes/s upload. Run five times per viewport and version, reversing the order on alternate trials. The table uses the median of the last Largest Contentful Paint entry observed by network idle, before any input. Sum encodedBodySize from navigation and resource timing entries for page bytes. Headers are excluded. These are lab results. Real phones, connections, display densities and local caches can change the result.

## Keyboard walkthrough

1. Press Tab, Enter and Tab from the top. The skip link moves focus to main, then to Find my walk. The earlier route took seven Tab presses at 390 and 1280 px.
2. Follow Find my walk. Select City with Space. The live result text identifies Old Pune, even if the previous filter also returned one walk.
3. Reset and search for “  gArDen ”. Save Saras Baug. Reset clears filters and keeps the saved route. After a reload, enable Saved only and remove the route. Focus returns to Saved only when the card disappears.
4. Open Walk notes. The summary, save button and map link each have a route-specific accessible name. The save label stays fixed while aria-pressed and a check mark show its state. Decorative cards have empty image alternatives. The main illustration has a descriptive alternative.
5. Disable JavaScript. The three walks and native notes remain available. With storage blocked, a message explains the temporary shortlist. Invalid JSON falls back to empty preferences.

## Test coverage and limits

The page and article widths were compared at every 10 px from 320 through 1440 px, 113 checks in all. The interaction checks covered 320, 360, 370, 371, 380, 381, 390, 490, 491, 580, 581, 760, 761, 820, 1000, 1001, 1280 and 1440 px. The test scrolled images into view before checking that they decoded. Forced-colour simulations at 2× density covered 320, 390, 820 and 1280 px.

Six axe-core 4.10.3 scans used WCAG 2.0 and 2.1 A and AA tags on the unfiltered page at 390, 820 and 1280 px in both themes. Each scan returned 24 passes and no reported violations. Body text contrast was 7.57:1 on cream and 11.38:1 on dark green. Automated checks cover only part of accessibility. Speech output, other browser engines, physical devices and live map directions remain unverified.

## References and credits

- [web.dev on descriptive responsive images](https://web.dev/learn/images/descriptive)
- [W3C skip link technique](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- [W3C button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

This iteration uses the earlier After Class source and original illustrations. The references informed the implementation. AI assistance was used for code, artwork, testing, analysis and documentation.
