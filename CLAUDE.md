# CLAUDE.md: Krishna Jadeja portfolio (jadejak4.github.io)

Static portfolio for recruiters. No build step. Live at https://jadejak4.github.io (GitHub Pages, deploys from `main`, root). Every push to `main` goes live in about a minute.

## Goal and design rules
- Audience: recruiters and hiring managers. A non-technical reader should understand it in 15 seconds: name and role, timeline, highlight reel. The hero availability card (availability, location, hardware, software) was removed on purpose. In its place: the availability line under the tagline (`open` in data.js) and a dashed "currently working on" card that reveals `now` behind a "don't tell anyone" button (Krishna liked the cookie gimmick).
- Aesthetic: a "logic analyzer" look (timeline lanes, cursor, traces), with plain-English labels so non-engineers follow it.
- Every work role explains Problem / What I did / Why it mattered (business impact, not only tech). Education panels have no problem block and no technical detail; a role with `facts` (Manipal: GPA, rank, coursework) shows those in place of the story.
- Keep it simple. Do not add frameworks, bundlers or dependencies.

## File map
- `index.html`: page skeleton only (nav, hero, timeline + role panel, highlight reel, projects, skills, contact, lightbox).
- `data.js`: **single source of truth for content** (`window.SITE`: name, tagline, email, links, stats, roles, projects, skills). Most edits happen here.
- `script.js`: renders everything from `data.js` (hero trace, stat cards, timeline bars, role panel, gallery lightbox, theme toggle, deep links).
- `art.js`: inline SVG illustration library (`window.ART`: sar, array, charger, battery, car, robot, pcb, pipeline, dash, target). Themed via CSS classes `.l .t .a .f .afill`.
- `styles.css`: theme variables and all layout. Dark default, light via `data-theme`.
- `assets/`: `Krishnapal_Jadeja_Resume.pdf`, favicon in root, and `img/`:
  - `galaxeye-1..5`: public GalaxEye/CEO/ideaForge images, each credited and linked.
  - `astrome-1-gigasat.jpg`: Astrome's own GigaSat render (astrome.co/gigasat) on a navy background, credited to astrome.co.
  - `statiq-1-charger.jpg`: Krishna's photo of a Statiq charger installed in Gujarat.
  - `fm-1-team.jpg`: Krishna's team photo (from `assets/My Team.avif`), cropped, with a baked-in amber circle + arrow + "me!" doodle (Caveat font). Krishna is second row from the back, left of centre, in glasses.
  - `fm-2-car.jpg`, `fm-3-hockenheim.jpg`: Formula Manipal Instagram posts ClEMKrCLFL_ and CjieZlsh1sP (Hockenheimring, FS Germany 2022), credited and linked.
  - `penn-1-neurality.mp4` (5 s loop), `penn-2-robot-surface.jpg`, `penn-3-robot-balancing.jpg`: Neurality robot, from Krishna and the private course repo.
  - `manipal-1-guest-lecture.jpg`: Krishna's photo with the ECE head of department at Manipal, after a guest lecture on careers in the electronics industry.
  - `fm-4-telemetry-first.jpg`: Krishna's own first dashboard (2021–22). `fm-5-telemetry-today.mp4` (screen recording, cropped, audio removed) and `fm-6-telemetry-today.jpg`: the team's current dashboard, credited to https://www.formulamanipal.com/. Do not describe the current version as Krishna's work.
  - `tohands-2-smart-calculator.jpg`: Tohands product image (supplied by Krishna as `print.avif`), credited to Tohands. The Shark Tank photo and the 85% highlight card were removed on purpose.
  - `penn-4-ese5180-class.jpg`: ESE 5180 class group photo (from `~/ESE5180/ese5180_class.png`). The Wharton grader role was removed from the site on purpose.
- `assets/My Team.avif` is the untracked original team photo. Keep it out of git.

## Conventions
- Page order: hero, career timeline + role panel, highlight reel, projects, skills, contact, sign-off (Feynman quote + cookie button). On load **no role is selected** (no panel, no cursor). A bar click, highlight card click or `#role-<id>` deep link opens a role.
- Role panel is two columns: story on the left; gallery (or illustration), proofs, link and rec card on the right.
- An education panel with several gallery photos (Penn) stacks: facts strip on top, photos in one row below (`panel--stack`, desktop only). Two columns left a large gap.
- Lane colours: education pink, work teal, leadership purple, with a legend above the timeline. Visitors did not realise bars were clickable and text instructions did not help, so do not rely on copy: bars look like raised keys, an animated pointer taps the GalaxEye bar and the first highlight card until a role opens, and phone rows have an arrow button.
- Timeline bars are placed by decimal year (axis 2019.5 to 2028.5), two lanes: Education / Work & leadership. Leadership roles (Formula Manipal, TA) sit in the work lane with `kind: "lead"` (purple bar). Bars in one lane must not overlap. Cereble was removed on purpose. Bars have min-width 68px, so keep short labels (e.g. "TA", not "Teaching Assistant").
- At 760px and below, the timeline becomes a vertical list. Check phone width after any timeline change.
- Deep links: `#role-<id>` (e.g. `#role-galaxeye`).
- Theme: `data-theme` on `<html>`, stored in localStorage `kj-theme`, set by an inline pre-paint script. Dark `#0B0E0F` with amber `#FFB547` and teal `#5EEAD4`. Light `#F3F5F4` with `#B45309` and `#0F766E`. Fonts: Bricolage Grotesque and Martian Mono.
- Highlight-reel cards have no big numbers: the `killer` line (what Krishna did) is the headline, with one `why` line. Cards: GalaxEye, Tohands (10,000+ devices), Astrome. Krishna confirmed the gigabit data-acquisition pipeline claim for GalaxEye.
- Highlight-reel hint uses sessionStorage `kj-hint`.
- "How it works" flow diagrams are archived: `showFlow: false` in `data.js` hides them on every role; the `flow`/`mine` data is kept.
- Each role in `data.js` has: id, dates (decimal start/end), problem/did/why text, bullets, chips, flow, art key or media, optional proofs, optional gallery (shown in the panel's right column instead of the illustration), `rec`.
- Krishna's latest resume (facts: GPA, degree, coursework, dates) is `~/Desktop/MS_Job_Hunt/Resume_Krishnapal_Jadeja.pdf`; keep site copy consistent with it. Krishna prefers plain project lists over templated Problem / What I did blocks (Formula Manipal uses `listFirst` + `bulletsLabel`).
- Recruiters have under 10 seconds: keep panel copy short and do not repeat a fact across story, bullets and chips. A role with `steps: true` (GalaxEye) shows its photos as a top-to-bottom sequence with arrows.
- Gallery items: `{ src | video, tag, caption, credit, url?, wide?, ratio?, pos? }`. `video` = a short mp4 that autoplays muted and loops like a GIF (Penn/Neurality). `ratio` sets the tile aspect, `pos` the crop focus. A role's `link: { label, url }` adds a link under the panel (Penn: Google Drive robot videos).
- `rec` = `{ quote, name, title, profile, url }`, rendered as the "What my manager said" card. Filled for Astrome (Mohith K Parihar) and Tohands (Sharanjeet Singh Mago), excerpted from Krishna's LinkedIn recommendations. GalaxEye has none.
- Public contact email is **jadejak4@gmail.com** (not the Penn address). Keep it that way everywhere.

## Writing rules for site copy
- First person, plain English, lead with the outcome and the number.
- No em dashes in any visible site text (Krishna asked). Code comments are fine.
- Only claim what is public or Krishna has confirmed. Metrics in use: PCIe data writes 8x faster, under 1% data loss, SAR compression over 30x (confirmed), firmware updates 85% smaller across 10,000+ devices, 7,000+ EV chargers online, beam steering every 4 ms within 1 degree.
- Hardware at GalaxEye is proprietary. Only use images already public (CEO posts, ideaForge page, LinkedIn) and keep the credit and source link on each.

## Open items (do not invent answers; ask Krishna)
1. Resolved: compression is 30x. Update LinkedIn to match if it still says 10x.
2. Resolved: removed the `[CONFIRM award wording]` tag; Formula Manipal impact keeps the award wording as written.
3. Resolved: Penn panel shows GPA 3.67 and coursework.
4. GalaxEye board photo caption: confirm it is the board Krishna wrote firmware for, and the chip (currently says Zynq UltraScale+ payload board; CEO post calls it AvionEye-I).
5. Resolved: hero tagline is now "Hardware or software? I couldn’t choose. So I write the code where they meet."
6. Recommendations: Astrome and Tohands excerpts added (Krishna approved by pushing). GalaxEye has none. Still to do: a headshot.
7. Resolved: Krishna is fine publishing the resume PDF with the US phone number.
8. Neurality project link is null (repo is private; photos were copied from it into `assets/img/penn-*`). Set it once the repo goes public (URL is in a comment in `data.js`).
9. Parked: Statiq QA/QC tool (mobile app plus ESP32 over Bluetooth); possible animated GigaSat-on-a-ship artifact (line-of-sight link to a satellite).
10. Highlight reel layout: Krishna will sketch a new arrangement of the card sentences. Wait for the drawing.
11. Waiting: Krishna will give more photos with the Neurality team; settle the photo credit then.
12. Resolved: the Google Drive robot-video folder is viewable by anyone.
13. GigaSat caption says Krishna "designed the antenna control unit that steers its beam". It does not claim the unit ships in the product (the role text calls it a proof of concept). Strengthen only if Krishna confirms.
14. Team photo credit is "My photo"; confirm who took it.

## How to work
- Preview: `python3 -m http.server 8000` in the repo root, then open http://localhost:8000.
- Before pushing, check dark, light and phone width (about 390px). Check that images load and the timeline labels are not truncated.
- Commit small, descriptive messages and push to `main`. No build or deploy command is needed.
- Cache busting: GitHub Pages serves files with a 10-minute browser cache. `index.html` loads `styles.css`, `data.js`, `art.js` and `script.js` with `?v=<YYYYMMDDHHMM>`; bump that value in all four places whenever any of those files change, or visitors keep seeing the old version.
- Push access: the SSH key on Krishna's laptop belongs to the Penn GitHub account (`jadejak4AtPenn`). Pushing to `jadejak4/jadejak4.github.io` works now. If it is denied again, ask Krishna to fix access rather than changing remotes.
- Tools on this machine: Pillow 9 (no AVIF/ffmpeg). Decode AVIF or inspect video with headless `google-chrome` (screenshot or `--dump-dom`). Instagram and LinkedIn pages need Claude in Chrome; Firecrawl will not serve them.
- Verify a push is live: `curl -s "https://jadejak4.github.io/data.js?t=$(date +%s)" | grep <new text>`, usually live in about 40 s.
- Do not commit secrets. Do not rewrite `data.js` structure without updating `script.js` to match.
