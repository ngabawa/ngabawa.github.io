NGA BAWA — LAUNCH UI BUILD

This package keeps the existing simulation and save-data logic, and adds a refreshed responsive game interface.

DESIGN / GAMEPLAY CHANGES
- Warm parchment, jade and terracotta palette with accessible text contrast.
- Clear visual hierarchy between the life header, status meters, story feed, action choices and bottom navigation.
- Rebuilt responsive layout for narrow phones, tablets and desktop.
- Burmese labels wrap instead of being clipped or ellipsized.
- Action categories and decision choices use responsive grids; small screens switch to a single column where needed.
- Cards, forms and modal sheets stay within the viewport and scroll internally.
- Added a three-step first-run guide on the start screen.
- Preserved the original game simulation logic and localStorage save keys.

FILES
- index.html: app shell and stylesheet loading.
- style.css: original game styles.
- game-ui.css: launch UI system and responsive overrides.
- game.js: game simulation and interface rendering (includes only the new first-run guide).
- paper.js: bottom navigation and sound/interaction enhancements.
- celebrate.js: celebration effects.
- sw.js / manifest.webmanifest / logo.svg: installable web app support.

DEPLOYMENT
1. Upload the contents of this folder to the same directory on your HTTPS host.
2. Ensure index.html, game.js, style.css, game-ui.css, paper.js, celebrate.js, sw.js, manifest.webmanifest and logo.svg are all deployed together.
3. Hard-refresh the browser after deployment. The service worker cache is versioned nga-bawa-v9.
4. Test one new game and one existing save before public launch.

IMPORTANT TESTS BEFORE ANNOUNCING
- Create a new character and advance at least two in-game years.
- Open each bottom-navigation tab.
- Open and close at least one modal / mini-game.
- Check long Burmese action labels on a narrow phone.
- Load an existing save and confirm its progression is intact.

The JavaScript files pass syntax checks in this build. A complete live-device gameplay test still needs to be performed on the actual hosting domain and target phones.
