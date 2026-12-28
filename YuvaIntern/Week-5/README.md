# After Class • Pune walks
Week 5 single-page application for YuvaIntern. Extract the ZIP and run `python -m http.server 8000` inside Week-5. Visit http://localhost:8000/ with JavaScript enabled. No installation or API key is required.

## Walkthrough
1. Choose City and open Old Pune. Copy the address ending in #/walk/city into a new tab. The same view should open.
2. Use Back in the original tab to recover the filter. Go Forward and save the walk with Space. Check Saved after a refresh.
3. Remove the final walk. Confirm focus returns to the heading. Follow Explore and open First walk.
4. Open #/abc and return using the recovery link. Turn on reduced motion and try the same transitions.

## Implementation
The HTML shell stays loaded. app.js resolves fragments against known views and catalogue entries. One delegated listener updates a Set and stores its IDs under afterclass.shortlist.v5. Only the walk address travels with a shared link. The map link leaves the app. style.css handles responsive layouts and reduced motion. The artwork continues the After Class project.

## Evidence
See AfterClass_Week5_Report.docx for screenshots and test scope. In test-results.txt the first line covers Explore at 320–1440 px in 10 px increments. OK marks the Chromium interaction runs at each listed width. Empty arrays represent zero reported axe violations for the selected WCAG 2.0 and 2.1 A and AA tags. Storage checks covered invalid JSON and blocked persistence. Physical devices and screen readers remain untested.

## References and credit
- [MDN hashchange](https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event)
- [W3C reduced motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

AI assistance from ChatGPT supported design, code, tests and reporting.
