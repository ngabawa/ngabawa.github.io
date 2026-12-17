# ငါ့ဘဝ - မြန်မာ · Deploy notes

Upload **all** of these to the same folder (keep the `icons/` folder):

    index.html   style.css   game.js   sw.js   manifest.webmanifest
    FMMoeTeinPyin.ttf        <- your font, exact file name, same folder as style.css
    icons/  (icon-192.png icon-512.png icon-maskable-192.png icon-maskable-512.png apple-touch-icon.png favicon.ico favicon-32.png)

## It must be served over HTTPS (GitHub Pages is fine)
Offline mode, install-as-app and the service worker do not work from a file:// path.

## Updating later
1. Change files.  2. Open `sw.js` and bump `VERSION` (e.g. 'ngb-v2.0.1').  3. Upload.
Players get the new version the next time they open the app (close and reopen once).
If the font or an old layout still shows: clear the site data once (Settings > Safari/Chrome > site data), or reinstall the app.

## Install as an app
- Android / Chrome: the in-game "ထည့်သွင်းမည်" bar, or the browser menu > Install app.
- iPhone / iPad (Safari only): Share button > "Add to Home Screen".

## Reviewing Burmese wording
`strings_for_review.csv` lists every Burmese string in the game (2,187). Fill the last column only where the text is wrong and send it back; each fix is then applied everywhere.
