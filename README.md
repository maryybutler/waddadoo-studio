# Waddadoo Studio V0.2 — PWA
This is the existing V0.2 animation editor with a Progressive Web App installation layer. The original editor script, animation renderer, project JSON format, and export code are unchanged.

## Before moving to the hosted app
Open your existing studio and tap **Save project** to download a JSON backup of any story you want to keep. The installed app uses a web address, so it may not share the local HTML file's saved draft. Use **Open project** in the installed app to restore it.

## Deploy
Extract the ZIP. Upload the five app files into the same directory on an HTTPS static hosting service:
- index.html
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png

No build or npm install is required. Keep these filenames intact. The README is optional. If using your GitHub repo root, the index file must be named index.html.

For GitHub Pages, choose Settings > Pages > Deploy from a branch > main > /(root) > Save, then open the URL from the Pages settings.
IMPORTANT: On GitHub Free, Pages requires a public repository. A Pages site from a private personal repository can also be public, depending on plan/permissions. Do not make your repository or site public unless you intend to share the studio's source/contents. If keeping this studio private, use HTTPS hosting that provides suitable access controls instead.

## Install on your Android phone
Open the deployed HTTPS URL in Chrome (not GitHub's code or file preview). Wait for the page to load. Tap **Install app** in the studio, or open Chrome's three-dot menu and choose Install app / Install and create shortcut > Install. Launch via your home screen or app drawer.

The first online visit downloads the app shell into the offline cache. Once setup has completed, the editor can launch without a connection. Save project JSON backups for anything important. Video export continues to depend on your browser's MediaRecorder support.

For future app updates, replace index.html and bump the cache version in sw.js. Close all open studio windows and reopen online to allow a pending service worker to activate. Existing draft storage remains on the same origin unless browser data is cleared.
