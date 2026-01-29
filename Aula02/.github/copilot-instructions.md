<!-- Copilot instructions for this small static project -->
# Project snapshot

This is a small static web project used for learning (Aula02). It contains simple HTML, CSS and vanilla JavaScript with no build tooling or external dependencies.

Key files:
- [index.html](index.html) — main page that includes `css/style.css` and `js/script.js`
- [js/script.js](js/script.js) — simple DOM-driven logic (search input changes `img` src)
- [css/style.css](css/style.css) — global reset and component styles (includes image utilities such as `.img-standard`)
- `img/` — image assets used by `index.html`

# Goals for an AI coding agent
- Work conservatively: keep changes minimal and compatible with a static site.
- Prefer edits that are self-contained (update a single HTML/JS/CSS file) and include a short explanation comment in code when adding behavior.
- When changing image paths or adding images, update both `img/` and `index.html` references.

# Architecture & patterns (discoverable)
- No frameworks: editing is done directly in HTML/JS/CSS. There is no bundler or package manager.
- DOM interactions are imperative and small-scale. See `pesquisar()` in [js/script.js](js/script.js) for the primary pattern: read input value, conditionally set `img.src`.
- CSS is global and file-scoped in [css/style.css](css/style.css). New component classes should follow the existing lowercase-hyphen naming (e.g., `.img-standard`, `.img-grid`).

# Conventions & examples
- Naming: files and folders use lowercase names (`css/`, `js/`, `img/`, `pages/`). Keep this convention when adding files.
- JS: use `document.getElementById` and direct `setAttribute`/`src` assignments as in `pesquisar()`; keep code simple and avoid introducing new frameworks.
- Images: prefer using the utility classes in `css/style.css` (e.g., add `class="img-standard img-rounded"` to `<img>` elements).

# Typical change patterns an AI agent may implement
- Add new search keywords in `pesquisar()` alongside existing conditional branches.
- Replace or optimize small UI interactions (debounce inputs, prevent empty searches) but avoid adding heavy libraries.
- Improve accessibility by adding `alt` attributes or labels in `index.html` and linking inputs to labels.

# How to test changes locally
- Open `index.html` in a browser (no build step). Reload to verify changes.
- Use browser DevTools console to inspect DOM and JS errors.

# Merge guidance (if this file already exists)
- Preserve any project-specific notes already present; append or update the "Conventions & examples" and "Typical change patterns" sections rather than replacing the whole file.

# If you need clarification
- Ask which files the user wants changed (e.g., update `index.html` to use the new `img-standard` utility).
- Confirm whether non-trivial refactors (introducing tooling or tests) are permitted.

---
If this summary misses anything you'd like the agent to know (preferred dev workflow, local preview command, or naming conventions), tell me and I'll update the file.
