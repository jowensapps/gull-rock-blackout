# Gull Rock blackout

An original single-player whodunit for the browser. The great lamp has been stolen from the Gull Rock lighthouse. Work out who took it, what they used and where it's hidden before the computer detectives do.

## Play

Open `index.html` in any modern browser. There is nothing to install or build.

To play it online, turn on GitHub Pages: **Settings > Pages > Deploy from a branch**, then choose `main` and `/ (root)`.

## How it works

- Walk up to two paths each turn. The tide floods two paths every round.
- Ask about a suspect and a tool at the place where you're standing. The first detective holding a matching card shows you one.
- Track what you learn in the notebook, then name the thief. One wrong accusation loses the case.
- Choose two to four rivals, at Relaxed, Sharp or Ruthless.
- Every solved case ends with an illustrated story of the crime.

## Technical notes

Everything is in `index.html`: plain HTML, CSS and JavaScript, with all art drawn as inline SVG. Fonts load from Google Fonts and fall back to system fonts offline. The case in progress and your win count are saved in the browser's local storage.

## Copyright

© 2026 J O Apps. All rights reserved.
