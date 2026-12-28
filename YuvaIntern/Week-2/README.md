# After Class | Pune walking guide
Week 2 — Responsive web design

Open index.html after extracting the entire folder. Keep the images and stylesheet beside it. The page runs offline, except for the optional Google Maps links.

## Layout choices
The main challenge was keeping navigation and filtering easy to reach without squeezing the title on a phone. The header places navigation on a separate line at 490px and below. The introduction uses CSS Grid and stacks text before the picture at 760px. Type scales with clamp(). The hero image uses object-fit and a different aspect ratio on tablets. Local SVG illustrations scale with the width of each walk.

## Reproduce the layout checks

In Chromium, set the viewport height to 850 CSS pixels, keep the default font size and select All walks. Resize across the boundaries below. Use the element inspector to measure the first article and the main heading.

| Viewport width | Card columns | First card width | Heading size |
| ---: | ---: | ---: | ---: |
| 390 | 1 | 351 | 41 |
| 580 | 1 | 522 | 48 |
| 581 | 2 | 249.4 | 48 |
| 760 | 2 | 330 | 48 |
| 761 | 2 | 326.6 | 40.8 |
| 1000 | 2 | 433 | 53.6 |
| 1001 | 3 | 281 | 53.7 |
| 1280 | 3 | 363.7 | 68.6 |

All dimensions are CSS pixels. The 18-width check ranged from 320 to 1440 px. No page overflow was detected. At 390 px, forcing three equal columns in DevTools left 101 px per card. The original Old Pune card overflowed internally by 17 px. Allowing long words to wrap fixed that overrun, but the description still needed ten lines. One column brings it down to three.

## Keyboard and fallback checks

1. Tab to Dark mode. Press Space and Enter to turn it on and off.
2. Select City with Space. Only Old Pune should remain and the status text should read “Showing Old Pune.”
3. Return to All walks. Open each Walk notes control with Enter. Tab to its map link and check the query. Use Shift+Tab and Space to close the notes.
4. Disable JavaScript and reload. The theme and filters should disappear while the routes, notes and map links remain available.

The CSS now respects hidden controls even when a general button rule sets display. Checks at 320, 390, 820 and 1280 px found no inactive buttons with scripts disabled. Six axe-core 4.10.3 checks on the unfiltered guide at 390, 820 and 1280 px in both themes reported no violations with WCAG 2.0 and 2.1 A and AA tags. Physical devices, live directions and spoken screen reader output were outside the tests.

[Read the updated report with screenshots and measurements](AfterClass_Responsive_Report.docx).

## Credits
Original student project concept for Pranav Pawar. AI assistance was used for design, code, illustration and testing. The responsive editorial approach and optional night theme were informed by Wantu’s Winter Solstice write-up at https://dev.to/wantu/glam-up-my-markup-winter-solstice-5bf . No code or artwork was copied from it.
