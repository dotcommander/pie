# Pie

[Browse packages for the Pi coding agent](https://dotcommander.github.io/pie/). Search, filter and sort a pinned snapshot, bookmark packages locally, or copy a Pi install command. The page runs without a backend or a build step. **Most stars** sorts numerically, including when searching. Choose **Relevance** to put name matches first.

To preview, serve this directory with `python3 -m http.server --bind 127.0.0.1`. The [catalogue files](https://github.com/dotcommander/pie-data) load from jsDelivr with a fallback to the same Git commit on GitHub.

To publish a refresh, push all data files together first. Update the opening `html` tag in `index.html` with the full data commit SHA, file count, UTC refresh date, total package count, distinct names observed this refresh and total reported by npm. Check the count and one package detail in the preview, then push to `main`. GitHub Pages serves the repository root.
