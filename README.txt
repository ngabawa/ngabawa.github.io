Nga Bawa — repaired build

Files:
- index.html: app shell, safe runtime error panel, loads all three JS modules.
- game.js: original game logic preserved.
- paper.js: original paper UI/navigation/audio add-on preserved.
- celebrate.js: now included so milestone celebrations work.
- style.css: original styles plus responsive/accessibility polish.
- manifest.webmanifest, sw.js, logo.svg: PWA install/offline support.

Run:
1. Upload/extract the whole folder to the same directory on your static host.
2. Serve over HTTPS (or localhost). Service workers and PWA installation require a secure context.
3. Open index.html through the hosted URL, not by opening the HTML file directly.
4. Existing saves are kept in browser localStorage; do not clear site data if you want to retain them.

The original game.js gameplay logic has been kept intact. This build repairs the page wiring and adds a more reliable app shell/UI layer.

UI repair update (v8): ui-fix.css now applies responsive layout rules after the legacy theme. It fixes narrow-screen stat wrapping, Burmese button text clipping, choice-grid reflow, modal sizing, and bottom navigation spacing. The service worker cache was bumped to v8 so older cached styles are replaced.
