// ============================================================
// sw.js — makes linkeen work with no wifi.
//
// On install it saves every page, script, style and image (SHELL) and the
// Google Fonts (FONTS). Then it downloads every slide deck (SLIDES) itself,
// so leaving the page or hopping between pages doesn't cut the download.
// offline.js nudges it on every visit; a half-finished run resumes. After that:
//   pages      network first (3 s), saved copy when offline or slow
//   slides     saved copy first, they never change once posted
//   assets     saved copy at once, refreshed from the network behind it
//   fonts/CDN  saved copy first
//   /api/      always network (mess reports queue themselves when offline)
//
// The lists below are generated: run `python tools/build_offline.py`
// after changing any file, so VERSION changes and phones pick it up.
// ============================================================

// <offline-manifest> written by tools/build_offline.py, do not edit by hand
<<<<<<< Updated upstream
const VERSION = "ce0a0cb3de65";
=======
const VERSION = "927f25ab6874";
>>>>>>> Stashed changes
const SHELL = [
"/404",
"/admin-upload.js",
"/announce.js",
"/archive",
"/archive.js",
"/assets/boards/M3_G.jpg",
"/assets/boards/M3_G2.jpg",
"/assets/boards/M3_G_gem.jpg",
"/assets/boards/M3_L1.jpg",
"/assets/boards/M3_L1_gem.jpg",
"/assets/boards/M4_G.jpg",
"/assets/boards/M4_G_gem.jpg",
"/assets/boards/M4_L1.jpg",
"/assets/boards/M4_L1_gem.jpg",
"/assets/boo/crawler.jpg",
"/assets/boo/face.jpg",
"/assets/boo/hag.jpg",
"/assets/boo/job-application.png",
"/assets/box.webp",
"/assets/circle.webp",
"/assets/hacker.webp",
"/assets/text.webp",
"/assets/timetable-sem5-2026-08-23.pdf",
"/assets/zu-abu-dhabi-campus-map.pdf",
"/attendance-demo",
"/boards-data.js",
"/both",
"/building.js",
"/bus-core.js",
"/bus-locate.js",
"/bus-next.css",
"/bus-next.js",
"/bus",
"/bus.js",
"/campus-data.js",
"/campus-tools-data.js",
"/campus",
"/campus.js",
"/campustools",
"/campustools.js",
"/cgpa",
"/cgpa.js",
"/common",
"/common.js",
"/convocation.js",
"/diwali.js",
"/energypong",
"/exam-day.css",
"/exam-day.js",
"/exam-mode.css",
"/exam-mode.js",
"/exams-over.js",
"/exams",
"/exams.js",
"/extras/topics-ahul",
"/files",
"/files.js",
"/flag-day.js",
"/flappybird",
"/flappycell.css",
"/free",
"/games.css",
"/games.js",
"/gamesscript.js",
"/gridgambit",
"/icons/apple-touch-icon.png",
"/icons/badge-96.png",
"/icons/icon-192.png",
"/icons/icon-512.png",
"/icons/maskable-512.png",
"/image.png",
"/",
"/install-wall.js",
"/jumpscare.js",
"/m2-data.js",
"/m2",
"/m3-data.js",
"/m3",
"/m4-data.js",
"/m4",
"/manifest.webmanifest",
"/mascot.css",
"/mascot.js",
"/mess-data-gen.js",
"/mess-data.js",
"/mess-next",
"/mess-next.js",
"/mess",
"/mess.js",
"/national-day.js",
"/nd-game.js",
"/night-mode.png",
"/offline.js",
"/overrides.js",
"/planedit",
"/planedit.js",
"/push.js",
"/rooms-data.js",
"/rooms",
"/rooms.js",
"/scripts.js",
"/shared.js",
"/slide-search.js",
"/snake.css",
"/snake",
"/snake.js",
"/styles-cs.css",
"/styles.css",
"/subject-dock.js",
"/sustainability.png",
"/theme-init.js",
"/timetable.js",
"/timetable.pdf",
"/timetables",
"/timetables.js",
"/ui.js",
"/vendor/three.r128.min.js",
"/vercel.json",
"/week",
"/week.js",
"/notes/index.json"
];
const FONTS = [
"https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Inter:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
"https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
"https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500;600&display=swap",
"https://fonts.googleapis.com/css2?family=Creepster&family=Special+Elite&display=swap",
"https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@1,400;1,500;1,600&family=Familjen+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap",
"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,500;1,400;1,500&display=swap",
"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Caveat:wght@500;600;700&display=swap",
"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
];
const SLIDES = [
"/notes/AENL226/L4-DC-DC-part1.pdf",
"/notes/AENL226/L5-DC-AC-part1.pdf",
"/notes/AENL226/L6-DC-AC-part2.pdf",
"/notes/AENL226/L7-DC-AC-part3.pdf",
"/notes/AENL226/Minor1-soln-power-elec.pdf",
"/notes/AENL226/Minor1.pdf",
"/notes/AENL226/PE-L1-introduction.pdf",
"/notes/AENL226/PE-L10-thyristor-rectifier.pdf",
"/notes/AENL226/PE-L2-power-switches.pdf",
"/notes/AENL226/PE-L3-switch-losses.pdf",
"/notes/AENL226/PE-L4-dc-dc-part1.pdf",
"/notes/AENL226/PE-L8-rectifier-single-phase.pdf",
"/notes/AENL226/PE-L9-rectifier-3phase.pdf",
"/notes/AENL226/PE-problem-set-1.pdf",
"/notes/AENL226/PE-problem-sheet-2.pdf",
"/notes/AENL226/PE-problem-sheet-3.pdf",
"/notes/AENL226/PE-problem-sheet-4.pdf",
"/notes/AENL226/PS-L1-course-overview.pdf",
"/notes/AENL226/PS-L2-3-system-modelling.pdf",
"/notes/AENL226/PS-L4-per-unit.pdf",
"/notes/AENL226/PS-L5-component-models-bus-types.pdf",
"/notes/AENL226/PS-L6-7-power-flow-ybus.pdf",
"/notes/AENL226/PS-notes-with-L6.pdf",
"/notes/AENL226/PS-power-flow-notes.pdf",
"/notes/AENL226/PS-ybus-formation.pdf",
"/notes/AENL226/Quiz2-answers.pdf",
"/notes/AENL226/T1-per-unit.pdf",
"/notes/AENL226/T2-ybus-branch-data.pdf",
"/notes/AENL226/T2-ybus.pdf",
"/notes/AENL226/T3-newton-raphson-data.pdf",
"/notes/AENL226/T3-power-flow.pdf",
"/notes/AENL226/T4-complex-power.pdf",
"/notes/AENL226/T5-switch-losses-thermal.pdf",
"/notes/AENL226/T6-buck-boost.pdf",
"/notes/AENL226/Tut-sol-Switching-and-conduction-losses.pdf",
"/notes/AENL226/Tut-solution-complex-power-and-phasor-analysis.pdf",
"/notes/AENL226/Tutorial-1-Sheet-solun.pdf",
"/notes/AENL226/Tutorial-10-diode-rectifiers-THD-PF.pdf",
"/notes/AENL226/Tutorial-11-AC-DC-converter.pdf",
"/notes/AENL226/Tutorial-7-solutions.pdf",
"/notes/AENL226/Tutorial-9-VSC.pdf",
"/notes/AENL226/Tutorial-Sheet8.pdf",
"/notes/AENL226/Tutorial-and-Solution-2.pdf",
"/notes/AENL226/Tutorial-sheet-7.pdf",
"/notes/AENL228/AENL-228-Measurement-and-Instrumentation-for-Energy-Systems-Course-Plan.pdf",
"/notes/AENL228/Experiment-Test-Copy.pdf",
"/notes/AENL228/Module-03-Lecture-02.pdf",
"/notes/AENL228/Module-04-Lecture-01.pdf",
"/notes/AENL228/Module-04-Lecture-02.pdf",
"/notes/AENL228/Module-05-Lecture-01.pdf",
"/notes/AENL228/Module-05-Lecture-02.pdf",
"/notes/AENL228/Module-05-Lecture-03.pdf",
"/notes/AENL228/Module-05-Lecture-06.pdf",
"/notes/AENL228/Module-05-Lecture-07.pdf",
"/notes/AENL228/assignment-1.pdf",
"/notes/AENL228/module-1-slides.pdf",
"/notes/AENL228/module-2-slides-part-1.pdf",
"/notes/AENL228/module-2-slides-part-2.pdf",
"/notes/AENP200/AETP-715-Clean-Energy-Technology-Lab.pdf",
"/notes/AENP200/Buildings-and-digital-twin-experiment-manual.pdf",
"/notes/AENP200/Electric-Heat-Pump-and-VCRS-Student-Handbook.pdf",
"/notes/AENP200/Flat-Plate-Collector-Exp-Manual.pdf",
"/notes/AENP200/Manual-for-Bomb-Calorimeter-Exp.pdf",
"/notes/AENP225/Course-plan.pdf",
"/notes/AENP225/Cycle-2-Manual.pdf",
"/notes/AENP225/LAB-Manual-AENP226-26-27-Sem1.pdf",
"/notes/AENP225/Lab-General-Conduct.pdf",
"/notes/AENP225/Soldering-Basics.pdf",
"/notes/AGRL130/Business-Model-Canvas-Template-and-mapping.pdf",
"/notes/AGRL130/introductory-lecture.pdf",
"/notes/AGRL130/lecture-5.pdf",
"/notes/AGRL130/lecture-7-Value-Proposition.pdf",
"/notes/AGRL130/lecture-9-BMC.pdf",
"/notes/AGRL130/presentation-2.pdf",
"/notes/AHUL256/critical-thinking-slides.pdf",
"/notes/AHUL261/01-introduction.pdf",
"/notes/AHUL261/02-history-of-psychology.pdf",
"/notes/AHUL261/03-thinking-like-a-psych-scientist.pdf",
"/notes/AHUL261/04-research-designs.pdf",
"/notes/AHUL261/05-self-and-identity.pdf",
"/notes/AHUL261/06-sensation-and-perception.pdf",
"/notes/AHUL261/07-conditioning-and-learning.pdf",
"/notes/AHUL261/08-memory-and-forgetting.pdf",
"/notes/AHUL261/AHUL261-Introduction-to-Psychology-Revised-Course-Outline.pdf",
"/notes/AHUL261/Intelligence.pdf",
"/notes/AHUL261/Personality.pdf",
"/notes/ASBL100/Day-1-Biology-lab-pH-meter-basics.pdf",
"/notes/ASBL100/Day-2-Biology-lab-Saurabh-Friday-11Sept2026.pdf",
"/notes/ASBL100/Day-3-Biology-lab-IIT-AbuDhabi-Experiment-2-Amylase.pdf",
"/notes/ASBL100/Dot-ELISA.pdf",
"/notes/ASBL100/Gel-Electrophoresis.pdf",
"/notes/ASBL100/L01-introduction.pdf",
"/notes/ASBL100/L02-evolution-origin-of-life.pdf",
"/notes/ASBL100/L03-evolution.pdf",
"/notes/ASBL100/L05-dna.pdf",
"/notes/ASBL100/L06-genetics-heredity-1.pdf",
"/notes/ASBL100/L07-genetics-heredity-2.pdf",
"/notes/ASBL100/L08-genetics-heredity-3.pdf",
"/notes/ASBL100/L09-carbohydrates.pdf",
"/notes/ASBL100/L10-proteins-1.pdf",
"/notes/ASBL100/L11-proteins-2.pdf",
"/notes/ASBL100/L12-proteins-3.pdf",
"/notes/ASBL100/L13-membrane-1.pdf",
"/notes/ASBL100/L14-membrane-2.pdf",
"/notes/ASBL100/L15-membrane-transport.pdf",
"/notes/ASBL100/L16-replication.pdf",
"/notes/ASBL100/L17-transcription-translation.pdf",
"/notes/ASBL100/L18-cells.pdf",
"/notes/ASBL100/L19-akp.pdf",
"/notes/ASBL100/L20-cell-cycle.pdf",
"/notes/ASBL100/L21-cell-division.pdf",
"/notes/ASBL100/L22-stem-cells.pdf",
"/notes/ASBL100/Lecture-23-cancer.pdf",
"/notes/ASBL100/Lecture-25-cancer-II.pdf",
"/notes/ASBL100/Lecture-27-cancer-III.pdf",
"/notes/ASBL100/Lecture-28-Infection-and-disease.pdf",
"/notes/ASBL100/Lecture-29-Infection-and-disease-II.pdf",
"/notes/ASBL100/Lecture30-bacteria.pdf",
"/notes/ASBL100/Lecture31-Bacterial-Pathogenesis.pdf",
"/notes/ASBL100/Lecture32-Bacterial-Pathogenesis-II.pdf",
"/notes/ASBL100/Lecture33-Virus.pdf",
"/notes/ASBL100/Lecture34-Virus-in-action.pdf",
"/notes/ASBL100/Lecture35-Immune-system.pdf",
"/notes/ASBL100/Lecture36-Immune-system-II.pdf",
"/notes/ASBL100/Lecture37-Adaptive-immunity-I.pdf",
"/notes/ASBL100/Lecture38-Adaptive-immunity-II.pdf",
"/notes/ASBL100/Microscopy-Plant-Cell.pdf",
"/notes/ASBL100/PCR.pdf",
"/notes/ASBL100/Quiz2.pdf",
"/notes/ASBL100/sample-paper.pdf"
];
// </offline-manifest>

const SHELL_CACHE = `linkeen-shell-${VERSION}`;
const SLIDE_CACHE = "linkeen-slides";
const FONT_CACHE = "linkeen-fonts";
const NAV_TIMEOUT = 3000;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    // cache: "reload" skips the HTTP cache so a new version gets fresh files.
    await Promise.all(SHELL.map((u) => shell.add(new Request(u, { cache: "reload" })).catch(() => {})));
    await cacheFonts();
    await self.skipWaiting();
  })());
});

// Font stylesheets name their font files inside; save both.
async function cacheFonts() {
  const cache = await caches.open(FONT_CACHE);
  await Promise.all(FONTS.map(async (u) => {
    try {
      const res = await fetch(u);
      if (!res.ok) return;
      await cache.put(u, res.clone());
      const css = await res.text();
      const files = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map((m) => m[1]);
      await Promise.all(files.map((f) => cache.match(f).then((hit) => hit || cache.add(f)).catch(() => {})));
    } catch (e) { /* offline during install: fonts fall back to system ones */ }
  }));
}

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("linkeen-shell-") && key !== SHELL_CACHE) await caches.delete(key);
    }
    // Drop slides that were removed from the site.
    const slides = await caches.open(SLIDE_CACHE);
    const keep = new Set(SLIDES);
    for (const req of await slides.keys()) {
      if (SLIDES.length && !keep.has(new URL(req.url).pathname)) await slides.delete(req);
    }
    await self.clients.claim();
  })());
});

// offline.js asks which slides exist, and says "save" on every visit.
// waitUntil keeps the worker alive while it downloads.
self.addEventListener("message", (event) => {
  if (event.data === "slides?") event.source.postMessage({ type: "slides", slides: SLIDES, version: VERSION });
  if (event.data === "save") event.waitUntil(saveSlides());
});

let saving = null;
function saveSlides() {
  if (saving) return saving;
  saving = (async () => {
    const cache = await caches.open(SLIDE_CACHE);
    const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname));
    const todo = SLIDES.filter((s) => !have.has(s));
    let saved = SLIDES.length - todo.length;
    const tell = async (busy) => {
      for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ type: "progress", total: SLIDES.length, saved, saving: busy });
    };
    await tell(todo.length > 0);
    const worker = async () => {
      while (todo.length) {
        const s = todo.shift();
        try { await cache.add(s); saved++; } catch (e) { /* lost connection: next visit resumes */ }
        await tell(true);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    await tell(false);
  })().finally(() => { saving = null; });
  return saving;
}

function cleanPath(url) {
  let p = url.pathname;
  if (p.endsWith(".html")) p = p.slice(0, -5);
  if (p === "/index") p = "/";
  return p;
}

async function fromShell(path) {
  return (await caches.match(path, { ignoreSearch: true })) || null;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/api/")) return;
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin.")) return;
    if (url.pathname.startsWith("/notes/") && url.pathname.endsWith(".pdf")) return event.respondWith(slide(url));
    if (req.mode === "navigate") return event.respondWith(page(req, url));
    return event.respondWith(asset(req, url));
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(url.hostname)) {
    return event.respondWith(cacheFirst(req, FONT_CACHE));
  }
});

async function slide(url) {
  const cache = await caches.open(SLIDE_CACHE);
  const key = url.origin + url.pathname;
  const hit = await cache.match(key);
  if (hit) return hit;
  // Fetch the whole file (no Range header) so it can be stored.
  try {
    const res = await fetch(key);
    if (res.ok && res.status === 200) cache.put(key, res.clone());
    return res;
  } catch (e) {
    // Offline and this deck never finished saving: say so, not ERR_FAILED.
    return new Response(
      `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not saved yet</title>` +
      `<body style="font:16px/1.5 system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 20px;color:#222;background:#f6f1e7">` +
      `<h2 style="margin:0 0 8px">This deck isn't saved yet</h2>` +
      `<p>You're offline and <b>${url.pathname.split("/").pop()}</b> hadn't finished downloading. ` +
      `Open linkeen once on wifi and leave it a minute; every deck saves itself.</p><p><a href="/exams">Back to exams</a></p>`,
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
}

async function page(req, url) {
  const path = cleanPath(url);
  const net = fetch(req).then(async (res) => {
    if (res.ok && !res.redirected) (await caches.open(SHELL_CACHE)).put(path, res.clone());
    return res;
  });
  const timeout = new Promise((r) => setTimeout(() => r(null), NAV_TIMEOUT));
  try {
    const first = await Promise.race([net, timeout]);
    if (first) return first;
    const saved = await fromShell(path);
    return saved || (await net);
  } catch (e) {
    return (await fromShell(path)) || (await fromShell("/")) ||
      new Response("<h1>Offline</h1><p>This page hasn't been saved yet. Open linkeen once with wifi.</p>", { headers: { "Content-Type": "text/html" } });
  }
}

// Exact URL first, so a ?v= bump always gets the new file. Only offline does
// "styles.css?v=20" fall back to whatever styles.css was saved.
async function asset(req, url) {
  const cache = await caches.open(SHELL_CACHE);
  const exact = await cache.match(req);
  if (exact) return exact;
  try {
    const res = await fetch(req);
    if (res.ok && res.status === 200) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(url.pathname, { ignoreSearch: true })) || new Response("", { status: 504 });
  }
}

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") cache.put(req, res.clone());
    return res;
  } catch (e) {
    return new Response("", { status: 504 });
  }
}

// ---------- push notifications (push.js subscribes, tools/notify.mjs sends) ----------
self.addEventListener("push", (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { body: event.data && event.data.text() }; }
  // Per topic: a marker in the title, a vibration pattern, and whether it stays on screen.
  const T = {
    deadline: { mark: "⏰ ", buzz: [300, 120, 300, 120, 600], stay: true },
    class:    { mark: "📍 ", buzz: [200, 100, 200], stay: true },
    manual:   { mark: "📢 ", buzz: [300, 120, 300, 120, 600], stay: true },
    news:     { mark: "📢 ", buzz: [200, 100, 200], stay: false },
  }[d.topic || { dl: "deadline", cls: "class", bus: "class", ann: "news", op: "news" }[String(d.tag).split(":")[0]] || d.tag]
    || { mark: "", buzz: [200, 100, 200], stay: false };
  const isBus = /^(Last )?[Bb]us /.test(d.title || "");
  if (isBus) T.mark = "🚌 ";
  event.waitUntil(self.registration.showNotification(T.mark + (d.title || "linkeen"), {
    body: d.body || "", tag: d.tag, renotify: Boolean(d.tag), requireInteraction: T.stay,
    vibrate: T.buzz, timestamp: Date.now(), data: { url: d.url || "/" },
    icon: "/icons/icon-192.png", badge: "/icons/badge-96.png",
    actions: isBus ? [{ action: "here", title: "I'm on campus" }, { action: "open", title: "Bus times" }]
                   : [{ action: "open", title: "Open linkeen" }, { action: "dismiss", title: "Dismiss" }],
  }));
});

const PUSH_API = "https://linkeen-api.vercel.app/api/push/subscribe";
async function pushApi(make) {
  const sub = await self.registration.pushManager.getSubscription();
  if (!sub) return;
  await fetch(PUSH_API, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(await make(sub)) }).catch(() => {});
}

// The browser rotated or expired the subscription: make a new one and move the stored prefs to it,
// so the phone doesn't silently drop off the list.
self.addEventListener("pushsubscriptionchange", (event) => {
  const old = event.oldSubscription && event.oldSubscription.endpoint;
  event.waitUntil((async () => {
    let sub = event.newSubscription || await self.registration.pushManager.getSubscription();
    if (!sub) {
      const { key } = await (await fetch(PUSH_API)).json();
      const raw = atob(key.replace(/-/g, "+").replace(/_/g, "/"));
      sub = await self.registration.pushManager.subscribe({ userVisibleOnly: true,
        applicationServerKey: Uint8Array.from(raw, (c) => c.charCodeAt(0)) });
    }
    await fetch(PUSH_API, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sub: sub.toJSON(), old }) }).catch(() => {});
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  if (event.action === "dismiss") return;
  if (event.action === "here") return event.waitUntil(pushApi(async (sub) => ({ here: sub.endpoint })));
  const url = new URL((event.notification.data && event.notification.data.url) || "/", self.location.origin).href;
  event.waitUntil((async () => {
    for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
      if ("focus" in c) { await c.navigate(url).catch(() => {}); return c.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});