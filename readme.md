# Palettab (Dark)

A Chrome & Firefox new-tab extension that surfaces a fresh set of color
palettes (via [ColourLovers](http://www.colourlovers.com/)) and fonts (via
[Google Fonts](https://www.google.com/fonts)) every time you open a new tab.

This is a **maintained fork** of the original
[tholman/palettab](https://github.com/tholman/palettab) by
[Claudio Guglieri](https://twitter.com/claudioguglieri) &
[Tim Holman](https://twitter.com/twholman), updated for the current Chrome
extension ecosystem:

- **Manifest V3** — migrated from the deprecated MV2 so it loads in modern Chrome.
- **Dark theme** — the interface and landing page use a shared dark palette.
  The extension's dark styling and dynamic per-swatch text color come from
  [efskap/palettab-dark](https://github.com/efskap/palettab-dark); the dark
  landing page is new here.
- **Modern new-tab indicator** — the landing page's old Chrome "+" image is now
  an inline, theme-aware SVG.

Lineage: [tholman/palettab](https://github.com/tholman/palettab) → efskap's
[dark edit + dynamic text color](https://github.com/efskap/palettab-dark) → this
Manifest V3 fork.

## Screenshots

**Extension (new tab):**

![Palettab new tab, dark theme](screenshots/extension-newtab.png)

**Landing page:**

![Palettab landing page, dark theme](screenshots/site.png)

## Layout

```
app/     the browser extension (chrome_url_overrides newtab page)
site/    the marketing / landing page
```

## Install (from the stores)

- Chrome: [Chrome Web Store](https://chrome.google.com/webstore/detail/palettab/bidckpnndigbjhmojikkhmejkfkpgoih)
- Firefox: [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/palettab-newtab/)

> Note: the store listings still point at the original upstream extension.

## Run the extension locally (unpacked)

**Chrome**

1. Visit `chrome://extensions`.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select the `app/` folder.
4. Open a new tab.

There is **no background service worker to inspect** — Palettab is only a
new-tab override page, with no background context, content scripts, popup or
options page, so nothing runs outside the new-tab page itself.

**Firefox**

1. Visit `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and select `app/manifest.json`.
3. Open a new tab.

## Development

Styles are written in SCSS and compiled to CSS. Any Dart Sass works; a version
pinned for older Node is shown below.

```bash
# extension styles
npx sass app/scss/styles.scss app/css/styles.css

# site styles
npx sass site/scss/styles.scss site/css/styles.css

# preview the site
python3 -m http.server 8123 --directory site   # then open http://localhost:8123
```

### Dark theme tokens

Colors are driven by a single `:root` token set, mirrored in both
`app/scss/styles.scss` and `site/scss/styles.scss`:

| Token                  | Value     | Use                              |
| ---------------------- | --------- | -------------------------------- |
| `--color-surface`      | `#212127` | page, cards, panels, footer      |
| `--color-text`         | `#e9e3d5` | primary text                     |
| `--color-text-muted`   | `#d5ccba` | secondary / creator text         |
| `--color-accent`       | `#b6cfd0` | logo accent                      |
| `--color-text-strong`  | `#e3dcce` | reload icon (extension)          |
| `--color-text-bright`  | `#fbf7f1` | brightest hex label (extension)  |

Per-swatch hex labels in the extension pick dark or light text automatically
via `textColorFor()` in `app/js/palettab.js` (ITU-R BT.709 luma).

## Packaging the extension

Zip the contents of `app/` (not the folder itself) and upload the archive to the
target store's developer dashboard.

## Differences from upstream

- Manifest V3 (`manifest_version: 3`), `browser_specific_settings.gecko` for
  Firefox, `permissions: []`, and an `icons` block.
- Dark theme across the extension and site, tokenized into CSS variables.
- Landing-page new-tab indicator replaced with an inline SVG.

## License

The MIT License (MIT). Original work © Tim Holman & Claudio Guglieri.
