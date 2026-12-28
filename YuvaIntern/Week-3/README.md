# After Class — Interactive Pune walking guide

Week 3 · Plain JavaScript

Serve this directory with `python -m http.server 8000` and open http://localhost:8000. No build or package installation is required. Storage availability may differ when opening a file directly. External map links need an internet connection.

## A shortlist for the weekend

The Pune walking guide now lets students save a few places before deciding where to go. Searching for “garden” brings up Saras Baug. A reader can save it, clear the search and find it again under Saved only. Reset filters changes the view without deleting the shortlist.

## How the page responds

The HTML already contains each walk, its description and a map link. A separate JavaScript file reads those cards once and builds a searchable list. An input event updates results while the reader types. Category buttons and the saved filter work together. One render function checks all three conditions and updates the visible cards, the result count and the pressed state of each button.

## Keeping the keyboard in the right place

Removing a saved walk while looking at the shortlist hides the button that had focus. The script moves focus back to Saved only so a keyboard user can return to the full list. When a combination of filters gives no results, the page explains how to recover.

## What stays on the device

A set prevents duplicate entries. Only saved walk titles and the theme preference go into browser storage. The search text stays out of storage. If saving fails, the list still works in memory and a message explains that changes will last only for this visit.

## What testing changed

A test with JavaScript disabled exposed a CSS rule that displayed controls meant to stay hidden. An explicit hidden rule fixed that issue. Chromium checks then passed at eight simulated widths between 320 and 1366 pixels. Tests covered keyboard activation, filtering, reloads, invalid saved data and blocked storage.

## Credits

AI assistance was used for implementation, illustration, testing and documentation. This project builds on the previous After Class design.

## Reproduce the keyboard test

1. Tab to the search box and type garden.
2. Tab to Save walk and press Enter. Reload the page.
3. Enable Saved only, then choose Hills. Expect an empty result.
4. Reset filters. Enable Saved only again. Unsave Saras Baug with Space. Check that focus returns to Saved only.

## References

- https://www.w3.org/WAI/ARIA/apg/patterns/button/examples/button/
- https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
