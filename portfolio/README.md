# Hitesh M portfolio

Zero-backend site. Files: `index.html` (layout and styles), `app.js` (rendering), `scene.js` (space background), `icons.js` (brand logos), `art.js` (all the illustrations), `fonts/` (Fredoka + Comic Neue), `resume/` (your PDF and Word resume), and **`data.js`, the only file you edit.**

## Update in seconds
- **Project:** copy a `{ name, stack, desc, url }` block in `projects` (leave `url: ""` for private work).
- **Log / experience slide:** copy a block in `logs` or `experience`.
- **Skill:** add `{ name: "Zod", category: "Backend & data" }` to `skills`. A new category name creates a new card and filter tab. Known logos appear automatically.
- **Illustrations:** project cards use `art` (room, chart, graph, code) and experience slides use `art` (people, laptop) in `data.js`. Edit or add drawings in `art.js`.
- **Project screenshots:** put images in `img/<project>/` and add `cover` plus a `shots: [{ src, thumb, title, text }]` list to a project in `data.js`. The card then shows the cover and opens a full-screen gallery (arrow keys, swipe and thumbnails work).
- **Live link:** add `live: "https://..."` to a project to show an "Open live app" button.
- **Resume viewer:** "View resume" opens a full-screen viewer (zoom, download, close). It loads pdf.js from cdnjs and falls back to the browser's own PDF view.
- **Resume:** replace the two files in `resume/` (keep the same names) and the download buttons and preview update automatically.
- **Intro:** a launch sequence plays on first visit each session (shortened on return visits, skippable with a click or key) and ends with a hyperspace star reveal. Tune its length with `MIN` at the bottom of `app.js`.
- **Mountains:** the About and footer scenes come from `ART.range({...})` in `art.js` (options: `fuji`, `moon`, `aurora`, `tent`, `seed`).
- **Pages:** each section is a full-screen page with snap scrolling, a page counter and a dot pager. The contact form opens the visitor's email app (no backend needed).
- **Flip cards:** projects and "What I bring" flip on hover (desktop) or tap (phone).
- **Hero badge:** edit or clear `pill`. **Mission log:** `mission.current` plus `about.learning`.
- Search `EDIT ME` in `data.js` to find every placeholder.

## Host on GitHub Pages (01-hitesh.github.io)
1. Create a public repo named exactly `01-hitesh.github.io`.
2. Upload everything in this folder (including `fonts/`) to the repo root, commit to `main`.
3. Settings → Pages → Deploy from branch → `main` / root. Live at https://01-hitesh.github.io in a minute or two.
