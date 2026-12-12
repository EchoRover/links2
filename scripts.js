const COURSE_TITLES = {
  AENL226: "Power Electronics and Power Systems",
  AENL228: "Measurement & Instrumentation for Energy Systems",
  AENP200: "Energy Technology Lab",
  AENP225: "Electrical Energy Laboratory",
  AHUL256: "Critical Thinking",
  AHUL261: "Introduction to Psychology",
  ASBL100: "Introductory Biology for Engineers",
  AGRL130: "Innovation, Entrepreneurship, and Sustainability"
};

// ============================================================
// scripts.js — INDEX page only.
// Shared helpers live in shared.js
// ============================================================

const linksData = {
  // Grouped into labelled rows: eighteen loose pills read as noise.
  // Each row shows the everyday few; `more` folds the rest behind a +N chip.
  general: {
    uni: {
      ERP: "https://iitdadierp.iitd.ac.in/student/login",
      Blackboard: "https://iida.blackboard.com/ultra/course",
      Files: "files",
      Print: "print",
      Teams: "https://teams.microsoft.com/",
      more: {
        Outlook: "https://outlook.office.com/",
        CGPA: "cgpa",
        Kortext: "https://read.kortext.com/library/books",
        Website: "https://iitdabudhabi.ac.ae/",
        Faculty: "https://iitdabudhabi.ac.ae/faculty",
        "Printer Code": "https://10.20.204.14/login/",
        "Staff Printer": "https://10.20.11.124/wcd/spa_login.html"
      }
    },
    schedule: {
      Week: "week",
      Exams: "exams",
      Timetable: "timetable.pdf",
      more: {
        Timetables: "timetables",
        Common: "common",
        "Free Time": "free"
      }
    },
    campus: {
      Mess: "mess",
      Bus: "bus",
      Games: {
        url: "javascript:void(0)",
        id: "open-games-modal"
      },
      more: {
        Rooms: "rooms",
        "3D Map": "both",
        Campus: "campus",
        "Campus Tools": "campustools"
      }
    }
  },
  courses: {
    "AENL226 (Power Electronics and Power Systems)": { 
      credits: 4, ltp: "3-1-0", 
      prof: "Prof. Anandarup Das, Prof. Ashu Verma", cabin: "Faculty Cabin", room: "M2-2-007 / M4-0-011", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_162_1/outline",
        "Textbook (Batarseh)": "https://read.kortext.com/reader/epub/1408491",
        "Textbook (Sen)": "https://read.kortext.com/reader/epub/43193"
      }
    },
    "AENL228 (Measurement & Instrumentation for Energy Systems)": { 
      credits: 3, ltp: "2-0-2", 
      prof: "Prof. K. Ravi Kumar", cabin: "Faculty Cabin", room: "M2-2-007 / M2-2-031", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_163_1/outline",
        "Textbook (Morris)": "https://read.kortext.com/reader/epub/609338"
      }
    },
    "AENP200 (Energy Technology Lab)": { 
      credits: 1.5, ltp: "0-0-3", 
      prof: "Prof. Dibakar Rakshit", cabin: "Faculty Cabin", room: "M3-1-009", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_164_1/outline"
      } 
    },
    "AENP225 (Electrical Energy Laboratory)": { 
      credits: 1.5, ltp: "0-0-3", 
      prof: "Prof. Anandarup Das", cabin: "Faculty Cabin", room: "M3-1-009", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_165_1/outline"
      } 
    },
    "AHUL256 (Critical Thinking)": { 
      credits: 4, ltp: "3-1-0", 
      prof: "Prof. Arjun Ghosh", cabin: "Faculty Cabin", room: "M4-0-011 / M4-1-017", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_182_1/outline"
      } 
    },
    "AHUL261 (Introduction to Psychology)": { 
      credits: 4, ltp: "3-1-0", 
      prof: "Prof. Yashpal Ashokrao Jogdand", cabin: "Faculty Cabin", room: "M4-0-011 / M4-1-017", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_183_1/outline",
        "Textbook (Feldman)": "https://read.kortext.com/reader/epub/2934055"
      }
    },
    "ASBL100 (Introductory Biology for Engineers)": { 
      credits: 4, ltp: "3-0-2", 
      prof: "Prof. Saurabh Raj", cabin: "Faculty Cabin", room: "M2-2-007 / M3-1-031", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_190_1/outline"
      } 
    },
    "AGRL130 (Innovation, Entrepreneurship, and Sustainability)": { 
      credits: 3, ltp: "3-0-0", 
      prof: "Prof. Joby Joseph, Prof. Ashu Verma", cabin: "Faculty Cabin", room: "M4-0-011", 
      links: {
        "Blackboard": "https://iida.blackboard.com/ultra/courses/_179_1/outline"
      } 
    }
  }
};

// Every deadline, one line each, in date order. The date is the last day it
// shows (inclusive) and the only place the date is written. An optional 4th
// date hides the line until that day (for repeating weekly work).
const updatesData = [
  ["quizzes", "AHUL261: Psychology Quiz (during class 14:00)", "2026-09-08"],
  ["assignments", "AENP200: Complete Bomb Calorimeter Lab Report (Energy Transition Lab)", "2026-09-09"],
  ["assignments", "AENP200: Submit lab record before next lab", "2026-09-09"],
  ["assignments", "AENL228: Submit lab record before next lab", "2026-09-09"],
  ["assignments", "ASBL100: Submit lab record before next lab", "2026-09-11"],
  ["assignments", "AENP200: Phase 1 lab report (both experiments)", "2026-10-07"],
  ["quizzes", "AENP200: Mid-sem lab evaluation (regular lab slot)", "2026-10-14"],
  ["assignments", "AENL226: Assignment 2 · Newton-Raphson load flow code (one ZIP: code + output + results + data + refs)", "2026-10-19"],
  ["assignments", "Mid-sem course evaluation for every registered course (Academics mail)", "2026-10-19"],
  ["quizzes", "AHUL256: Mid-sem exam · report 10:00 · <a href=\"exams\">portions →</a>", "2026-10-24"],
  ["quizzes", "ASBL100: Mid-sem exam · report 11:00 · <a href=\"exams\">portions →</a>", "2026-10-26"],
  ["quizzes", "AHUL261: Mid-sem exam · report 14:00 · <a href=\"exams\">portions →</a>", "2026-10-27"],
  ["quizzes", "AENL226: Mid-sem exam · report 14:00 · <a href=\"exams\">portions →</a>", "2026-10-28"],
  ["assignments", "AENL226: Problem Set 1 on Blackboard · do it before the mid-sem", "2026-10-28"],
  ["quizzes", "AENL228: Mid-sem exam · report 08:00 (early) · <a href=\"exams\">portions →</a>", "2026-10-29"],
  ["quizzes", "AENL228: Lab exam, G2 · instruments lab M2-2-031 (Ravi sir)", "2026-11-04"],
  ["quizzes", "AENL228: Lab exam, G1 · regular lab slot Thu 16:00-17:50, M2-2-031 · clash? contact Ravi sir", "2026-11-12"],
  ["assignments", "AHUL261: Submission 2 · Portfolio Entry 2 on Blackboard by 23:59", "2026-11-16"],
  ["quizzes", "AENL226: Power Electronics quiz · likely 12:30-13:30, 1 hour, formula sheet allowed (Anandarup sir)", "2026-11-24"],
  ["assignments", "AHUL256: Tutorial debates report by 23:26", "2026-11-25"],
  // weekly psych portfolio, 5 entries in all; each shows only after the last one's deadline
  ["assignments", "AHUL261: Submission 3 · Portfolio Entry 3 on Blackboard by 23:59 (3 of 5 left)", "2026-11-23", "2026-11-17"],
  ["assignments", "AHUL261: Submission 4 · Portfolio Entry 4 on Blackboard by 23:59 (2 of 5 left)", "2026-11-30", "2026-11-24"],
  ["assignments", "AHUL261: Submission 5 · Portfolio Entry 5 on Blackboard by 23:59 (last one)", "2026-12-07", "2026-12-01"],
  ["quizzes", "AENP225: Cycle 2 viva & demo, G2", "2026-11-30"],
  ["quizzes", "AENP225: Electrical lab quiz · 16:00, 30 min · cycle 2 experiments (short answers, MCQ, small numericals) · venue TBA (Anandarup sir, 1 Dec)", "2026-12-07"],
  ["quizzes", "AENL228: Lab exam, G1 · M2-2-031", "2026-12-08"],
  ["quizzes", "AENL228: Lab exam, G2 · regular lab slot 09:00-10:50, M2-2-031", "2026-12-09"],
  ["quizzes", "ASBL100: Bio lab exam", "2026-12-11"],
  ["assignments", "AENL226: Power electronics assignment on Blackboard · groups of 2 (Anandarup sir, 25 Nov)", "2026-12-13"],
  ["quizzes", "AENL226: Power Electronics quiz 3 · 14:30-15:30 · syllabus incl. diode and thyristor · venue TBA (Anandarup sir, 11 Dec)", "2026-12-15"],
  ["quizzes", "AENL228: Quiz · viscosity + applications of instruments · time TBA (Ravi sir, in class)", "2026-12-16"],
  ["quizzes", "AHUL261: End-term exam · report 13:30 · Lecture Hall · <a href=\"exams\">details →</a>", "2026-12-17"],
  ["quizzes", "ASBL100: End-term exam · report 17:30 · Classroom 7 / Classroom 8 · <a href=\"exams\">details →</a>", "2026-12-19"],
  ["quizzes", "AENL228: End-term exam · report 08:30 · Lecture Hall · <a href=\"exams\">details →</a>", "2026-12-21"],
  ["quizzes", "AENL226: End-term exam · report 13:30 · Classroom 5 / Classroom 6 · <a href=\"exams\">details →</a>", "2026-12-22"],
  ["quizzes", "AHUL256: End-term exam · report 08:30 · Classroom 3 / Classroom 4 · <a href=\"exams\">details →</a>", "2026-12-23"]
];

function renderUpdates() {
  const now = new Date();
  const grouped = {};
  updatesData.forEach(([category, text, expiry, from]) => {
    if (from && now < new Date(from + "T00:00")) return;
    if (!grouped[category]) grouped[category] = [];
    grouped[category].push([text, expiry]);
  });
  
  // One list in date order, not two boxes: what's due next is what matters.
  // Quizzes and assignments are told apart by a small tag on each row.
  const KIND = { assignments: "task", quizzes: "test" };
  const listEl = document.getElementById("assignments-box");
  const spare = document.getElementById("quizzes-box");
  if (spare) spare.hidden = true;
  let totalActive = 0;

  if (listEl) {
    listEl.innerHTML = "";
    listEl.classList.add("agenda-list");
    const items = [];
    for (const [cat, list] of Object.entries(grouped)) {
      for (const [text, expiry] of list) {
        const parts = String(expiry).split("-").map(Number);
        if (parts.length !== 3) continue;
        const [y, m, d] = parts;
        if (now < new Date(y, m - 1, d + 1)) items.push({ cat, text, y, m, d, t: new Date(y, m - 1, d) });
      }
    }
    items.sort((a, b) => a.t - b.t);

    if (!items.length) {
      const p = document.createElement("div");
      p.className = "update-empty";
      p.textContent = "Nothing due. Enjoy it.";
      listEl.appendChild(p);
    }

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    items.forEach(({ cat, text, d, t }) => {
      const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][t.getDay()];
      const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][t.getMonth()];
      // whole calendar days, so the count doesn't tick over in the evening
      const daysDiff = Math.round((t - today) / 86400000);
      const countdownLabel = daysDiff <= 0 ? "today" : daysDiff === 1 ? "tomorrow" : `in ${daysDiff} days`;

      const colon = text.indexOf(":");
      const code = colon >= 0 ? text.slice(0, colon).trim() : "";
      const event = colon >= 0 ? text.slice(colon + 1).trim() : text;
      const clr = (typeof COURSE_COLORS !== "undefined" && COURSE_COLORS[code]) || "var(--accent)";

      const card = document.createElement("div");
      card.className = `update-card-item kind-${KIND[cat] || "task"}`;
      card.innerHTML = `
        <div class="update-date-badge">
          <span class="upd-dow">${DOW}</span>
          <span class="upd-day">${String(d).padStart(2, "0")}</span>
          <span class="upd-mon">${MON}</span>
        </div>
        <div class="update-info">
          <div class="update-tag-row">
            ${code ? `<span class="upd-code" style="color: ${clr}; border-color: ${clr}; background: color-mix(in srgb, ${clr} 12%, transparent);">${code}</span>` : ""}
            <span class="upd-kind">${KIND[cat] || "task"}</span>
            <span class="upd-countdown ${daysDiff <= 3 ? "urgent" : ""}">${countdownLabel}</span>
          </div>
          <div class="upd-text">${event}</div>
        </div>
      `;
      listEl.appendChild(card);
      totalActive++;
    });
  }

  const mainHeader = document.querySelector(".updates-header");
  if (mainHeader) {
    let badge = mainHeader.querySelector(".agenda-count-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "agenda-count-badge";
      mainHeader.appendChild(badge);
    }
    badge.textContent = `${totalActive} Active`;
  }
}

const SEM_CONFIG = { number: 5, startDate: "2026-08-03" };

function buildHeroSub() {
  const sub = document.getElementById("hero-sub");
  if (!sub) return;
  const now = new Date();
  const h = now.getHours();
  let greeting;
  if (h >= 5 && h < 12) greeting = "good morning";
  else if (h >= 12 && h < 17) greeting = "good afternoon";
  else if (h >= 17 && h < 21) greeting = "good evening";
  else if (h >= 21 || h < 1) greeting = "burning the midnight oil";
  else greeting = "the witching hour";
  const start = new Date(SEM_CONFIG.startDate + "T00:00:00");
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.floor((now - start) / msPerDay);
  let counter;
  if (diffDays < 0) counter = `sem ${SEM_CONFIG.number} starts in ${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? "" : "s"}`;
  else if (diffDays === 0) counter = `day 1 of sem ${SEM_CONFIG.number}, the first one`;
  else counter = `day ${diffDays + 1} of sem ${SEM_CONFIG.number}`;
  sub.textContent = `${greeting} · ${counter}`;
}

// Room codes -> what people actually call the room.
// NOTE: Classroom 7 is strictly M4-1-017 in Building M4. M2-2-007 is a distinct room in Building M2.
const ROOM_NAMES = {
  "M4-0-011": "Classroom 3",
  "M4-1-017": "Classroom 7",
  "M3-1-009": "Energy Lab",
  "M3-1-031": "Biology Lab",
  "M2-2-007": "M2-2-007",
  "M2.2.007": "M2-2-007",
  "M2-2-031": "Measurement Lab",
  "M2.2.031": "Measurement Lab"
};

function roomShort(code) {
  if (!code) return "";
  return String(code).split("/").map(part => {
    const raw = part.trim();
    if (raw === "M2-2-007" || raw === "M2.2.007") return "M2-2-007";
    if (raw === "M4-1-017") return "Classroom 7";
    return ROOM_NAMES[raw] || raw;
  }).join(" / ");
}

function roomLabel(code) {
  if (!code) return "";
  return String(code).split("/").map(part => {
    const raw = part.trim();
    if (raw === "M2-2-007" || raw === "M2.2.007") return "M2-2-007 (Bldg M2)";
    if (raw === "M4-1-017") return "Classroom 7 (M4-1-017)";
    const name = ROOM_NAMES[raw];
    return name && name !== raw ? `${name} (${raw})` : raw;
  }).join(" / ");
}

const WEEKLY_CLASSES = {
  1: [ // Monday
    { code: "AHUL261", name: "Introduction to Psychology", time: "09:00-09:50", room: "M4-1-017", type: "Tutorial", batch: 1 },
    { code: "AENL226", name: "Power Electronics and Power Systems", time: "10:00-11:20", room: "M2-2-007", type: "Lecture" },
    { code: "AENL228", name: "Measurement & Instrumentation", time: "11:30-12:20", room: "M2-2-007", type: "Lecture" },
    { code: "AHUL256", name: "Critical Thinking", time: "14:00-15:20", room: "M4-0-011", type: "Lecture" },
    { code: "AGRL130", name: "Innovation & Sustainability", time: "16:00-18:50", room: "M4-0-011", type: "Lecture" }
  ],
  2: [ // Tuesday
    { code: "ASBL100", name: "Introductory Biology for Engineers", time: "10:00-10:50", room: "M2-2-007", type: "Lecture" },
    { code: "AENL226", name: "Power Electronics and Power Systems", time: "11:00-11:50", room: "M4-0-011", type: "Tutorial / Help" },
    { code: "AHUL261", name: "Introduction to Psychology", time: "14:00-15:20", room: "M4-0-011", type: "Lecture" },
    { code: "AHUL256", name: "Critical Thinking", time: "15:30-16:20", room: "M4-1-017", type: "Tutorial", batch: 2 },
    { code: "AENP225", name: "Electrical Energy Lab", time: "16:00-18:50", room: "M3-1-009", type: "Lab", batch: 1 }
  ],
  3: [ // Wednesday
    { code: "AENL228", name: "Measurement & Instrumentation", time: "08:00-08:50", room: "M2-2-007", type: "Lecture" },
    { code: "AENP200", name: "Energy Technology Lab", time: "09:00-11:50", room: "M3-1-009", type: "Lab", batch: 1 },
    { code: "AENL228", name: "Measurement Lab", time: "09:00-10:50", room: "M2-2-031", type: "Lab", batch: 2 },
    { code: "AHUL261", name: "Introduction to Psychology", time: "11:00-11:50", room: "M4-1-017", type: "Tutorial", batch: 2 },
    { code: "AHUL256", name: "Critical Thinking", time: "14:00-15:20", room: "M4-0-011", type: "Lecture" },
    { code: "AENP200", name: "Energy Technology Lab", time: "15:30-18:20", room: "M3-1-009", type: "Lab", batch: 2 },
    { code: "AHUL256", name: "Critical Thinking", time: "17:00-17:50", room: "M4-1-017", type: "Tutorial", batch: 1 }
  ],
  4: [ // Thursday
    { code: "AENL226", name: "Power Electronics and Power Systems", time: "08:30-09:50", room: "M2-2-007", type: "Lecture" },
    { code: "ASBL100", name: "Introductory Biology for Engineers", time: "10:00-10:50", room: "M2-2-007", type: "Lecture" },
    { code: "AENL226", name: "Power Electronics and Power Systems", time: "11:00-11:50", room: "M4-0-011", type: "Tutorial / Help" },
    { code: "AHUL261", name: "Introduction to Psychology", time: "14:00-15:20", room: "M4-0-011", type: "Lecture" },
    { code: "AENL228", name: "Measurement Lab", time: "16:00-17:50", room: "M2-2-031", type: "Lab", batch: 1 },
    { code: "AENP225", name: "Electrical Energy Lab", time: "16:00-18:50", room: "M3-1-009", type: "Lab", batch: 2 }
  ],
  5: [ // Friday
    { code: "ASBL100", name: "Introductory Biology for Engineers", time: "09:00-09:50", room: "M2-2-007", type: "Lecture" },
    { code: "ASBL100", name: "Introductory Biology Lab", time: "10:00-11:50", room: "M3-1-031", type: "Lab" }
  ]
};

function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

// Alias for safety
const timetableData = {
  1: WEEKLY_CLASSES[1], 2: WEEKLY_CLASSES[2], 3: WEEKLY_CLASSES[3], 4: WEEKLY_CLASSES[4], 5: WEEKLY_CLASSES[5],
  monday: WEEKLY_CLASSES[1], tuesday: WEEKLY_CLASSES[2], wednesday: WEEKLY_CLASSES[3], thursday: WEEKLY_CLASSES[4], friday: WEEKLY_CLASSES[5]
};

// Days with no teaching, from the academic calendar. Keep in step with
// NO_CLASS in timetable.js (the index page does not load that file).
const DAYS_OFF = {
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
  "2026-12-23": "End-term exams"
};

// Make-up days: this date runs that weekday's timetable (Thu 5 Nov = Monday,
// Sun 22 Nov = Friday, online). Keep in step with FOLLOWS in timetable.js (other name: free.html loads both).
const MAKEUP_DAYS = { "2026-11-05": 1, "2026-11-22": 5, "2026-11-30": 4, "2026-12-01": 5 };
function dayOf(d) {
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return MAKEUP_DAYS[key] ?? d.getDay();
}

// One-off timing changes for a single date. Each entry replaces the time of
// that course's classes on that day; the weekly table above stays as is.
// Keep in step with CLASS_CHANGES in timetable.js.
const CLASS_CHANGES = {
  "2026-10-13": [{ code: "ASBL100", time: "09:30-11:00" }]
};

if (window.LINKEEN) {
  LINKEEN.layer(DAYS_OFF, d => d.noClass);
  LINKEEN.layer(MAKEUP_DAYS, d => d.follows);
  LINKEEN.layer(updatesData, d => d.updates);
}

function classesOn(d) {
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const changes = CLASS_CHANGES[key] || [];
  const tw = (window.LINKEEN && LINKEEN.tweaks(key, dayOf(d))) || { cancel: [], add: [] };
  const list = (WEEKLY_CLASSES[dayOf(d)] || []).map(c => {
    const change = changes.find(ch => ch.code === c.code);
    return change ? { ...c, time: change.time, special: true } : c;
  }).filter(c => !tw.cancel.some(x => x.course === c.code && (!x.time || c.time.startsWith(x.time))));
  tw.add.forEach(a => {
    const ref = Object.values(WEEKLY_CLASSES).flat().find(c => c.code === a.course);
    list.push({ code: a.course, name: ref ? ref.name : a.course, time: `${a.s}-${a.e}`,
                room: a.room || (ref ? ref.room : ""), type: "Lecture", special: true,
                ...(a.grp ? { batch: a.grp } : {}) });
  });
  return list.sort((a, b) => timeToMinutes(a.time.split("-")[0]) - timeToMinutes(b.time.split("-")[0]));
}

function dayOffReason(d) {
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return DAYS_OFF[key] || null;
}

function updateLiveClassStatus() {
  const statusEl = document.getElementById("live-class-status");
  const dotEl = document.getElementById("live-class-dot");
  if (!statusEl) return;
  
  const savedBatch = Number(localStorage.getItem("student-batch") || "1");
  const now = new Date();
  const dayKey = dayOf(now); // 0: Sun, 1: Mon, ..., 6: Sat
  const currentMins = now.getHours() * 60 + now.getMinutes();

  const offReason = dayOffReason(now);
  if (offReason && dayKey >= 1 && dayKey <= 5) {
    const exams = /exams$/.test(offReason);
    statusEl.innerHTML = `
      <div class="tracker-hero-body">
        <div class="tracker-main-info">
          <div class="tracker-class-name">
            <span class="live-tag live-tag-free">${exams ? "EXAMS" : "NO CLASSES"}</span>
            <strong>${offReason}</strong>
          </div>
          <div class="tracker-prof-line">${exams ? "Regular timetable is paused · <a href=\"exams\" onclick=\"event.stopPropagation()\">exam times &amp; portions →</a>" : "Regular timetable is off today ✿"}</div>
        </div>
      </div>
    `;
    if (dotEl) dotEl.className = "live-class-dot dot-free";
    return;
  }

  if (dayKey === 0 || dayKey === 6) {
    statusEl.innerHTML = `
      <div class="tracker-hero-body">
        <div class="tracker-main-info">
          <div class="tracker-class-name">
            <span class="live-tag live-tag-free">WEEKEND</span>
            <strong>Campus Quiet · Rest Period</strong>
          </div>
          <div class="tracker-prof-line">Weekend</div>
        </div>
      </div>
    `;
    if (dotEl) dotEl.className = "live-class-dot dot-free";
    return;
  }

  const todayClasses = classesOn(now).filter(c => {
    return c.batch === undefined || c.batch === savedBatch;
  });

  let currentClass = null;
  let nextClass = null;

  for (const c of todayClasses) {
    const [startStr, endStr] = c.time.split("-");
    const startMins = timeToMinutes(startStr.trim());
    const endMins = timeToMinutes(endStr.trim());
    
    if (currentMins >= startMins && currentMins < endMins) {
      currentClass = c;
    } else if (currentMins < startMins) {
      if (!nextClass || startMins < timeToMinutes(nextClass.time.split("-")[0].trim())) {
        nextClass = c;
      }
    }
  }

  // Lunch break check: between 12:00 and 14:00 (720 and 840 mins)
  if (!currentClass && currentMins >= 720 && currentMins < 840) {
    statusEl.innerHTML = `
      <div class="tracker-hero-body">
        <div class="tracker-main-info">
          <div class="tracker-class-name">
            <span class="live-tag live-tag-lunch">LUNCH BREAK</span>
            <strong>Campus Dining & Recess</strong>
          </div>
          <div class="tracker-prof-line">Midday break · 12:00 – 14:00</div>
        </div>
      </div>
      ${nextClass ? `
        <div class="tracker-next-banner">
          <span class="next-label">⏱ AFTERNOON SESSION AT ${nextClass.time.split("-")[0].trim()}:</span>
          <strong>${nextClass.code} ${nextClass.type}</strong>
          <span class="next-room">in ${roomShort(nextClass.room)}</span>
        </div>
      ` : ""}
    `;
    if (dotEl) dotEl.className = "live-class-dot dot-lunch";
    return;
  }
  
  if (currentClass) {
    const [, endStr] = currentClass.time.split("-");
    const endMins = timeToMinutes(endStr.trim());
    const minsLeft = endMins - currentMins;
    const timeLeftStr = minsLeft < 60 ? `${minsLeft} min` : `${Math.floor(minsLeft / 60)}h ${minsLeft % 60}m`;
    const fullTitle = (COURSE_TITLES && COURSE_TITLES[currentClass.code]) || currentClass.code;

    statusEl.innerHTML = `
      <div class="tracker-hero-body">
        <div class="tracker-main-info">
          <div class="tracker-class-name">
            <span class="live-tag live-tag-now">IN SESSION</span>
            <strong>${currentClass.code}</strong>
            <span class="tracker-type-badge">${currentClass.type}</span>
          </div>
          <div class="tracker-prof-line">${fullTitle}</div>
        </div>
        <div class="tracker-plates">
          <div class="tracker-plate tracker-plate-room">
            <span class="plate-label">ROOM</span>
            <span class="plate-val">${roomShort(currentClass.room)}</span>
          </div>
          <div class="tracker-plate tracker-plate-time">
            <span class="plate-label">ENDS IN</span>
            <span class="plate-val time-val">${timeLeftStr}</span>
          </div>
        </div>
      </div>
      ${nextClass ? `
        <div class="tracker-next-banner">
          <span class="next-label">⏱ UP NEXT AT ${nextClass.time.split("-")[0].trim()}:</span>
          <strong>${nextClass.code} ${nextClass.type}</strong>
          <span class="next-room">in ${roomShort(nextClass.room)}</span>
        </div>
      ` : ""}
    `;
    if (dotEl) dotEl.className = "live-class-dot dot-active";
  } else {
    // Free time
    if (nextClass) {
      const [startStr] = nextClass.time.split("-");
      const startMins = timeToMinutes(startStr.trim());
      const minsToStart = startMins - currentMins;
      const timeToStartStr = minsToStart < 60 ? `${minsToStart} min` : `${Math.floor(minsToStart / 60)}h ${minsToStart % 60}m`;
      const nextTitle = (COURSE_TITLES && COURSE_TITLES[nextClass.code]) || nextClass.code;

      // free now: lead with what's next (one block, same shape as IN SESSION)
      statusEl.innerHTML = `
        <div class="tracker-hero-body">
          <div class="tracker-main-info">
            <div class="tracker-class-name">
              <span class="live-tag live-tag-free">FREE · NEXT</span>
              <strong>${nextClass.code}</strong>
              <span class="tracker-type-badge">${nextClass.type}</span>
            </div>
            <div class="tracker-prof-line">${nextTitle} · starts ${startStr.trim()}</div>
          </div>
          <div class="tracker-plates">
            <div class="tracker-plate tracker-plate-room">
              <span class="plate-label">ROOM</span>
              <span class="plate-val">${roomShort(nextClass.room)}</span>
            </div>
            <div class="tracker-plate tracker-plate-next">
              <span class="plate-label">STARTS IN</span>
              <span class="plate-val time-val">${timeToStartStr}</span>
            </div>
          </div>
        </div>
      `;
      if (dotEl) dotEl.className = "live-class-dot dot-free";
    } else {
      statusEl.innerHTML = `
        <div class="tracker-hero-body">
          <div class="tracker-main-info">
            <div class="tracker-class-name">
              <strong>No more classes today</strong>
            </div>
          </div>
        </div>
      `;
      if (dotEl) dotEl.className = "live-class-dot dot-free";
    }
  }
}

let activeTimetableTab = null;

function renderModalTimetable(dayKey) {
  const container = document.getElementById("modal-timetable-list");
  if (!container) return;
  
  // Determine which day to render
  if (dayKey === undefined) {
    if (activeTimetableTab === null) {
      const today = new Date().getDay();
      activeTimetableTab = (today >= 1 && today <= 5) ? today : 1;
    }
    dayKey = activeTimetableTab;
  } else {
    activeTimetableTab = dayKey;
  }
  
  // Highlight active tab
  const tabBtns = document.querySelectorAll(".modal-tab-btn");
  tabBtns.forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.dayTab) === dayKey);
  });
  
  const currentBatch = Number(localStorage.getItem("student-batch") || "1");
  // Each tab shows the next date that weekday falls on (today counts), so a
  // one-off change for tomorrow already shows on tomorrow's tab.
  const tabDate = new Date();
  tabDate.setDate(tabDate.getDate() + (dayKey - tabDate.getDay() + 7) % 7);
  const dayClasses = classesOn(tabDate);
  
  // Sort chronologically
  const sortedClasses = [...dayClasses].sort((a, b) => {
    return timeToMinutes(a.time.split("-")[0].trim()) - timeToMinutes(b.time.split("-")[0].trim());
  });
  
  if (sortedClasses.length === 0) {
    container.innerHTML = `<p style="text-align:center; font-size:0.85rem; color:var(--text-muted); padding: 24px 0;">🌴 No classes scheduled for this day!</p>`;
    return;
  }
  
  let insertedDivider = false;
  let hidden = 0;

  const rowsHtml = [];
  sortedClasses.forEach(c => {
    // Only the chosen group's classes; the other group's are hidden, not dimmed.
    if (c.batch !== undefined && c.batch !== currentBatch) { hidden++; return; }

    const borderClr = COURSE_COLORS[c.code] || "var(--text-muted)";
    const [start, end] = c.time.split("-").map(s => s.trim());

    if (!insertedDivider && timeToMinutes(start) >= 840) {
      rowsHtml.push(`<div class="afternoon-divider"><span>Afternoon</span></div>`);
      insertedDivider = true;
    }

    rowsHtml.push(`
      <div class="timeline-row" style="border-left-color: ${borderClr};">
        <div class="timeline-time"><b>${start}</b><span>${end || ""}</span></div>
        <div class="timeline-body">
          <div class="timeline-code-row">
            <span class="timeline-code">${c.code}</span>
            <span class="timeline-type">${c.special ? "Special · " : ""}${c.type}</span>
          </div>
          <div class="timeline-name">${c.name}</div>
          <div class="timeline-room">${roomLabel(c.room)}${c.batch !== undefined ? ` · G${c.batch} only` : ""}</div>
        </div>
      </div>
    `);
  });

  if (hidden) rowsHtml.push(`<p class="timeline-note">${hidden} Group ${currentBatch === 1 ? 2 : 1} class${hidden > 1 ? "es" : ""} hidden. Switch group above to see ${hidden > 1 ? "them" : "it"}.</p>`);
  container.innerHTML = rowsHtml.join("");
}

// ================= INIT =================
window.addEventListener("DOMContentLoaded", () => {
  console.log("--- SCRIPTS.JS FORCE LOAD V14 ---");
  renderGeneralLinks(".general", linksData.general);
  // Every subject card gets a "Files" link to its folder on /files.
  for (const [title, c] of Object.entries(linksData.courses)) {
    const code = title.split(" ")[0];
    if (c.links && !c.links.Files) c.links = { Files: "files?c=" + code, ...c.links };
  }
  renderCourseLinks(".links", linksData.courses);
  renderUpdates();
  buildHeroSub();
  updateLiveClassStatus();
  setInterval(updateLiveClassStatus, 15000);
  window.addEventListener("linkeen:overrides", () => {
    renderUpdates();
    updateLiveClassStatus();
    renderModalTimetable(activeTimetableTab ?? undefined);
  });
  if (typeof initMascot === "function") initMascot();

  // Batch toggle buttons (main bar and modal)
  const batchBtns = document.querySelectorAll(".batch-btn");
  const modalBatchBtns = document.querySelectorAll(".modal-batch-btn");
  const savedBatch = localStorage.getItem("student-batch") || "1";
  
  function applyBatch(b) {
    localStorage.setItem("student-batch", b);
    batchBtns.forEach(x => x.classList.toggle("on", x.dataset.batch === b));
    modalBatchBtns.forEach(x => x.classList.toggle("on", x.dataset.batch === b));
    updateLiveClassStatus();
    renderModalTimetable(activeTimetableTab);
  }

  batchBtns.forEach(btn => {
    btn.classList.toggle("on", btn.dataset.batch === savedBatch);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyBatch(btn.dataset.batch);
    });
  });

  modalBatchBtns.forEach(btn => {
    btn.classList.toggle("on", btn.dataset.batch === savedBatch);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyBatch(btn.dataset.batch);
    });
  });

  // Modal Tab Bar buttons
  const modalTabBtns = document.querySelectorAll(".modal-tab-btn");
  modalTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const d = Number(btn.dataset.dayTab);
      renderModalTimetable(d);
    });
  });

  // Timetable Modal logic
  const openTimeBtn = document.getElementById("timetable-box");
  const calBtn = document.querySelector(".tracker-calendar-btn");
  const timeModal = document.getElementById("timetable-modal");
  const closeTimeBtn = document.getElementById("close-timetable-modal");
  
  function openTimetableModal(e) {
    if (e && e.target && (e.target.closest(".batch-btn") || e.target.closest(".batch-toggle-container"))) {
      return;
    }
    renderModalTimetable();
    if (timeModal) {
      timeModal.style.display = "block";
      document.body.style.overflow = "hidden";
    }
  }

  function closeTimetableModal() {
    if (timeModal) {
      timeModal.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  
  // Wire timetable links
  document.querySelectorAll('a[href="timetable.pdf"]').forEach(link => {
    link.addEventListener("click", (e) => {
      if (link.classList.contains("tt-pdf-btn")) return; // Let in-modal download button open PDF
      e.preventDefault();
      openTimetableModal(e);
    });
  });

  if (openTimeBtn) openTimeBtn.addEventListener("click", openTimetableModal);
  if (calBtn) calBtn.addEventListener("click", openTimetableModal);

  if (closeTimeBtn && timeModal) {
    closeTimeBtn.addEventListener("click", closeTimetableModal);
  }

  window.addEventListener("click", (event) => {
    if (event.target === timeModal) {
      closeTimetableModal();
    }
  });

  // Keyboard shortcut: Escape closes active modals
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTimetableModal();
      const gModal = document.getElementById("games-modal");
      if (gModal) gModal.style.display = "none";
    }
  });
});
