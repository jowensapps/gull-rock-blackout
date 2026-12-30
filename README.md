# Gull Rock blackout

An original single-player whodunit for the browser. The great lamp has been stolen from the Gull Rock lighthouse. Work out who took it, what they used and where it's hidden before the computer detectives do.

## Play

Open `index.html` in any modern browser. There is nothing to install or build.

To play it online, turn on GitHub Pages: **Settings > Pages > Deploy from a branch**, then choose `main` and `/ (root)`.

## Install as an app

Once it is hosted on GitHub Pages, the game can be installed and played offline.

- **Android, Windows, Mac (Chrome or Edge):** tap **Install app** at the top of the page.
- **iPhone and iPad (Safari):** tap **Share**, then **Add to Home Screen**.

## How it works

- Walk up to two paths each turn. The tide floods two paths every round.
- Ask about a suspect and a tool at the place where you're standing. The first detective holding a matching card shows you one.
- Track what you learn in the notebook, then name the thief. One wrong accusation loses the case.
- Choose two to four rivals, at Relaxed, Sharp or Ruthless.
- Every solved case ends with an illustrated story of the crime.

## Technical notes

The game is in `index.html`: plain HTML, CSS and JavaScript, with the island map drawn as inline SVG. The character, tool and place pictures are in `img`. `manifest.webmanifest`, `sw.js` and the icons make it installable and available offline. Fonts load from Google Fonts and fall back to system fonts offline. The case in progress and your win count are saved in the browser's local storage.

## Copyright

© 2026 J O Apps. All rights reserved.
