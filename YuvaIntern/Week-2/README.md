# After Class | Pune walking guide
Week 2 — Responsive web design

Open index.html after extracting the entire folder. Keep the images and stylesheet beside it. The page runs offline, except for the optional Google Maps links.

## Layout choices
The main challenge was keeping navigation and filtering easy to reach without squeezing the title on a phone. The header places navigation on a separate line at 490px and below. The introduction uses CSS Grid and stacks text before the picture at 760px. Type scales with clamp(). The hero image uses object-fit and a different aspect ratio on tablets. Local SVG illustrations scale with the width of each walk.

## Chrome checks
Simulated widths in pixels and number of columns observed in the walk grid

- 320, 360, 390, 491, 580 — one
- 581, 760, 761, 820, 1000 — two
- 1001, 1280 — three

No horizontal page overflow was observed. The four filters, the Old Pune notes and the dark theme switch were tested. This was a browser simulation, not a physical device test. The light theme keeps the sunset colours of Week 1. The optional darker palette helps readers at night. Without scripts, the guide still shows the routes, notes and map links.

## Credits
Original student project concept for Pranav Pawar. AI assistance was used for design, code, illustration and testing. The responsive editorial approach and optional night theme were informed by Wantu’s Winter Solstice write-up at https://dev.to/wantu/glam-up-my-markup-winter-solstice-5bf . No code or artwork was copied from it.
