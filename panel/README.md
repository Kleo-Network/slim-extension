# Kleo side panel · issue #26

This isolated React 18 entry point implements the four side-panel designs using the screenshots in [issue 26](https://github.com/Kleo-Network/slim-extension/issues/26). The popup and background scripts stay in place.

## Build

From the panel folder run `npm ci` and `npm run build` with Node 20 or newer. The build type-checks the panel, bundles its local assets and writes a standalone preview manifest into dist.

- For a standalone preview, open dist/index.html or load panel/dist as an unpacked extension in Chrome and choose Kleo panel preview from the side panel menu.
- For the full extension, keep panel/dist under the extension root next to the original build. The root manifest points to panel/dist/index.html. Reload the extension. If packaging to another directory, copy panel/dist to the same relative path there.
- For browser tests, install Python Playwright and Chromium (`python -m playwright install chromium`) and run `python verify.py`. CHROMIUM_PATH optionally selects a local Chromium executable. The test writes four screenshots to this directory.

## Scope

This UI preview uses local fixture data. Create and import enter an in-memory profile. The private-key field is disabled. Task playback, XP and withdrawal are simulations. No credentials, transactions, network calls or persistent storage are involved. Only the copy button writes the profile name to the clipboard on request. Preferences reset on sign-out or reload.
