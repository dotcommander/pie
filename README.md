# Pie

[Browse packages for the Pi coding agent](https://dotcommander.github.io/pie/). Search, filter and sort a pinned snapshot, bookmark packages locally, or copy a Pi install command. The page runs without a backend or a build step. **Most stars** sorts numerically, including when searching. Choose **Relevance** to put name matches first.

While [pi.dev/packages](https://pi.dev/packages) is the official gallery, Pie is a pinned, zero-backend snapshot with numeric star sorting (including during search), rolling 8-snapshot download history, and local bookmarks.

Pie indexes public metadata only and does not audit or endorse packages; review extension source before running `pi install`.

To preview, serve this directory with `python3 -m http.server --bind 127.0.0.1`. The [catalogue files](https://github.com/dotcommander/pie-data) load from jsDelivr with a fallback to the same Git commit on GitHub.

To publish a refresh, push all data files together first. Update the opening `html` tag in `index.html` with the full data commit SHA, file count, UTC refresh date, total package count, distinct names observed this refresh and total reported by npm. Check the count and one package detail in the preview, then push to `main`. GitHub Pages serves the repository root.

## Trade-offs

- **Manual metadata pinning** in `index.html` avoids an extra manifest round-trip and guarantees atomic previews for a given data commit.
- **Retained unseen packages** keep their names with stale/unknown fields when they fall outside npm's current search window rather than disappearing silently.

## Reuse for another ecosystem

- Fork `pie` and `pie-data`.
- Emit the same numbered JSON array schema (`catalogue-1.json`, `catalogue-2.json`, …) from your own data exporter.
- Update the pinned commit SHA, file count, refresh date, and package counts in `index.html`'s opening `<html>` tag (and point the data base URLs in `pie.js` to your fork).
