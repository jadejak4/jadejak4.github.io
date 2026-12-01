# CLAUDE.md: Krishna Jadeja portfolio (jadejak4.github.io)

Static portfolio for recruiters. No build step. Live at https://jadejak4.github.io (GitHub Pages, deploys from `main`, root). Every push to `main` goes live in about a minute.

## Goal and design rules
- Audience: recruiters and hiring managers. A non-technical reader should understand it in 15 seconds: name and role, availability, highlight reel, timeline.
- Aesthetic: a "logic analyzer" look (timeline lanes, cursor, traces), with plain-English labels so non-engineers follow it.
- Every role explains Problem / What I did / Why it mattered (business impact, not only tech).
- Keep it simple. Do not add frameworks, bundlers or dependencies.

## File map
- `index.html`: page skeleton only (nav, hero, highlight reel, timeline, projects, skills, contact, lightbox).
- `data.js`: **single source of truth for content** (`window.SITE`: name, tagline, status, email, links, stats, roles, projects, skills). Most edits happen here.
- `script.js`: renders everything from `data.js` (hero trace, stat cards, timeline bars, role panel, gallery lightbox, theme toggle, deep links).
- `art.js`: inline SVG illustration library (`window.ART`: sar, array, charger, battery, car, robot, pcb, pipeline, dash, target). Themed via CSS classes `.l .t .a .f .afill`.
- `styles.css`: theme variables and all layout. Dark default, light via `data-theme`.
- `assets/`: `Krishnapal_Jadeja_Resume.pdf`, `img/` (GalaxEye photos), favicon in root.

## Conventions
- Timeline bars are placed by decimal year (axis 2019.5 to 2028.5), three lanes: Education / Work / Leadership. Bars have min-width 68px, so keep short labels (e.g. "TA", not "Teaching Assistant").
- At 760px and below, the timeline becomes a vertical list. Check phone width after any timeline change.
- Deep links: `#role-<id>` (e.g. `#role-galaxeye`).
- Theme: `data-theme` on `<html>`, stored in localStorage `kj-theme`, set by an inline pre-paint script. Dark `#0B0E0F` with amber `#FFB547` and teal `#5EEAD4`. Light `#F3F5F4` with `#B45309` and `#0F766E`. Fonts: Bricolage Grotesque and Martian Mono.
- Highlight-reel hint uses sessionStorage `kj-hint`.
- Each role in `data.js` has: id, dates (decimal start/end), problem/did/why text, bullets, chips, flow, art key or media, optional proofs, optional gallery, `rec` (recommendation, currently null).
- Public contact email is **jadejak4@gmail.com** (not the Penn address). Keep it that way everywhere.

## Writing rules for site copy
- First person, plain English, lead with the outcome and the number.
- Only claim what is public or Krishna has confirmed. Metrics in use: PCIe data writes 8x faster, under 1% data loss, firmware updates 85% smaller across 10,000+ devices, 7,000+ EV chargers online, beam steering every 4 ms within 1 degree.
- Hardware at GalaxEye is proprietary. Only use images already public (CEO posts, ideaForge page, LinkedIn) and keep the credit and source link on each.

## Open items (do not invent answers; ask Krishna)
1. `data.js` GalaxEye bullet: compression figure `[CONFIRM: resume says 30x, LinkedIn says 10x]`. Pick one and match resume and LinkedIn.
2. `data.js` Formula Manipal impact: `[CONFIRM award wording]` (Ather Energy Software Award, Vehicle Tech; Engineering Design Event, Formula Bharat E 2021).
3. Penn role impact: `[IN PROGRESS: add results as projects finish]`.
4. GalaxEye board photo caption: confirm it is the board Krishna wrote firmware for, and the chip (currently says Zynq UltraScale+ payload board; CEO post calls it AvionEye-I).
5. Hero tagline: live text is the older one. Krishna's preferred version, to swap in on his go-ahead: "I turn hardware prototypes into products [link to GalaxEye role]. My firmware runs on 10,000+ devices in the field, meets millisecond deadlines and steers antenna beams to within 1 degree."
6. Recommendations: all `rec: null`. Add LinkedIn screenshots or quotes only with each person's OK. Also a headshot.
7. Resume PDF in `assets/` contains Krishna's US phone number and is public in the repo. Replace with a version without it, or confirm he is fine publishing it.
8. Neurality project link is null. Set it once the repo goes public (URL is in a comment in `data.js`).
9. Parked: Statiq QA/QC tool (mobile app plus ESP32 over Bluetooth); possible animated GigaSat-on-a-ship artifact (line-of-sight link to a satellite).

## How to work
- Preview: `python3 -m http.server 8000` in the repo root, then open http://localhost:8000.
- Before pushing, check dark, light and phone width (about 390px). Check that images load and the timeline labels are not truncated.
- Commit small, descriptive messages and push to `main`. No build or deploy command is needed.
- Do not commit secrets. Do not rewrite `data.js` structure without updating `script.js` to match.
