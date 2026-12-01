# CLAUDE.md: Krishna Jadeja portfolio (jadejak4.github.io)

Static portfolio for recruiters. No build step. Live at https://jadejak4.github.io (GitHub Pages, deploys from `main`, root). Every push to `main` goes live in about a minute.

## Goal and design rules
- Audience: recruiters and hiring managers. A non-technical reader should understand it in 15 seconds: name and role, availability, timeline, highlight reel.
- Aesthetic: a "logic analyzer" look (timeline lanes, cursor, traces), with plain-English labels so non-engineers follow it.
- Every role explains Problem / What I did / Why it mattered (business impact, not only tech).
- Keep it simple. Do not add frameworks, bundlers or dependencies.

## File map
- `index.html`: page skeleton only (nav, hero, timeline + role panel, highlight reel, projects, skills, contact, lightbox).
- `data.js`: **single source of truth for content** (`window.SITE`: name, tagline, status, email, links, stats, roles, projects, skills). Most edits happen here.
- `script.js`: renders everything from `data.js` (hero trace, stat cards, timeline bars, role panel, gallery lightbox, theme toggle, deep links).
- `art.js`: inline SVG illustration library (`window.ART`: sar, array, charger, battery, car, robot, pcb, pipeline, dash, target). Themed via CSS classes `.l .t .a .f .afill`.
- `styles.css`: theme variables and all layout. Dark default, light via `data-theme`.
- `assets/`: `Krishnapal_Jadeja_Resume.pdf`, `img/` (GalaxEye photos; `fm-*` Formula Manipal photos, `fm-1-team.jpg` has a baked-in "me!" doodle), favicon in root.

## Conventions
- Timeline bars are placed by decimal year (axis 2019.5 to 2028.5), two lanes: Education / Work & leadership. Leadership roles (Formula Manipal, TA) sit in the work lane with `kind: "lead"` (purple bar). Bars in one lane must not overlap. Cereble was removed on purpose. Bars have min-width 68px, so keep short labels (e.g. "TA", not "Teaching Assistant").
- At 760px and below, the timeline becomes a vertical list. Check phone width after any timeline change.
- Deep links: `#role-<id>` (e.g. `#role-galaxeye`).
- Theme: `data-theme` on `<html>`, stored in localStorage `kj-theme`, set by an inline pre-paint script. Dark `#0B0E0F` with amber `#FFB547` and teal `#5EEAD4`. Light `#F3F5F4` with `#B45309` and `#0F766E`. Fonts: Bricolage Grotesque and Martian Mono.
- Highlight-reel hint uses sessionStorage `kj-hint`.
- "How it works" flow diagrams are archived: `showFlow: false` in `data.js` hides them on every role; the `flow`/`mine` data is kept.
- Each role in `data.js` has: id, dates (decimal start/end), problem/did/why text, bullets, chips, flow, art key or media, optional proofs, optional gallery (shown in the panel's right column instead of the illustration), `rec`.
- Gallery items: `{ src | video, tag, caption, credit, url?, wide?, ratio?, pos? }`. `video` = a short mp4 that autoplays muted and loops like a GIF (Penn/Neurality). `ratio` sets the tile aspect, `pos` the crop focus. A role's `link: { label, url }` adds a link under the panel (Penn: Google Drive robot videos).
- `rec` = `{ quote, name, title, profile, url }`, rendered as the "What my manager said" card. Filled for Astrome (Mohith K Parihar) and Tohands (Sharanjeet Singh Mago), excerpted from Krishna's LinkedIn recommendations. GalaxEye has none.
- Public contact email is **jadejak4@gmail.com** (not the Penn address). Keep it that way everywhere.

## Writing rules for site copy
- First person, plain English, lead with the outcome and the number.
- Only claim what is public or Krishna has confirmed. Metrics in use: PCIe data writes 8x faster, under 1% data loss, SAR compression over 30x (confirmed), firmware updates 85% smaller across 10,000+ devices, 7,000+ EV chargers online, beam steering every 4 ms within 1 degree.
- Hardware at GalaxEye is proprietary. Only use images already public (CEO posts, ideaForge page, LinkedIn) and keep the credit and source link on each.

## Open items (do not invent answers; ask Krishna)
1. Resolved: compression is 30x. Update LinkedIn to match if it still says 10x.
2. Resolved: removed the `[CONFIRM award wording]` tag; Formula Manipal impact keeps the award wording as written.
3. Penn role impact: `[IN PROGRESS: add results as projects finish]`.
4. GalaxEye board photo caption: confirm it is the board Krishna wrote firmware for, and the chip (currently says Zynq UltraScale+ payload board; CEO post calls it AvionEye-I).
5. Resolved: hero tagline is now "I write the code that brings hardware to life, from a radar on a drone to 7,000+ EV chargers."
6. Recommendations: Astrome and Tohands excerpts added; GalaxEye has none. Still to do: a headshot.
7. Resume PDF in `assets/` contains Krishna's US phone number and is public in the repo. Replace with a version without it, or confirm he is fine publishing it.
8. Neurality project link is null (repo is private; photos were copied from it into `assets/img/penn-*`). Set it once the repo goes public (URL is in a comment in `data.js`).
9. Parked: Statiq QA/QC tool (mobile app plus ESP32 over Bluetooth); possible animated GigaSat-on-a-ship artifact (line-of-sight link to a satellite).
10. Highlight reel layout: Krishna will sketch a new arrangement of the card sentences.

## How to work
- Preview: `python3 -m http.server 8000` in the repo root, then open http://localhost:8000.
- Before pushing, check dark, light and phone width (about 390px). Check that images load and the timeline labels are not truncated.
- Commit small, descriptive messages and push to `main`. No build or deploy command is needed.
- Cache busting: GitHub Pages serves files with a 10-minute browser cache. `index.html` loads `styles.css`, `data.js`, `art.js` and `script.js` with `?v=<YYYYMMDDHHMM>`; bump that value in all four places whenever any of those files change, or visitors keep seeing the old version.
- Do not commit secrets. Do not rewrite `data.js` structure without updating `script.js` to match.
