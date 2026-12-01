# Krishnapal Jadeja — portfolio

Single-page portfolio, plain HTML/CSS/JS. No build step, no dependencies.

## Put it online (GitHub Pages, ~5 minutes)

1. On GitHub, create a **public** repo named exactly `jadejak4.github.io`.
2. Upload everything in this folder to the repo root (drag-and-drop on the repo page works), or:
   ```bash
   git init && git add . && git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/jadejak4/jadejak4.github.io.git
   git push -u origin main
   ```
3. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Save.
4. After a minute it's live at **https://jadejak4.github.io**.

## Edit content

All text lives in **`data.js`**. Search for `[` to find every placeholder still to fill.

- **Resume:** save your PDF as `assets/Krishnapal_Jadeja_Resume.pdf` (or change `resume:` in `data.js`).
- **Photos:** put images in `assets/img/` and set e.g. `photo: { src: "assets/img/galaxeye.jpg", caption: "SAR payload electronics" }`. Landscape, ~1600 px wide, under 400 KB each.
- **Photo gallery:** on a role, set `gallery: [{ src, tag, caption, credit, url, wide? }]`. It shows in the right column of the role panel; `wide: true` spans both columns.
- **Recommendations:** on a role, set
  `rec: { quote: "…", name: "Jane Doe", title: "My manager at …", profile: "https://linkedin.com/in/…", url: "<link to the full rec>" }`.
  Leave `rec: null` to hide the block.
- **Timeline bars:** `start` / `end` are decimal years (Jun 2024 ≈ 2024.45).

## Handy links

- Deep link to a role: `https://jadejak4.github.io/#role-galaxeye` (also `astrome`, `statiq`, `tohands`, `fm`, `ta`, `penn`, `manipal`). Good for cover letters.
- Light/dark toggle is in the nav; the visitor's choice is remembered.
