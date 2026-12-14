/* Renders the portfolio from data.js. No dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  var R0 = S.range.start, SPAN = S.range.end - S.range.start;
  var root = document.documentElement;
  var LANES = [
    { key: "edu", name: "Education" },
    { key: "work", name: "Work & leadership" }
  ];

  /* ---------- helpers ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else if (k === "style") el.setAttribute("style", attrs[k]);
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function pct(y) { return ((y - R0) / SPAN * 100).toFixed(3) + "%"; }
  function roleVars(r) { return laneVars(r.kind === "lead" ? "lead" : r.lane); }
  function laneVars(key) { return "--lane-c: var(--lane-" + key + "); --lane-dim: var(--lane-" + key + "-dim);"; }
  function byId(id) { return S.roles.filter(function (r) { return r.id === id; })[0]; }

  /* ---------- static fields ---------- */
  $("[data-name]").textContent = S.name;
  $("[data-tagline]").textContent = S.tagline;
  $("[data-open]").textContent = S.open;
  $$("[data-email]").forEach(function (el) { el.textContent = S.email; });
  $$("[data-email-link]").forEach(function (el) { el.href = "mailto:" + S.email; });
  $$("[data-linkedin]").forEach(function (el) { el.href = S.linkedin; el.target = "_blank"; el.rel = "noopener"; });
  $$("[data-github]").forEach(function (el) { el.href = S.github; el.target = "_blank"; el.rel = "noopener"; });
  $$("[data-resume]").forEach(function (el) { el.href = S.resume; el.target = "_blank"; el.rel = "noopener"; });
  $("[data-year]").textContent = new Date().getFullYear();

  /* ---------- hero trace: the work lane drawn as a digital signal ---------- */
  (function () {
    var lo = 50, hi = 12, d = "M0 " + lo;
    S.roles.filter(function (r) { return r.lane === "work" && r.kind !== "lead"; })
      .sort(function (a, b) { return a.start - b.start; })
      .forEach(function (r) {
        var x1 = ((r.start - R0) / SPAN * 1000).toFixed(1), x2 = ((r.end - R0) / SPAN * 1000 - 3).toFixed(1);
        d += " H" + x1 + " V" + hi + " H" + x2 + " V" + lo;
      });
    d += " H1000";
    $("[data-trace]").setAttribute("d", d);
  })();

  /* ---------- stats ---------- */
  var statsEl = $("[data-stats]");
  var seenHint = false;
  try { seenHint = sessionStorage.getItem("kj-hint") === "1"; } catch (e) {}
  function dismissHint() {
    var hint = $(".stat__hint"); if (hint) hint.remove();
    try { sessionStorage.setItem("kj-hint", "1"); } catch (e) {}
  }
  /* Animated pointer that shows something is clickable; removed once any role opens. */
  function tapPointer(style) {
    var tap = h("span", { class: "tap", "aria-hidden": "true", style: style || "" });
    tap.innerHTML = '<i></i><svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2v17l4.6-4.2 3 7 3.6-1.6-3-6.8H17z"/></svg>';
    return tap;
  }
  S.stats.forEach(function (s, i) {
    var role = byId(s.role);
    statsEl.appendChild(h("button", { class: "stat", type: "button", "aria-label": s.killer.replace(/\*/g, "") + ". " + s.why + " Read the story.", onclick: function () { dismissHint(); select(s.role, true, true); } }, [
      i === 0 && !seenHint ? h("span", { class: "stat__hint", "aria-hidden": "true" }, [h("i", { class: "stat__ping" }), h("span", { class: "hint--long", text: "Click a card to read the story" }), h("span", { class: "hint--short", text: "Tap a card for the story" })]) : null,
      h("span", { class: "stat__src", text: role ? role.short : "" }),
      /* Text between *stars* is the key figure, shown in the accent colour. */
      h("span", { class: "stat__killer" }, s.killer.split("*").map(function (t, n) { return n % 2 ? h("b", { class: "stat__num", text: t }) : t; })),
      h("span", { class: "stat__why", text: s.why }),
      h("span", { class: "stat__more" }, ["Read the story ", h("b", { text: "→" })]),
      i === 0 ? tapPointer() : null /* one is enough; three would be noise */
    ]));
  });
  /* Pop the hint in when the reel scrolls into view. */
  if ("IntersectionObserver" in window && $(".stat__hint")) {
    var hintObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var hh = $(".stat__hint"); if (hh) hh.classList.add("is-on"); hintObs.disconnect(); } });
    }, { threshold: 0.6 });
    hintObs.observe(statsEl);
  } else if ($(".stat__hint")) { $(".stat__hint").classList.add("is-on"); }

  /* ---------- analyzer timeline ---------- */
  var labels = $("[data-lane-labels]"), lanesEl = $("[data-lanes]"), ticks = $("[data-ticks]");
  for (var y = Math.ceil(R0); y <= Math.floor(S.range.end); y++) {
    ticks.appendChild(h("span", { class: "tick", style: "left:" + pct(y), text: String(y) }));
  }
  LANES.forEach(function (L) {
    labels.appendChild(h("div", { class: "lane-label", style: laneVars(L.key) }, [h("i", { style: "background: var(--lane-" + L.key + ")" }), L.name]));
    var lane = h("div", { class: "lane", style: laneVars(L.key) });
    S.roles.filter(function (r) { return r.lane === L.key; }).forEach(function (r) {
      lane.appendChild(h("button", {
        class: "bar" + (r.kind === "lead" ? " bar--lead" : ""), type: "button", "data-role": r.id, "aria-pressed": "false",
        "aria-label": r.org + ", " + r.dates,
        style: roleVars(r) + "left:" + pct(r.start) + "; width:" + ((r.end - r.start) / SPAN * 100).toFixed(3) + "%;",
        onclick: function () { select(r.id, false); }
      }, [r.short]));
    });
    lanesEl.appendChild(lane);
    if (L.key === "work") {
      /* A mouse pointer tapping the GalaxEye bar, until any role opens. Shows "clickable" without a sentence to read. */
      lane.appendChild(tapPointer("left:" + pct(byId("galaxeye").end)));
    }
  });

  /* ---------- phone list (newest first) ---------- */
  var list = $("[data-tl-list]");
  S.roles.slice().sort(function (a, b) { return b.start - a.start; }).forEach(function (r) {
    var laneName = r.kind === "lead" ? "Leadership" : r.lane === "edu" ? "Education" : "Work";
    list.appendChild(h("li", { class: "tl-item", style: roleVars(r) }, [
      h("button", { type: "button", "data-role": r.id, "aria-pressed": "false", onclick: function () { select(r.id, true); } }, [
        h("span", { class: "tl-item__org", text: r.org }),
        h("span", { class: "tl-item__lane", text: laneName }),
        h("span", { class: "tl-item__dates", text: r.role + " · " + r.dates })
      ])
    ]));
  });

  /* ---------- role panel ---------- */
  function media(photo) {
    if (photo && photo.src) return h("img", { src: photo.src, alt: photo.caption || "", loading: "lazy" });
    if (photo && photo.art && window.ART && window.ART[photo.art]) {
      var box = h("div", { class: "art-box" });
      box.innerHTML = window.ART[photo.art]; // static, trusted markup from art.js
      return box;
    }
    return h("div", { class: "placeholder", text: "[PHOTO] " + ((photo && photo.caption) || "") });
  }
  function figure(photo) {
    var cap = [photo && photo.caption, photo && photo.credit].filter(Boolean).join(" · ");
    return h("figure", { class: "figure" }, [media(photo), cap ? h("figcaption", { text: cap }) : null]);
  }

  /* One captioned photo or looping clip (role galleries and project cards). */
  function shot(g, i) {
    /* Optional per-item framing: ratio (CSS aspect-ratio for the tile) and pos (object-position). */
    var frame = (g.ratio ? "aspect-ratio:" + g.ratio + ";" : "");
    var fit = g.pos ? "object-position:" + g.pos + ";" : "";
    var tile;
    if (g.video) {
      /* A short looping clip that plays on its own (muted, inline), like a GIF. */
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var v = h("video", { src: g.video, muted: "", loop: "", playsinline: "", preload: "auto", "aria-label": g.caption, style: fit });
      v.muted = true;
      if (still) v.controls = true; else { v.autoplay = true; v.play && v.play().catch(function () {}); }
      /* Click or tap to watch full screen. */
      v.addEventListener("click", function () {
        var go = v.requestFullscreen || v.webkitEnterFullscreen;
        if (go) go.call(v);
      });
      tile = h("div", { class: "shot__img shot__img--video" + (g.fit === "contain" ? " shot__img--contain" : ""), style: frame }, [v]);
    } else {
      tile = h("button", { class: "shot__img" + (g.fit === "contain" ? " shot__img--contain" : ""), type: "button", style: frame, "aria-label": "Enlarge: " + g.caption, onclick: function () { openLightbox(g); } }, [
        h("img", { src: g.src, alt: g.caption, loading: "lazy", style: fit })
      ]);
    }
    return h("figure", { class: "shot" + (g.wide ? " shot--wide" : "") + (g.tall ? " shot--tall" : "") }, [
      tile,
      h("figcaption", null, [
        h("span", { class: "shot__tag", text: (i + 1 < 10 ? "0" : "") + (i + 1) + " · " + g.tag }),
        h("span", { class: "shot__cap", text: g.caption }),
        g.url ? h("a", { class: "shot__src", href: g.url, target: "_blank", rel: "noopener", text: "Source: " + g.credit + " ↗" }) : h("span", { class: "shot__src", text: g.credit })
      ])
    ]);
  }

  function renderPanel(r) {
    var edu = r.lane === "edu";
    var panel = $("[data-panel]");
    panel.innerHTML = "";
    /* Education with several photos: facts strip on top, photos in one row below (two columns left a gap). */
    panel.classList.toggle("panel--stack", edu && !!r.gallery && r.gallery.length > 1);
    panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";

    var main = h("div", { class: "panel__main" }, [
      h("span", { class: "eyebrow", text: "Selected role · " + r.dates + " · " + r.place }),
      h("div", null, [h("h3", { class: "panel__org", text: r.org }), h("div", { class: "panel__role", text: r.role })]),
      /* A role with facts (GPA, rank, coursework) shows those in place of the story. */
      r.facts && !r.facts.length ? null : r.facts ? h("div", { class: "story" }, r.facts.map(function (f) {
        return h("div", { class: "story__block" }, [h("span", { class: "story__k", text: f.k }), /* A list value renders as bullets. */
          Array.isArray(f.v) ? h("ul", { class: "story__v story__list" }, f.v.map(function (x) { return h("li", { text: x }); })) : h("span", { class: "story__v", text: f.v })]);
      })) : h("div", { class: "story" }, [
        edu ? null : h("div", { class: "story__block" }, [h("span", { class: "story__k", text: "The problem" }), h("span", { class: "story__v", text: r.problem })]),
        h("div", { class: "story__block" }, [h("span", { class: "story__k", text: "What I did" }), h("span", { class: "story__v", text: r.did })]),
        h("div", { class: "story__block story__block--impact" }, [h("span", { class: "story__k", text: "Why it mattered" }), h("span", { class: "story__v", text: r.impact })])
      ]),
      /* No bullets: the chips stand alone as the tech stack. */
      edu ? null : h("span", { class: "label", text: r.bulletsLabel || (r.bullets.length ? "Technical detail" : "Tech stack") }),
      edu || !r.bullets.length ? null : h("ul", { class: "bullets" }, r.bullets.map(function (b, i) { return h("li", null, [h("span", { text: "0" + (i + 1) }), b]); })),
      r.chipsLabel ? h("span", { class: "label", text: r.chipsLabel }) : null,
      edu || !r.stack.length ? null : h("div", { class: "chips" }, r.stack.map(function (t) { return h("span", { class: "chip", text: t }); }))
    ]);

    if (r.listFirst) main.insertBefore(main.querySelector(".story"), main.querySelector(".chips"));

    var sideKids = [], recEl = null;
    /* "How it works" flow diagrams: archived for now. Set showFlow: true in data.js to bring them back. */
    if (S.showFlow && r.flow && r.flow.length) {
      var flow = h("div", { class: "flow", role: "img", "aria-label": "How it works: " + r.flow.join(", then ") });
      r.flow.forEach(function (t, i) {
        flow.appendChild(h("span", { class: "flow__box" + ((r.mine || []).indexOf(i) >= 0 ? " flow__box--mine" : ""), text: t }));
        if (i < r.flow.length - 1) {
          var a = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          a.setAttribute("width", "18"); a.setAttribute("height", "12"); a.setAttribute("viewBox", "0 0 18 12"); a.setAttribute("class", "flow__arrow"); a.setAttribute("aria-hidden", "true");
          a.innerHTML = '<path d="M0 6h15M11 1.5 15.5 6 11 10.5" fill="none" stroke="currentColor" stroke-width="1.6"/>';
          flow.appendChild(a);
        }
      });
      sideKids.push(h("span", { class: "label", text: "How it works · the parts I built are highlighted" }), flow);
    }
    if (r.gallery && r.gallery.length) {
      sideKids.push(h("span", { class: "label", text: r.galleryLabel || "In public photos · click to enlarge" }));
      sideKids.push(h("div", { class: "gallery" + (r.steps ? " gallery--steps" : "") }, r.gallery.map(shot)));
    } else {
      sideKids.push(figure(r.photo));
    }
    if (r.proof && r.proof.length) {
      var proofKids = [h("span", { class: "label", text: "Seen in public" })];
      r.proof.forEach(function (pf) {
        if (pf.embed) {
          proofKids.push(h("blockquote", { class: "twitter-tweet proof-embed", "data-dnt": "true", "data-theme": root.getAttribute("data-theme"), "data-conversation": "none" }, [
            h("a", { href: pf.url, target: "_blank", rel: "noopener" }, [pf.tag + ": " + pf.title + " · " + pf.source + " · " + pf.date + " ↗"])
          ]));
          return;
        }
        proofKids.push(h("a", { class: "proof", href: pf.url, target: "_blank", rel: "noopener" }, [
          h("span", { class: "proof__tag proof__tag--" + pf.tag.toLowerCase(), text: pf.tag }),
          h("span", { class: "proof__body" }, [
            h("span", { class: "proof__title", text: pf.title }),
            h("span", { class: "proof__src", text: pf.source + (pf.date ? " · " + pf.date : "") })
          ]),
          h("span", { class: "proof__arrow", "aria-hidden": "true", text: "↗" })
        ]));
      });
      sideKids.push(h("div", { class: "proofs" }, proofKids));
    }
    if (r.link && r.link.url) sideKids.push(h("a", { class: "role__link", href: r.link.url, target: "_blank", rel: "noopener", text: r.link.label + " →" }));
    if (r.rec && r.rec.quote) {
      var rec = h("figure", { class: "rec" }, [
        h("span", { class: "rec__label" }, [h("i", { class: "rec__dot", "aria-hidden": "true" }), "What my manager said"]),
        h("span", { class: "rec__mark", "aria-hidden": "true", text: "“" }),
        h("blockquote", { class: "rec__quote", text: r.rec.quote }),
        h("figcaption", { class: "rec__who" }, [
          r.rec.profile ? h("a", { class: "rec__name", href: r.rec.profile, target: "_blank", rel: "noopener", text: r.rec.name }) : h("span", { class: "rec__name", text: r.rec.name }),
          h("span", { class: "rec__title", text: r.rec.title })
        ])
      ]);
      if (r.rec.url) rec.appendChild(h("a", { class: "rec__link", href: r.rec.url, target: "_blank", rel: "noopener", text: "Read the full recommendation on LinkedIn ↗" }));
      var tr = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      tr.setAttribute("class", "rec__trace"); tr.setAttribute("viewBox", "0 0 300 14"); tr.setAttribute("preserveAspectRatio", "none"); tr.setAttribute("aria-hidden", "true");
      tr.innerHTML = '<path d="M0 12H40V2H70V12H120V2H135V12H180V2H230V12H300"/>';
      rec.appendChild(tr);
      recEl = rec; /* sits below both columns, full width */
    }
    var side = h("div", { class: "panel__side" }, sideKids);
    panel.appendChild(main); panel.appendChild(side);
    if (recEl) panel.appendChild(recEl);
    if (r.proof && r.proof.some(function (p) { return p.embed; })) loadTweets(panel);
  }

  /* Lightbox */
  var lb = $("[data-lightbox]");
  function openLightbox(g) {
    $("[data-lb-img]").src = g.src; $("[data-lb-img]").alt = g.caption;
    $("[data-lb-cap]").textContent = g.tag + ": " + g.caption;
    var a = $("[data-lb-src]");
    if (g.url) { a.href = g.url; a.textContent = "Source: " + g.credit + " ↗"; a.hidden = false; } else { a.removeAttribute("href"); a.hidden = true; }
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  }
  $("[data-lb-close]").addEventListener("click", function () { lb.close ? lb.close() : lb.removeAttribute("open"); });
  lb.addEventListener("click", function (e) { if (e.target === lb && lb.close) lb.close(); });

  /* X/Twitter embeds: load the official widget only when a panel needs it. */
  var twLoading = false;
  function loadTweets(el) {
    if (window.twttr && window.twttr.widgets) { window.twttr.widgets.load(el); return; }
    if (twLoading) return; twLoading = true;
    var sc = document.createElement("script");
    sc.src = "https://platform.twitter.com/widgets.js"; sc.async = true; sc.charset = "utf-8";
    document.body.appendChild(sc);
  }

  /* ---------- selection ---------- */
  function select(id, scroll, flash) {
    var r = byId(id); if (!r) return;
    $$(".tap").forEach(function (t) { t.remove(); });
    $$("[data-role]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-role") === id ? "true" : "false"); });
    var cur = $("[data-cursor]");
    cur.hidden = false; $("[data-panel]").hidden = false;
    cur.style.left = pct(r.start);
    $("[data-cursor-label]").textContent = String(Math.floor(r.start));
    renderPanel(r);
    if (flash) { var pn = $("[data-panel]"); pn.classList.remove("panel--flash"); void pn.offsetWidth; pn.classList.add("panel--flash"); }
    try { history.replaceState(null, "", "#role-" + id); } catch (e) {}
    if (scroll) {
      var target = window.matchMedia("(max-width: 760px)").matches ? $("[data-panel]") : $("#experience");
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  var fromHash = (location.hash.match(/^#role-([\w-]+)/) || [])[1];
  /* Nothing is selected on load; a #role-<id> deep link opens that role. */
  if (fromHash && byId(fromHash)) select(fromHash, false);
  if (fromHash && byId(fromHash)) setTimeout(function () { $("#experience").scrollIntoView(); }, 50);

  /* ---------- projects ---------- */
  var proj = $("[data-projects]");
  S.projects.forEach(function (p) {
    proj.appendChild(h("article", { class: "project" + (p.shots ? " project--wide" : "") }, [
      p.shots ? h("div", { class: "project__shots" }, p.shots.map(shot)) : h("div", { class: "project__media" }, [media(p.photo)]),
      h("div", { class: "project__body" }, [
        h("span", { class: "project__tag", text: p.tag }),
        h("h3", { class: "project__name", text: p.name }),
        h("p", { class: "project__desc", text: p.desc }),
        h("span", { class: "project__tech", text: p.tech }),
        p.link ? h("a", { class: "project__link", href: p.link, target: "_blank", rel: "noopener", text: "View code →" }) : null
      ])
    ]));
  });

  /* ---------- skills ---------- */
  var sk = $("[data-skills]");
  S.skills.forEach(function (s) {
    sk.appendChild(h("div", { class: "skill" }, [h("span", { class: "skill__k", text: s.group }), h("span", { class: "skill__v", text: s.items })]));
  });

  /* ---------- copy email ---------- */
  $("[data-copy]").addEventListener("click", function () {
    var btn = this;
    function done() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1600); }
    if (navigator.clipboard) navigator.clipboard.writeText(S.email).then(done, function () {});
  });

  /* ---------- "don't tell anyone": what I'm working on ---------- */
  (function () {
    var btn = $("[data-secret]"), box = $("[data-now]");
    S.now.forEach(function (n) { box.appendChild(h("p", { class: "secret__item" }, [h("b", { text: n.k }), n.v])); });
    box.appendChild(h("p", { class: "secret__foot mono", text: "Don’t tell anyone. 🤫" }));
    btn.addEventListener("click", function () {
      var show = box.hidden;
      box.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
      btn.textContent = show ? "Hide the secret" : "Psst… want to know? 🤫";
      if (!show) return;
      var f = h("span", { class: "cookie__fly", "aria-hidden": "true", text: "🤫", style: "--x:" + Math.round(Math.random() * 120 - 60) + "px" });
      btn.appendChild(f);
      f.addEventListener("animationend", function () { f.remove(); });
    });
  })();

  /* ---------- cookie gimmick ---------- */
  var cookies = 0;
  $("[data-cookie]").addEventListener("click", function () {
    var btn = this, msg = $("[data-cookie-msg]");
    var lines = ["Here you go! 🍪", "Another one? Fine. 🍪🍪", "Last one. I’m a grad student. 🍪🍪🍪"];
    if (cookies < lines.length) {
      msg.textContent = lines[cookies];
      var c = h("span", { class: "cookie__fly", "aria-hidden": "true", text: "🍪", style: "--x:" + Math.round(Math.random() * 120 - 60) + "px" });
      btn.appendChild(c);
      setTimeout(function () { c.remove(); }, 900);
    } else {
      msg.textContent = "";
      msg.appendChild(document.createTextNode("Out of cookies. "));
      msg.appendChild(h("a", { href: "mailto:" + S.email, text: "Email me instead?" }));
    }
    cookies++;
  });

  /* ---------- theme toggle ---------- */
  var tbtn = $("[data-theme-toggle]");
  function syncToggle() {
    var dark = root.getAttribute("data-theme") === "dark";
    tbtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", dark ? "#0B0E0F" : "#F3F5F4");
  }
  tbtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("kj-theme", next); } catch (e) {}
    syncToggle();
  });
  syncToggle();
})();
