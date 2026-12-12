// ============================================================
// exams.js — end-term papers and their portions (exams.html only)
//
// Dates, times and rooms are from the B.Tech Year 3 End-term Examination PDF
// (Academics mail, 1 Dec 2026). The mid-sem list (Oct) is in git history. Portions are filled in by hand as profs
// announce them; an empty `topics` list shows "not announced yet".
//
// Each topic is a string, or { t, link } to point at the slides/folder.
// Tick state lives in localStorage under "exams:<code>:<topic text>", keyed
// by text rather than index so reordering the list does not move ticks.
// ============================================================

// Slides live in notes/<code>/, mirrored from Blackboard (17 Oct).
const N = (code, file) => `notes/${code}/${file}.pdf`;
// Critical Thinking is a single deck, so topics jump to a page instead.
const CT = (page) => `notes/AHUL256/critical-thinking-slides.pdf#page=${page}`;

const EXAMS = [
  { code: "AHUL261", name: "Introduction to Psychology",
    date: "2026-12-17", report: "13:30", start: "14:00",
    note: "Room: Lecture Hall. Full syllabus, weighted toward after the mid-sem. Conformity, motivation, stress and relationships have no slides: read Feldman ch. 10, 14 and the outline.",
    topics: [
      { h: "Pre-mid lectures" },
      { t: "Introduction", link: N("AHUL261", "01-introduction") },
      { t: "History of psychology", link: N("AHUL261", "02-history-of-psychology") },
      { t: "Thinking like a psychological scientist", link: N("AHUL261", "03-thinking-like-a-psych-scientist") },
      { t: "Research designs", link: N("AHUL261", "04-research-designs") },
      { t: "Self and identity", link: N("AHUL261", "05-self-and-identity") },
      { t: "Sensation and perception", link: N("AHUL261", "06-sensation-and-perception") },
      { t: "Conditioning and learning", link: N("AHUL261", "07-conditioning-and-learning") },
      { t: "Memory and forgetting", link: N("AHUL261", "08-memory-and-forgetting") },
      { h: "Post-mid (most marks)" },
      { t: "Intelligence (post-mid)", link: N("AHUL261", "Intelligence") },
      { t: "Conformity and obedience: Asch, Milgram (post-mid)" },
      { t: "Personality (post-mid)", link: N("AHUL261", "Personality") },
      { t: "Motivation and emotion, Feldman ch. 10 (post-mid)" },
      { t: "Stress, coping, wellbeing, relationships, Feldman ch. 14 (post-mid)" },
      { t: "Integration: psychology for tech and your future, its limits" },
      { h: "Course docs" },
      { t: "Course outline (week-by-week readings)", link: N("AHUL261", "AHUL261-Introduction-to-Psychology-Revised-Course-Outline") }
    ] },
  { code: "ASBL100", name: "Introductory Biology for Engineers",
    date: "2026-12-19", report: "17:30", start: "18:00",
    note: "Room: Classroom 7 / Classroom 8. Only what was taught after the mid-sem (L1-L22 not included).",
    topics: [
      { h: "Lectures" },
      { t: "L23 Cancer I", link: N("ASBL100", "Lecture-23-cancer") },
      { t: "L25 Cancer II", link: N("ASBL100", "Lecture-25-cancer-II") },
      { t: "L27 Cancer III", link: N("ASBL100", "Lecture-27-cancer-III") },
      { t: "L28 Infection and disease I", link: N("ASBL100", "Lecture-28-Infection-and-disease") },
      { t: "L29 Infection and disease II", link: N("ASBL100", "Lecture-29-Infection-and-disease-II") },
      { t: "L30 Bacteria", link: N("ASBL100", "Lecture30-bacteria") },
      { t: "L31 Bacterial pathogenesis I", link: N("ASBL100", "Lecture31-Bacterial-Pathogenesis") },
      { t: "L32 Bacterial pathogenesis II", link: N("ASBL100", "Lecture32-Bacterial-Pathogenesis-II") },
      { t: "L33 Viruses", link: N("ASBL100", "Lecture33-Virus") },
      { t: "L34 Viruses in action", link: N("ASBL100", "Lecture34-Virus-in-action") },
      { t: "L35 Immune system I", link: N("ASBL100", "Lecture35-Immune-system") },
      { t: "L36 Immune system II", link: N("ASBL100", "Lecture36-Immune-system-II") },
      { t: "L37 Adaptive immunity I", link: N("ASBL100", "Lecture37-Adaptive-immunity-I") },
      { t: "L38 Adaptive immunity II: antibodies", link: N("ASBL100", "Lecture38-Adaptive-immunity-II") },
      { h: "Practice" },
      { t: "Quiz 2", link: N("ASBL100", "Quiz2") }
    ] },
  { code: "AENL228", name: "Measurement & Instrumentation for Energy Systems",
    date: "2026-12-21", report: "08:30", start: "09:00",
    note: "Room: Lecture Hall. Full syllabus, weighted toward after the mid-sem (Module 2 part 2 and Prof. Ankur Gupta's Modules 3 to 5).",
    topics: [
      { h: "Pre-mid (Prof. Ravi Kumar)" },
      { t: "Module 1: fundamentals, errors, statistics", link: N("AENL228", "module-1-slides") },
      { t: "Module 2 part 1: sensors, strain, pressure, level, humidity", link: N("AENL228", "module-2-slides-part-1") },
      { h: "Post-mid (most marks)" },
      { t: "Module 2 part 2: density, flow, temperature (post-mid)", link: N("AENL228", "module-2-slides-part-2") },
      { t: "M3 L2 Power measurement and DSO (post-mid)", link: N("AENL228", "Module-03-Lecture-02") },
      { t: "M4 L1 Microcontroller-based DAQ (post-mid)", link: N("AENL228", "Module-04-Lecture-01") },
      { t: "M4 L2 Sampling theory (post-mid)", link: N("AENL228", "Module-04-Lecture-02") },
      { t: "M5 L1 Sensor interrogation (post-mid)", link: N("AENL228", "Module-05-Lecture-01") },
      { t: "M5 L2 Capacitance via AC bridges (post-mid)", link: N("AENL228", "Module-05-Lecture-02") },
      { t: "M5 L3 Frequency via AC bridges, Wien (post-mid)", link: N("AENL228", "Module-05-Lecture-03") },
      { t: "M5 L6 Op-amp voltage follower (post-mid)", link: N("AENL228", "Module-05-Lecture-06") },
      { t: "M5 L7 Active filters (post-mid)", link: N("AENL228", "Module-05-Lecture-07") },
      { h: "Assignments" },
      { t: "Assignment 1", link: N("AENL228", "assignment-1") }
    ] },
  { code: "AENL226", name: "Power Electronics and Power Systems",
    date: "2026-12-22", report: "13:30", start: "14:00",
    note: "Room: Classroom 5 / Classroom 6. Full syllabus, weighted toward after the mid-sem (DC-AC, VSC, diode and thyristor rectifiers, Newton-Raphson).",
    topics: [
      { h: "Power electronics lectures (Prof. Das)" },
      { t: "L1 Introduction", link: N("AENL226", "PE-L1-introduction") },
      { t: "L2 Power switches", link: N("AENL226", "PE-L2-power-switches") },
      { t: "L3 Switch losses", link: N("AENL226", "PE-L3-switch-losses") },
      { t: "L4 DC-DC converters", link: N("AENL226", "L4-DC-DC-part1") },
      { t: "L5 DC-AC part 1 (post-mid)", link: N("AENL226", "L5-DC-AC-part1") },
      { t: "L6 DC-AC part 2 (post-mid)", link: N("AENL226", "L6-DC-AC-part2") },
      { t: "L7 DC-AC part 3 (post-mid)", link: N("AENL226", "L7-DC-AC-part3") },
      { t: "L8 Single-phase rectifiers (post-mid)", link: N("AENL226", "PE-L8-rectifier-single-phase") },
      { t: "L9 Three-phase rectifiers (post-mid)", link: N("AENL226", "PE-L9-rectifier-3phase") },
      { t: "L10 Thyristor rectifiers (post-mid)", link: N("AENL226", "PE-L10-thyristor-rectifier") },
      { h: "Power systems lectures (Prof. Verma)" },
      { t: "L1 Course overview", link: N("AENL226", "PS-L1-course-overview") },
      { t: "L2-3 System modelling", link: N("AENL226", "PS-L2-3-system-modelling") },
      { t: "L4 Per-unit", link: N("AENL226", "PS-L4-per-unit") },
      { t: "L5 Component models and bus types", link: N("AENL226", "PS-L5-component-models-bus-types") },
      { t: "L6-7 Power flow equations and Ybus", link: N("AENL226", "PS-L6-7-power-flow-ybus") },
      { t: "Notes to read with L6", link: N("AENL226", "PS-notes-with-L6") },
      { t: "Ybus formation", link: N("AENL226", "PS-ybus-formation") },
      { t: "Power flow notes: Newton-Raphson (post-mid)", link: N("AENL226", "PS-power-flow-notes") },
      { t: "Newton-Raphson data, 4-bus and 30-bus (post-mid)", link: N("AENL226", "T3-newton-raphson-data") },
      { h: "Tutorials and solutions" },
      { t: "T1 Per-unit: generator, transformer, line on a common base", link: N("AENL226", "T1-per-unit") },
      { t: "T1 solutions: per-unit", link: N("AENL226", "Tutorial-1-Sheet-solun") },
      { t: "T2 Ybus formation (shunts, 3-bus)", link: N("AENL226", "T2-ybus") },
      { t: "T2 branch data: 4-bus and 30-bus Ybus", link: N("AENL226", "T2-ybus-branch-data") },
      { t: "T2 solutions: Ybus formation", link: N("AENL226", "Tutorial-and-Solution-2") },
      { t: "T3 Power flow: Gauss-Seidel and Newton-Raphson", link: N("AENL226", "T3-power-flow") },
      { t: "T4 Complex power and phasor analysis", link: N("AENL226", "T4-complex-power") },
      { t: "T4 solutions: complex power and phasors", link: N("AENL226", "Tut-solution-complex-power-and-phasor-analysis") },
      { t: "T5 Power, energy, switching and conduction losses, thermal", link: N("AENL226", "T5-switch-losses-thermal") },
      { t: "T5 solutions: switching and conduction losses", link: N("AENL226", "Tut-sol-Switching-and-conduction-losses") },
      { t: "T6 Buck and boost: duty, ripple, critical load", link: N("AENL226", "T6-buck-boost") },
      { t: "T7 DC-AC: half-bridge and full-bridge inverters", link: N("AENL226", "Tutorial-sheet-7") },
      { t: "T7 solutions: half/full-bridge inverters", link: N("AENL226", "Tutorial-7-solutions") },
      { t: "T8 DC-AC: sinusoidal PWM, 1-phase and 3-phase inverters", link: N("AENL226", "Tutorial-Sheet8") },
      { t: "T9 Three-phase voltage source converter (grid-tied)", link: N("AENL226", "Tutorial-9-VSC") },
      { t: "T10 Diode rectifiers: THD and power factor", link: N("AENL226", "Tutorial-10-diode-rectifiers-THD-PF") },
      { t: "T11 AC-DC converters: nonlinear load, harmonics", link: N("AENL226", "Tutorial-11-AC-DC-converter") },
      { h: "Problem sheets" },
      { t: "Problem set 1: buck converter losses (MOSFET)", link: N("AENL226", "PE-problem-set-1") },
      { t: "Problem sheet 2: buck and boost basics", link: N("AENL226", "PE-problem-sheet-2") },
      { t: "Problem sheet 3: rectifiers", link: N("AENL226", "PE-problem-sheet-3") },
      { t: "Problem sheet 4: inverters, SPWM", link: N("AENL226", "PE-problem-sheet-4") },
      { h: "Past papers" },
      { t: "Minor 1 paper", link: N("AENL226", "Minor1") },
      { t: "Minor 1 solutions", link: N("AENL226", "Minor1-soln-power-elec") },
      { t: "Quiz 2 answers", link: N("AENL226", "Quiz2-answers") }
    ] },
  { code: "AHUL256", name: "Critical Thinking",
    date: "2026-12-23", report: "08:30", start: "09:00",
    note: "Room: Classroom 3 / Classroom 4. Portions not announced yet. The whole course is one deck.",
    topics: [
      { t: "Critical thinking slides (full deck)", link: CT(1) }
    ] }
];

// Blackboard course pages, same URLs as the course cards on the home page.
const EXAM_BB = {
  AENL226: "https://iida.blackboard.com/ultra/courses/_162_1/outline",
  AENL228: "https://iida.blackboard.com/ultra/courses/_163_1/outline",
  AHUL256: "https://iida.blackboard.com/ultra/courses/_182_1/outline",
  AHUL261: "https://iida.blackboard.com/ultra/courses/_183_1/outline",
  ASBL100: "https://iida.blackboard.com/ultra/courses/_190_1/outline"
};

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function tickKey(code, t) { return `exams:${code}:${t}`; }
function getTick(code, t) {
  try { return localStorage.getItem(tickKey(code, t)) === "1"; } catch (e) { return false; }
}
function setTick(code, t, on) {
  try { on ? localStorage.setItem(tickKey(code, t), "1") : localStorage.removeItem(tickKey(code, t)); } catch (e) {}
}

// Open/closed state per paper, "1"/"0". Unset means "open only if it is
// the next paper", so a fresh device lands on the paper that matters.
function openKey(code) { return `exams:open:${code}`; }
function getOpen(code) {
  try { return localStorage.getItem(openKey(code)); } catch (e) { return null; }
}
function setOpen(code, on) {
  try { localStorage.setItem(openKey(code), on ? "1" : "0"); } catch (e) {}
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}

// Ticked count plus the first unticked topic, which the card shows as
// "next" so you can pick up where you stopped without opening it.
// { h } entries are section headings, not tickable topics.
const tickables = (ex) => ex.topics.filter((tp) => !tp.h);

function progress(ex) {
  const ts = tickables(ex).map((tp) => (typeof tp === "string" ? tp : tp.t));
  const done = ts.filter((t) => getTick(ex.code, t));
  const next = ts.find((t) => !getTick(ex.code, t));
  return { n: done.length, total: ts.length, next };
}
function nextLabel(p) { return p.next ? `next · ${p.next}` : "all revised ✓"; }

function whenLabel(days) {
  if (days < 0) return "done";
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}

function renderExams() {
  const list = document.getElementById("ex-list");
  if (!list) return;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const rows = EXAMS.map((ex) => {
    const [y, m, d] = ex.date.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return { ex, date, days: Math.round((date - today) / 86400000) };
  });
  // Finished papers sink to the bottom; the rest stay in date order.
  rows.sort((a, b) => (a.days < 0) - (b.days < 0) || a.date - b.date);

  const next = rows.find((r) => r.days >= 0);

  list.innerHTML = rows.map(({ ex, date, days }) => {
    const clr = (typeof COURSE_COLORS !== "undefined" && COURSE_COLORS[ex.code]) || "var(--accent)";
    const items = ex.topics.map((tp) => (typeof tp === "string" ? { t: tp } : tp));
    const topics = items.filter((tp) => !tp.h);
    const prog = progress(ex);
    const ticked = prog.n;
    const early = Number(ex.report.slice(0, 2)) < 9;
    const saved = getOpen(ex.code);
    const open = saved === null ? next && next.ex === ex : saved === "1";
    const pct = topics.length ? Math.round((ticked / topics.length) * 100) : 0;

    const body = topics.length
      ? `<ul class="ex-topics">${items.map((tp) => tp.h ? `<li class="ex-h">${esc(tp.h)}</li>` : `
          <li><label>
            <input type="checkbox" data-code="${ex.code}" data-t="${esc(tp.t)}"${getTick(ex.code, tp.t) ? " checked" : ""}>
            <span>${esc(tp.t)}</span>
          </label>${tp.link ? `<a class="ex-open" href="${esc(tp.link)}" target="_blank" rel="noopener" aria-label="Open slides: ${esc(tp.t)}" title="Open slides">↗</a>` : ""}</li>`).join("")}
        </ul>`
      : ex.note ? "" : `<div class="ex-none">Portions not announced yet.</div>`;

    return `
      <details class="ex-row${days < 0 ? " done" : ""}${days === 0 ? " today" : ""}" style="--c:${clr}" data-code="${ex.code}"${open ? " open" : ""}>
        <summary class="ex-sum">
          <div class="ex-date">
            <div class="dow">${DOW[date.getDay()]}</div>
            <div class="day">${String(date.getDate()).padStart(2, "0")}</div>
            <div class="mon">${MON[date.getMonth()]}</div>
          </div>
          <div>
            <div class="ex-head">
              <span class="ex-code">${ex.code}</span>
              <span class="ex-name">${esc(ex.name)}</span>
              <span class="ex-when">${whenLabel(days)}</span>
            </div>
            ${topics.length ? `<div class="ex-prog"><span class="ex-bar"><i data-bar="${ex.code}" style="width:${pct}%"></i></span><span data-count="${ex.code}">${ticked}/${topics.length}</span></div>
            <div class="ex-next" data-next="${ex.code}">${esc(nextLabel(prog))}</div>` : ""}
          </div>
          <span class="ex-chev" aria-hidden="true">›</span>
        </summary>
        <div class="ex-body">
          <div class="ex-meta">
            <span>report <b>${ex.report}</b>${early ? ` <span class="ex-early">early</span>` : ""}</span>
            <span>starts <b>${ex.start}</b></span>
            ${EXAM_BB[ex.code] ? `<a href="${EXAM_BB[ex.code]}" target="_blank" rel="noopener">Blackboard ↗</a>` : ""}
            ${topics.length ? `<button class="ex-reset" type="button" data-reset="${ex.code}"${ticked ? "" : " hidden"}>reset ticks</button>` : ""}
          </div>
          ${ex.note ? `<div class="ex-note">${esc(ex.note)}</div>` : ""}
          ${body}
        </div>
      </details>`;
  }).join("");
}

function updateProgress(code) {
  const ex = EXAMS.find((x) => x.code === code);
  if (!ex) return;
  const p = progress(ex);
  const q = (attr) => document.querySelector(`[${attr}="${code}"]`);
  if (q("data-count")) q("data-count").textContent = `${p.n}/${p.total}`;
  if (q("data-bar")) q("data-bar").style.width = `${Math.round((p.n / p.total) * 100)}%`;
  if (q("data-next")) q("data-next").textContent = nextLabel(p);
  if (q("data-reset")) q("data-reset").hidden = p.n === 0;
}

document.addEventListener("change", (e) => {
  const box = e.target;
  if (!box.matches || !box.matches(".ex-topics input")) return;
  setTick(box.dataset.code, box.dataset.t, box.checked);
  updateProgress(box.dataset.code);
});

// Reset asks for a second tap instead of confirm(), which would block the
// page; the button reverts if the second tap does not come within 3 s.
document.addEventListener("click", (e) => {
  const btn = e.target.closest && e.target.closest(".ex-reset");
  if (!btn) return;
  const code = btn.dataset.reset;
  if (!btn.dataset.armed) {
    btn.dataset.armed = "1";
    btn.textContent = "tap again to clear";
    setTimeout(() => { delete btn.dataset.armed; btn.textContent = "reset ticks"; }, 3000);
    return;
  }
  const ex = EXAMS.find((x) => x.code === code);
  tickables(ex).forEach((tp) => setTick(code, typeof tp === "string" ? tp : tp.t, false));
  document.querySelectorAll(`.ex-topics input[data-code="${code}"]`).forEach((b) => { b.checked = false; });
  delete btn.dataset.armed;
  btn.textContent = "reset ticks";
  updateProgress(code);
});

// Remember taps on the summary, not "toggle": toggle also fires when
// renderExams inserts an open <details>, which would pin the auto-opened
// paper open forever. Keyboard Enter/Space on a summary also fires click.
document.addEventListener("click", (e) => {
  const sum = e.target.closest && e.target.closest("summary.ex-sum");
  if (!sum) return;
  const row = sum.parentElement;
  setOpen(row.dataset.code, !row.open);  // click runs before the flip
});

renderExams();
// Re-render on return so "tomorrow" turns into "today" without a reload.
document.addEventListener("visibilitychange", () => { if (!document.hidden) renderExams(); });
