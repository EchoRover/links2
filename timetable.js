// ============================================================
// SEM 5 TIMETABLE — current + next class on the home page.
//
// Transcribed from the official PDF (iitdabudhabi.ac.ae/timetable ->
// "Year 3 Semester 5 B.TECH Energy Engineering").
//
// REVISION 5 (2 Oct 2026):
//   - 8 September PDF reissue: ASBL100 Friday lecture 08:00 -> 09:00.
//   - Prof. Das's email of 28 Sep replaces every AENL226 slot:
//     Mon 10:00-11:20 lecture, Tue 11:00 tutorial/help, Thu 08:30-09:50
//     lecture, Thu 11:00 tutorial/help. AENL228's Monday lecture moves
//     to 11:30-12:20. The PDF has not caught up with this yet.
//
// REVISION 4: the 7 September 2026 reissue.
//   - AHUL261 Tutorial (Group 1) moved from Wednesday 15:30 to Monday 09:00.
//   - AENL226 Tutorial on Thursday 09:00 is now explicitly Group 1 only.
//
// Both groups are shown together. Group-specific entries carry a G1/G2
// badge and everything else applies to everyone.
// ============================================================

const COURSES = {
    AENL226: { name: "Power Electronics and Power Systems", prof: "Anandarup Das · Ashu Verma" },
    AENL228: { name: "Measurement & Instrumentation", prof: "K. Ravi Kumar" },
    AENP200: { name: "Energy Technology Lab", prof: "Dibakar Rakshit" },
    AENP225: { name: "Electrical Energy Lab", prof: "Anandarup Das" },
    AHUL256: { name: "Critical Thinking", prof: "Arjun Ghosh" },
    AHUL261: { name: "Psychology", prof: "Yashpal Jogdand" },
    ASBL100: { name: "Introductory Biology", prof: "Saurabh Raj" },
    AGRL130: { name: "Entrepreneurship", prof: "Joby Joseph · Ashu Verma" }
};

// [start, end, code, room, kind, group]
//   kind:  "" lecture · "tut" tutorial · "lab" lab · "proj" project hold / help session
//   group: 0 everyone · 1 group 1 only · 2 group 2 only
const WEEK = {
    1: [ // Monday
        ["09:00", "09:50", "AHUL261", "M4-1-017", "tut", 1],
        ["10:00", "11:20", "AENL226", "M2-2-007", "", 0],
        ["11:30", "12:20", "AENL228", "M2-2-007", "", 0],
        ["14:00", "15:20", "AHUL256", "M4-0-011", "", 0],
        ["16:00", "18:50", "AGRL130", "M4-0-011", "", 0],
    ],
    2: [ // Tuesday
        ["10:00", "10:50", "ASBL100", "M2-2-007", "", 0],
        ["11:00", "11:50", "AENL226", "M4-0-011", "tut", 0],
        ["14:00", "15:20", "AHUL261", "M4-0-011", "", 0],
        ["15:30", "16:20", "AHUL256", "M4-1-017", "tut", 2],
        ["16:00", "18:50", "AENP225", "M3-1-009", "lab", 1],
    ],
    3: [ // Wednesday
        ["08:00", "08:50", "AENL228", "M2-2-007", "", 0],
        ["09:00", "11:50", "AENP200", "M3-1-009", "lab", 1],
        ["09:00", "10:50", "AENL228", "M2-2-031", "lab", 2],
        ["11:00", "11:50", "AHUL261", "M4-1-017", "tut", 2],
        ["14:00", "15:20", "AHUL256", "M4-0-011", "", 0],
        ["15:30", "18:20", "AENP200", "M3-1-009", "lab", 2],
        ["17:00", "17:50", "AHUL256", "M4-1-017", "tut", 1],
    ],
    4: [ // Thursday
        ["08:30", "09:50", "AENL226", "M2-2-007", "", 0],
        ["10:00", "10:50", "ASBL100", "M2-2-007", "", 0],
        ["11:00", "11:50", "AENL226", "M4-0-011", "tut", 0],
        ["14:00", "15:20", "AHUL261", "M4-0-011", "", 0],
        ["16:00", "17:50", "AENL228", "M2-2-031", "lab", 1],
        ["16:00", "18:50", "AENP225", "M3-1-009", "lab", 2],
    ],
    5: [ // Friday
        ["09:00", "09:50", "ASBL100", "M2-2-007", "", 0],
        ["10:00", "11:50", "ASBL100", "M3-1-031", "lab", 0],
    ],
};

// From AcademicCalendar-2026-27Sem1.pdf. Showing a class on a day it
// cannot happen is worse than showing nothing, so the term bounds and
// the no-class days are encoded rather than assumed.
const TERM = { start: "2026-08-20", end: "2026-12-16" };
const NO_CLASS = {
    // The calendar printed 26/08 with a star ("government may move it").
    // It moved: Evan confirmed 2026-08-24 that the holiday is Friday 28th.
    "2026-08-28": "Prophet's Birthday",
    "2026-10-02": "Gandhi Jayanti",
    "2026-10-17": "Mid-sem break", "2026-10-18": "Mid-sem break",
    "2026-10-19": "Mid-sem break", "2026-10-20": "Mid-sem break",
    "2026-10-21": "Mid-sem break",
    "2026-10-24": "Mid-sem exams",
    "2026-10-26": "Mid-sem exams", "2026-10-27": "Mid-sem exams",
    "2026-10-28": "Mid-sem exams", "2026-10-29": "Mid-sem exams",
    "2026-11-09": "Deepawali",
    "2026-12-02": "UAE National Day", "2026-12-03": "UAE National Day",
    "2026-12-04": "UAE National Day",
    "2026-12-17": "End-term exams", "2026-12-18": "End-term exams",
    "2026-12-21": "End-term exams", "2026-12-22": "End-term exams",
    "2026-12-23": "End-term exams",
};

// Make-up days (Vice-Provost email, 29 Oct 2026): this date runs that
// weekday's timetable. Keep in step with MAKEUP_DAYS in scripts.js.
const FOLLOWS = { "2026-11-05": 1, "2026-11-22": 5, "2026-11-30": 4, "2026-12-01": 5 };
if (window.LINKEEN) {
    LINKEEN.layer(NO_CLASS, (d) => d.noClass);
    LINKEEN.layer(FOLLOWS, (d) => d.follows);
}
const dowOf = (d) => FOLLOWS[ymd(d)] ?? d.getDay();

const DAY_NAME = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// ---------- helpers ----------

const tmin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

function t12(t) {
    let [h, m] = t.split(":").map(Number);
    const s = h < 12 ? "am" : "pm";
    let d = h % 12; if (d === 0) d = 12;
    return m ? `${d}:${String(m).padStart(2, "0")}${s}` : `${d}${s}`;
}

function ymd(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Room codes -> what people actually call the room.
//
// These do NOT decode arithmetically and it is not close: M4-1-017 is
// "classroom 7" and M4-0-011 is "classroom 3". No string rule produces
// both. So this is a lookup, and anything not in it is NOT guessed —
// an unconfirmed room shows its raw code under a "room code" label
// instead of a friendly number that might send you to the wrong door.
//
// As of the 23 Aug grid all four are named on the sheet itself, so
// nothing here is inferred any more. The two labs are called "Computer
// Lab 02", not a classroom number, so they carry their own label.
const ROOMS = {
    "M4-1-017": { bldg: "M4", floor: "1F", no: "7", ok: true, name: "Classroom 7" },
    "M4-0-011": { bldg: "M4", floor: "G", no: "3", ok: true, name: "Classroom 3" },
    "M3-0-022": { bldg: "M3", floor: "G", no: "02", ok: true, lab: true },
    "M3-0-004": { bldg: "M3", floor: "G", no: "03", ok: true, lab: true },
    "M4-0-019": { bldg: "M4", floor: "G", no: "5", ok: true },
    "M4.0.019": { bldg: "M4", floor: "G", no: "5", ok: true },  // spelling used on the earlier sheet
    "M2-2-007": { bldg: "M2", floor: "2F", no: "7", ok: true, name: "M2-2-007" },
    "M2-2-031": { bldg: "M2", floor: "2F", no: "31", ok: true, lab: true, name: "Measurement Lab" },
    "M3-1-009": { bldg: "M3", floor: "1F", no: "9", ok: true, lab: true, name: "Energy Lab" },
    "M3-1-031": { bldg: "M3", floor: "1F", no: "31", ok: true, lab: true, name: "Biology Lab" },
};

function whereIs(code) {
    // Some blocks carry no room at all (the ACOD310 hold). Say that
    // plainly rather than printing a bare "?" that reads like a bug.
    if (!code) return { raw: "", no: "—", sub: "not listed", ok: false, none: true };
    const r = ROOMS[code];
    if (r) return { raw: code, no: r.no, sub: `${r.bldg} · ${r.floor}`, ok: !!r.ok, lab: !!r.lab, name: r.name };
    const m = String(code).match(/^([A-Za-z]\d+)[.\-](\d)[.\-](\d+)$/);
    if (!m) return { raw: code, no: code, sub: "", ok: false };
    return { raw: code, no: m[3], sub: `${m[1].toUpperCase()} · ${m[2] === "0" ? "G" : m[2] + "F"}`, ok: false };
}

function left(mins) {
    if (mins < 1) return "now";
    if (mins < 60) return `${mins} min`;
    const h = Math.floor(mins / 60), m = mins % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
}

// Same shape as the room plate: one big number plus a quiet unit, so
// the two plates read as a pair rather than two different ideas.
function countPlate(mins, verb) {
    if (mins < 60) return { lab: verb, no: String(Math.max(0, mins)), sub: "min" };
    const h = Math.floor(mins / 60), m = mins % 60;
    return { lab: verb, no: String(h), sub: m ? `h ${m}m` : (h === 1 ? "hour" : "hours") };
}

// Everything on a given weekday — both groups, in time order.
// One-off timing changes for a single date, from announcements rather than
// the PDF. Keep in step with CLASS_CHANGES in scripts.js.
const CLASS_CHANGES = {
    "2026-10-13": [{ code: "ASBL100", s: "09:30", e: "11:00" }],
};

// Pass a date key to get that day's actual classes, changes included.
function dayEntries(dow, key) {
    const changes = (key && CLASS_CHANGES[key]) || [];
    const tw = (key && window.LINKEEN && LINKEEN.tweaks(key, dow)) || { cancel: [], add: [] };
    return (WEEK[dow] || [])
        .map(([s, e, code, room, kind, grp]) => {
            const ch = changes.find((c) => c.code === code);
            if (ch) { s = ch.s; e = ch.e; }
            return { s, e, code, room, kind, grp, from: tmin(s), to: tmin(e), special: !!ch };
        })
        .filter((x) => !tw.cancel.some((c) => c.course === x.code && (!c.time || c.time === x.s)))
        .concat(tw.add.map((a) => ({ s: a.s, e: a.e, code: a.course, room: a.room || "", kind: "", grp: a.grp || 0,
            from: tmin(a.s), to: tmin(a.e), special: true })))
        .sort((a, b) => a.from - b.from || a.grp - b.grp);
}

// The next teaching day with something on it, up to a week ahead.
function nextDayWithClass(after) {
    for (let i = 1; i <= 8; i++) {
        const d = new Date(after);
        d.setDate(d.getDate() + i);
        if (ymd(d) > TERM.end) return null;
        if (NO_CLASS[ymd(d)]) continue;
        const list = dayEntries(dowOf(d), ymd(d)).filter((x) => x.kind !== "free");
        if (list.length) return { date: d, list };
    }
    return null;
}

const KIND = { lab: "Lab", tut: "Tutorial", proj: "Reserved", "": "Lecture" };

function label(x) {
    const c = COURSES[x.code];
    return { code: x.code, name: c ? c.name : x.code, kind: KIND[x.kind] || "Lecture" };
}

// ---------- render ----------

function renderTimetable() {
    const box = document.getElementById("tt-body");
    if (!box) return;

    const now = new Date();
    const today = ymd(now);
    const mins = now.getHours() * 60 + now.getMinutes();

    // Two plates of the same shape bracket the course: how long you
    // have on the left, which room on the right. Both are a single big
    // number because both are read at a glance, mid-walk.
    const plate = (kind, p) => `
        <div class="tt-plate tt-p-${kind}">
            <span class="tt-p-lab">${p.lab}</span>
            <span class="tt-p-no">${p.no}</span>
            <span class="tt-p-sub">${p.sub}</span>
        </div>`;

    // Reading order, left to right: what the class is, then where it is,
    // then how long you have. The two plates sit together on the right so
    // the pair still reads as a pair, with the countdown on the outside
    // edge where the eye lands last.
    const slot = (tagText, x, timePlate, on) => {
        const L = label(x);
        const w = whereIs(x.room);
        return `
        <div class="tt-slot${on ? " tt-on" : ""}">
            <div class="tt-main">
                <span class="tt-tag">${tagText}<b class="tt-kind tt-k-${x.kind || "lec"}">${L.kind}</b>${x.grp ? `<b class="tt-g">G${x.grp}</b>` : ""}</span>
                <span class="tt-code">${L.code}<em>${L.name}</em></span>
                <span class="tt-clock">${t12(x.s)} – ${t12(x.e)}</span>
            </div>
            ${plate("room" + (w.ok ? "" : " tt-p-raw"),
                { lab: w.none ? "room" : w.ok ? (w.lab ? "computer lab" : "classroom") : "room code",
                  no: w.no, sub: w.sub })}
            ${plate("time", timePlate)}
        </div>`;
    };

    if (today < TERM.start) {
        box.innerHTML = `<p class="tt-quiet">Classes start ${TERM.start.split("-").reverse().join("/")}.</p>`;
        return;
    }
    if (today > TERM.end) {
        box.innerHTML = `<p class="tt-quiet">Semester's over. Have a good break.</p>`;
        return;
    }

    const off = NO_CLASS[today];
    const list = off ? [] : dayEntries(dowOf(now), ymd(now)).filter((x) => x.kind !== "free");

    // Both groups are on screen, so more than one thing can be running
    // or starting next — G1 and G2 diverge on three tutorials a week.
    const current = list.filter((x) => mins >= x.from && mins < x.to);
    const later = list.filter((x) => x.from > mins);
    const nextAt = later.length ? Math.min(...later.map((x) => x.from)) : null;
    const upcoming = nextAt === null ? [] : later.filter((x) => x.from === nextAt);

    let html = "";

    for (const x of current) {
        html += slot("now", x, countPlate(x.to - mins, "ends in"), true);
    }
    for (const x of upcoming) {
        html += slot(current.length ? "then" : "next", x,
            countPlate(x.from - mins, "starts in"), false);
    }

    if (!current.length && !upcoming.length) {
        const nd = nextDayWithClass(now);
        const why = off ? off
            : list.length ? "Done for today"
                : (dowOf(now) === 0 || dowOf(now) === 6) ? "Weekend" : "Nothing scheduled";
        if (nd) {
            const first = nd.list[0].from;
            const dn = ymd(nd.date) === ymd(new Date(now.getTime() + 864e5))
                ? "tomorrow" : DAY_NAME[nd.date.getDay()];
            for (const x of nd.list.filter((y) => y.from === first)) {
                const [hh, mm] = x.s.split(":");
                const h12 = (Number(hh) % 12) || 12;
                html += slot(why, x, {
                    lab: dn,
                    no: mm === "00" ? String(h12) : `${h12}:${mm}`,
                    sub: (Number(hh) < 12 ? "am" : "pm"),
                }, false);
            }
        } else {
            html += `<p class="tt-quiet">${why}.</p>`;
        }
    }

    box.innerHTML = html;
}

// ---------- wiring ----------

// Same contract as the bus page: cheap tick, and a forced re-render
// whenever the page comes back in front of a human, because phones
// freeze timers on a backgrounded tab.
renderTimetable();
window.addEventListener("linkeen:overrides", () => renderTimetable());

let ttLastMin = null;
setInterval(() => {
    const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
    if (m === ttLastMin) return;
    ttLastMin = m;
    renderTimetable();
}, 1000);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) renderTimetable();
});
window.addEventListener("pageshow", () => renderTimetable());
window.addEventListener("focus", () => renderTimetable());
