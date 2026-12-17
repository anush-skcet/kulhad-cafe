# Kulhad Café

A café ordering Progressive Web App built with HTML, CSS and JavaScript. No build step.

## Features
Menu with search and categories, cart, checkout, order history with reorder,
installable, works offline, light and dark mode.

## Host on GitHub Pages
1. Create a new public repository, for example `kulhad-cafe`.
2. Choose **Add file > Upload files** and drag in all the files from this folder
   (the files themselves, so `index.html` is at the top level). Commit.
3. Go to **Settings > Pages**. Under "Build and deployment" select
   **Deploy from a branch**, then branch `main`, folder `/ (root)`. Save.
4. After a minute or two, open `https://YOUR-USERNAME.github.io/kulhad-cafe/`.

## Run locally
`python -m http.server 8000`, then open http://localhost:8000
(opening index.html directly will not enable offline support).

## Updating
After editing any file, change `kulhad-v1` in `sw.js` to `kulhad-v2`,
otherwise returning visitors keep seeing the old cached version.

## Limits (demo app)
Orders are saved only in the visitor's browser and are not sent to a café.
There is no online payment.
