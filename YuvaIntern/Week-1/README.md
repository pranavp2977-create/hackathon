# After Class
Week 1 · Transforming Wireframes into Static Web Pages

Open index.html in any modern browser. Keep style.css beside it. No installation or external resources are needed.

## Layout
The header contains the club name and two navigation links. The introduction pairs a heading and a call to action with an original inline SVG. Three route cards lead into a first-walk guide and a footer. At 760 px and below, grid items stack in reading order.

## Report
After Class is a static landing page for a fictional student walking club in Pune. It answers two questions a student might have after lectures: where could I go for a walk, and what should I bring? The page uses HTML and CSS with an inline SVG illustration. It can be opened locally without downloading fonts, images or JavaScript libraries.

The assignment described a header, navigation, content areas and a footer. No separate wireframe image was visible in the task, so the layout is an original interpretation of that structure. The first section pairs a short introduction with a sunset illustration. The Walks link and the main button both lead to three route descriptions. The First walk link jumps directly to practical advice.

The main layout challenge was keeping three route descriptions readable on smaller screens. CSS Grid displays them side by side on wider screens and stacks them at 760 pixels and below. The introductory text appears before the illustration on phones so readers can reach the main action quickly. A visible focus outline helps people navigate with a keyboard.

Chromium checks covered eight viewport widths from 320 to 1440 pixels, including both sides of the layout breakpoint. No horizontal overflow was detected. The checks also covered the navigation targets, keyboard focus order and the switch between one and three columns.

AI assistance was used to develop the code, run browser checks and prepare this report.
