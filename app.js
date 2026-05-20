/* ============================================================
   BLOOM — App
   ============================================================ */

const STORE_KEY = "bloom.v1";

const state = {
  name: "",
  dueDate: null,       // ISO date string
  currentWeek: 12,     // manual or derived
  startMode: "due",    // "due" or "week"
  kicks: { count: 0, startedAt: null },
  hydration: 0,
  journal: [],         // { id, date, week, mood, text }
  plan: {              // { sectionKey: { optionIds:[], custom: "" } } plus people/own
    selections: {},
    people: "",
    own: ""
  },
  bag: {},             // { itemIndex: true }
  contractions: []     // { start, end }
};

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch(e) { /* ignore */ }
}

function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

/* ============================================================
   UTILITIES
   ============================================================ */
function $(sel, root=document) { return root.querySelector(sel); }
function $$(sel, root=document) { return [...root.querySelectorAll(sel)]; }

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.hidden = true, 300);
  }, 1800);
}

function pad(n) { return n < 10 ? "0" + n : n; }

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function dueDateToWeek(dueIso) {
  if (!dueIso) return null;
  const due = new Date(dueIso);
  const now = new Date();
  // Pregnancy is 40 weeks. Conception is 280 days before due date.
  const lmp = new Date(due.getTime() - 280 * 86400000);
  const diff = (now - lmp) / 86400000;
  const week = Math.floor(diff / 7) + 1;
  return Math.max(1, Math.min(40, week));
}

function weekToDueDate(week) {
  // Estimate a due date from current week
  const daysIn = (week - 1) * 7;
  const daysToGo = 280 - daysIn;
  const due = new Date(Date.now() + daysToGo * 86400000);
  return due.toISOString().slice(0, 10);
}

function weeksRemaining() {
  return Math.max(0, 40 - state.currentWeek);
}

function currentTrimester() {
  return BLOOM.trimesterFor(state.currentWeek);
}

function trimesterDisplay() {
  const t = currentTrimester();
  return BLOOM.TRIMESTERS[t].name;
}

function greeting() {
  const hr = new Date().getHours();
  const part = hr < 5 ? "Good evening" : hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  return state.name ? `${part}, ${state.name}` : part;
}

/* ============================================================
   ONBOARDING
   ============================================================ */
function setupOnboarding() {
  const ob = $("#onboarding");
  const app = $("#app");
  const wkSel = $("#current-week-input");
  for (let i = 1; i <= 40; i++) {
    const o = document.createElement("option");
    o.value = i; o.textContent = `Week ${i}`;
    wkSel.appendChild(o);
  }

  $("#onboarding-start").addEventListener("click", () => {
    const due = $("#due-date").value;
    const wk = parseInt(wkSel.value, 10);
    const name = $("#name-input").value.trim();

    if (due) {
      state.dueDate = due;
      state.currentWeek = dueDateToWeek(due);
      state.startMode = "due";
    } else if (wk) {
      state.currentWeek = wk;
      state.dueDate = weekToDueDate(wk);
      state.startMode = "week";
    } else {
      toast("Pick a due date or current week");
      return;
    }
    state.name = name;
    save();

    ob.hidden = true;
    app.hidden = false;
    renderAll();
  });
}

function maybeShowOnboarding() {
  if (!state.dueDate) {
    $("#onboarding").hidden = false;
    $("#app").hidden = true;
  } else {
    // re-derive currentWeek from due date if that's the source of truth
    if (state.startMode === "due") {
      state.currentWeek = dueDateToWeek(state.dueDate);
    }
    $("#onboarding").hidden = true;
    $("#app").hidden = false;
  }
}

/* ============================================================
   BABY ILLUSTRATION (CSS / SVG)
   ============================================================ */
function babySvg(week) {
  // A simple stylised growth circle. Show baby motif by trimester.
  if (week <= 12) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="50" rx="22" ry="26" fill="#C77B57" opacity="0.9"/>
      <circle cx="50" cy="42" r="6" fill="#5A7A55" opacity="0.7"/>
    </svg>`;
  }
  if (week <= 27) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 22c-10 0-18 8-18 18 0 7 4 13 10 16-2 4-3 9-3 14 0 8 5 14 11 14s11-6 11-14c0-5-1-10-3-14 6-3 10-9 10-16 0-10-8-18-18-18z" fill="#5A7A55"/>
      <circle cx="46" cy="38" r="2" fill="#F5EFE6"/>
      <circle cx="54" cy="38" r="2" fill="#F5EFE6"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 18c-12 0-22 10-22 22 0 10 6 17 14 20-3 5-5 11-5 17 0 7 5 12 13 12s13-5 13-12c0-6-2-12-5-17 8-3 14-10 14-20 0-12-10-22-22-22z" fill="#5A7A55"/>
    <circle cx="45" cy="36" r="2.5" fill="#F5EFE6"/>
    <circle cx="55" cy="36" r="2.5" fill="#F5EFE6"/>
    <path d="M44 46 Q50 50 56 46" stroke="#F5EFE6" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ============================================================
   RENDER: WEEK / HOME
   ============================================================ */
function renderHome() {
  const wk = state.currentWeek;
  const info = BLOOM.WEEKS[wk - 1];

  $("#greeting").textContent = greeting();
  $("#week-number").textContent = wk;
  $("#trimester-label").textContent = `${capitalize(trimesterDisplay())}`;
  $("#weeks-to-go").innerHTML = `${weeksRemaining()} weeks to go · Due <span id="due-display">${formatDate(state.dueDate)}</span>`;
  $("#week-slider").value = wk;

  $("#baby-size").textContent = info.size;
  $("#baby-length").textContent = info.len;
  $("#baby-weight").textContent = info.wt;
  $("#baby-development").textContent = info.baby;
  $("#baby-illus").innerHTML = babySvg(wk);
  $("#mother-week").textContent = info.mother;
  $("#weekly-tip").textContent = info.tip;

  // kicks only after 28w
  $("#kicks-card").hidden = wk < 28;
  $("#kick-num").textContent = state.kicks.count;
  $("#kick-elapsed").textContent = state.kicks.startedAt
    ? `Counting since ${new Date(state.kicks.startedAt).toLocaleTimeString("en-GB", {hour:"2-digit", minute:"2-digit"})}`
    : "Tap when you feel a movement";

  renderHydration();
}

function renderHydration() {
  const wrap = $("#glasses-row");
  wrap.innerHTML = "";
  const today = new Date().toDateString();
  if (state.hydrationDay !== today) {
    state.hydration = 0;
    state.hydrationDay = today;
    save();
  }
  for (let i = 0; i < 10; i++) {
    const g = document.createElement("button");
    g.className = "glass" + (i < state.hydration ? " filled" : "");
    g.setAttribute("aria-label", `Glass ${i + 1}`);
    g.addEventListener("click", () => {
      state.hydration = (i < state.hydration) ? i : i + 1;
      save();
      renderHydration();
    });
    wrap.appendChild(g);
  }
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ============================================================
   RENDER: NUTRITION
   ============================================================ */
function renderNutrition() {
  const t = currentTrimester();
  $("#nutrition-trimester-label").textContent = BLOOM.TRIMESTERS[t].name;

  const keyWrap = $("#key-nutrients");
  keyWrap.innerHTML = "";
  BLOOM.NUTRIENTS[t].forEach(n => {
    const el = document.createElement("div");
    el.className = "nutrient";
    el.innerHTML = `
      <div class="nutrient-icon">${n.icon}</div>
      <div>
        <p class="nutrient-name">${n.name}</p>
        <p class="nutrient-foods">${n.foods}</p>
      </div>
    `;
    keyWrap.appendChild(el);
  });

  const eatWrap = $("#foods-eat");
  eatWrap.innerHTML = "";
  BLOOM.FOODS_EAT[t].forEach(f => {
    const el = document.createElement("div");
    el.className = "food";
    el.innerHTML = `<p class="food-name">${f.name}</p><p class="food-why">${f.why}</p>`;
    eatWrap.appendChild(el);
  });

  const avoidList = $("#foods-avoid");
  avoidList.innerHTML = "";
  BLOOM.FOODS_AVOID.forEach(f => {
    const li = document.createElement("li");
    li.textContent = f;
    avoidList.appendChild(li);
  });
}

/* ============================================================
   RENDER: BODY (SYMPTOMS / MOVEMENT)
   ============================================================ */
function renderBody() {
  const t = currentTrimester();
  $("#body-trimester-label").textContent = BLOOM.TRIMESTERS[t].name;

  const sWrap = $("#symptoms-list");
  sWrap.innerHTML = "";
  BLOOM.SYMPTOMS[t].forEach(s => {
    const el = document.createElement("div");
    el.className = "symptom";
    el.innerHTML = `<h4>${s.name}</h4><p>${s.note}</p>`;
    sWrap.appendChild(el);
  });

  const mEyebrow = $("#movement-eyebrow");
  if (t === "first") mEyebrow.textContent = "Gentle movement";
  else if (t === "second") mEyebrow.textContent = "Movement & strength";
  else mEyebrow.textContent = "Birth preparation";

  const mWrap = $("#movement-list");
  mWrap.innerHTML = "";
  BLOOM.MOVEMENT[t].forEach(m => {
    const el = document.createElement("div");
    el.className = "movement";
    el.innerHTML = `<h4>${m.name}</h4><p>${m.note}</p><span class="reps">${m.reps}</span>`;
    mWrap.appendChild(el);
  });
}

/* ============================================================
   RENDER: BIRTH
   ============================================================ */
function renderBirth() {
  const f = $("#birth-foods");
  f.innerHTML = "";
  BLOOM.BIRTH_FOODS.forEach(item => {
    const el = document.createElement("div");
    el.className = "food";
    el.innerHTML = `<p class="food-name">${item.name}</p><p class="food-why">${item.why}</p>`;
    f.appendChild(el);
  });

  const s = $("#birth-stretches");
  s.innerHTML = "";
  BLOOM.BIRTH_STRETCHES.forEach(item => {
    const el = document.createElement("div");
    el.className = "movement";
    el.innerHTML = `<h4>${item.name}</h4><p>${item.note}</p><span class="reps">${item.reps}</span>`;
    s.appendChild(el);
  });

  const bag = $("#hospital-bag");
  bag.innerHTML = "";
  BLOOM.HOSPITAL_BAG.forEach((item, i) => {
    const li = document.createElement("li");
    const checked = state.bag[i];
    if (checked) li.classList.add("checked");
    li.innerHTML = `<span class="check-label">${item}</span>`;
    li.addEventListener("click", () => {
      state.bag[i] = !state.bag[i];
      save();
      li.classList.toggle("checked");
    });
    bag.appendChild(li);
  });
}

/* ============================================================
   BIRTH PLAN MODAL
   ============================================================ */
function renderPlan() {
  const wrap = $("#plan-sections");
  wrap.innerHTML = "";
  BLOOM.PLAN_SECTIONS.forEach(section => {
    const el = document.createElement("section");
    el.className = "plan-section";
    el.innerHTML = `
      <h4>${section.title}</h4>
      <p class="intro">${section.intro}</p>
      <div class="options" data-section="${section.key}"></div>
    `;
    const optWrap = el.querySelector(".options");
    section.options.forEach(opt => {
      const selected = (state.plan.selections[section.key] || []).includes(opt.id);
      const o = document.createElement("label");
      o.className = "plan-option" + (opt.right ? " right" : "") + (selected ? " selected" : "");
      o.innerHTML = `
        <input type="checkbox" data-opt="${opt.id}" ${selected ? "checked" : ""} />
        <span class="option-text">${opt.text}</span>
      `;
      o.querySelector("input").addEventListener("change", e => {
        const sel = state.plan.selections[section.key] || [];
        if (e.target.checked) sel.push(opt.id);
        else { const i = sel.indexOf(opt.id); if (i >= 0) sel.splice(i, 1); }
        state.plan.selections[section.key] = sel;
        save();
        o.classList.toggle("selected", e.target.checked);
        renderPlanPreview();
      });
      optWrap.appendChild(o);
    });
    wrap.appendChild(el);
  });

  $("#plan-people").value = state.plan.people || "";
  $("#plan-own").value = state.plan.own || "";
  $("#plan-people").addEventListener("input", e => { state.plan.people = e.target.value; save(); renderPlanPreview(); });
  $("#plan-own").addEventListener("input", e => { state.plan.own = e.target.value; save(); renderPlanPreview(); });

  renderPlanPreview();
}

function renderPlanPreview() {
  const out = $("#plan-preview");
  let text = "";

  if (state.name) {
    text += `Birth plan for ${state.name}.\n\n`;
  } else {
    text += "My birth plan.\n\n";
  }

  if (state.plan.people && state.plan.people.trim()) {
    text += `Who is with me\n${state.plan.people.trim()}\n\n`;
  }

  BLOOM.PLAN_SECTIONS.forEach(section => {
    const ids = state.plan.selections[section.key] || [];
    if (!ids.length) return;
    const items = section.options.filter(o => ids.includes(o.id)).map(o => `· ${o.text}`).join("\n");
    if (items) text += `${section.title}\n${items}\n\n`;
  });

  if (state.plan.own && state.plan.own.trim()) {
    text += `In my own words\n${state.plan.own.trim()}\n\n`;
  }

  text += "Thank you for caring for me, and for my baby.";

  if (!Object.keys(state.plan.selections).length && !state.plan.own && !state.plan.people) {
    out.innerHTML = `<em style="color:#A89B8E">Choose what feels true for you — your plan will appear here.</em>`;
    return;
  }
  // Render with bold section headings
  out.innerHTML = text
    .split("\n")
    .map(line => {
      if (!line) return "";
      if (/^[A-Z]/.test(line) && line.length < 60 && !line.startsWith("·") && !line.endsWith(".")) {
        return `<span class="h">${line}</span>`;
      }
      return line.replace(/\n/g, "<br>");
    })
    .join("<br>");
}

/* ============================================================
   JOURNAL
   ============================================================ */
let selectedMood = null;

function renderJournal() {
  $("#entry-week-meta").textContent = state.currentWeek;
  $$(".mood").forEach(b => b.classList.remove("active"));
  selectedMood = null;
  $("#entry-text").value = "";

  const list = $("#entries-list");
  list.innerHTML = "";
  if (!state.journal.length) {
    list.innerHTML = `<p class="empty">No entries yet. Begin where you are.</p>`;
    return;
  }
  state.journal.slice().reverse().forEach(entry => {
    const el = document.createElement("article");
    el.className = "entry";
    el.innerHTML = `
      <div class="entry-head">
        <span class="entry-date">${formatDate(entry.date)}</span>
        <span class="entry-week-tag">Week ${entry.week}</span>
      </div>
      ${entry.mood ? `<span class="entry-mood">${entry.mood}</span>` : ""}
      <p class="entry-body">${escapeHtml(entry.text)}</p>
      <button class="entry-delete" aria-label="Delete entry">×</button>
    `;
    el.querySelector(".entry-delete").addEventListener("click", () => {
      if (confirm("Delete this entry?")) {
        state.journal = state.journal.filter(e => e.id !== entry.id);
        save();
        renderJournal();
      }
    });
    list.appendChild(el);
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

/* ============================================================
   CONTRACTIONS
   ============================================================ */
let contractionStart = null;
let contractionTick = null;

function renderContractions() {
  const list = $("#contraction-log");
  list.innerHTML = "";
  const recent = state.contractions.slice(-12).reverse();
  recent.forEach((c, i) => {
    const dur = c.end ? Math.round((c.end - c.start) / 1000) : null;
    const prev = recent[i + 1];
    const freq = prev ? Math.round((c.start - prev.start) / 1000) : null;
    const li = document.createElement("li");
    li.innerHTML = `<span>${state.contractions.length - i}</span><span><strong>${dur != null ? formatSec(dur) : "—"}</strong> long</span><span>${freq != null ? formatSec(freq) + " apart" : "—"}</span>`;
    list.appendChild(li);
  });

  // Latest stats
  const all = state.contractions.filter(c => c.end);
  if (all.length) {
    const last = all[all.length - 1];
    $("#last-duration").textContent = formatSec(Math.round((last.end - last.start) / 1000));
    if (all.length > 1) {
      const prev = all[all.length - 2];
      $("#last-frequency").textContent = formatSec(Math.round((last.start - prev.start) / 1000));
    } else {
      $("#last-frequency").textContent = "—";
    }
  } else {
    $("#last-duration").textContent = "—";
    $("#last-frequency").textContent = "—";
  }
}

function formatSec(s) {
  if (s < 60) return s + "s";
  return Math.floor(s / 60) + "m " + (s % 60) + "s";
}

/* ============================================================
   NAV
   ============================================================ */
function showView(name) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + name));
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  window.scrollTo(0, 0);
  // Re-render that view (data may have changed elsewhere)
  if (name === "home") renderHome();
  if (name === "nutrition") renderNutrition();
  if (name === "body") renderBody();
  if (name === "birth") renderBirth();
  if (name === "journal") renderJournal();
}

/* ============================================================
   SETTINGS MODAL
   ============================================================ */
function setupSettings() {
  const sel = $("#setting-week");
  for (let i = 1; i <= 40; i++) {
    const o = document.createElement("option");
    o.value = i; o.textContent = `Week ${i}`;
    sel.appendChild(o);
  }
  $("#settings-btn").addEventListener("click", () => {
    $("#setting-name").value = state.name || "";
    $("#setting-due").value = state.dueDate || "";
    $("#setting-week").value = state.currentWeek;
    $("#settings-modal").showModal();
  });
  $("#close-settings").addEventListener("click", () => $("#settings-modal").close());

  $("#setting-name").addEventListener("input", e => { state.name = e.target.value.trim(); save(); $("#greeting").textContent = greeting(); });
  $("#setting-due").addEventListener("change", e => {
    state.dueDate = e.target.value;
    state.startMode = "due";
    if (state.dueDate) {
      state.currentWeek = dueDateToWeek(state.dueDate);
      $("#setting-week").value = state.currentWeek;
    }
    save();
    renderAll();
  });
  $("#setting-week").addEventListener("change", e => {
    state.currentWeek = parseInt(e.target.value, 10);
    state.dueDate = weekToDueDate(state.currentWeek);
    state.startMode = "week";
    $("#setting-due").value = state.dueDate;
    save();
    renderAll();
  });

  $("#export-data").addEventListener("click", () => {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bloom-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
  });

  $("#reset-data").addEventListener("click", () => {
    if (confirm("Erase everything saved on this device?")) {
      localStorage.removeItem(STORE_KEY);
      location.reload();
    }
  });
}

/* ============================================================
   WIRING
   ============================================================ */
function renderAll() {
  renderHome();
  renderNutrition();
  renderBody();
  renderBirth();
  renderJournal();
  renderPlan();
  renderContractions();
}

function setup() {
  load();
  setupOnboarding();
  setupSettings();
  maybeShowOnboarding();

  // tabs
  $$(".tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));

  // week slider
  $("#week-slider").addEventListener("input", e => {
    state.currentWeek = parseInt(e.target.value, 10);
    state.dueDate = weekToDueDate(state.currentWeek);
    state.startMode = "week";
    save();
    renderAll();
  });
  $("#week-prev").addEventListener("click", () => {
    if (state.currentWeek > 1) {
      state.currentWeek--;
      state.dueDate = weekToDueDate(state.currentWeek);
      state.startMode = "week";
      save(); renderAll();
    }
  });
  $("#week-next").addEventListener("click", () => {
    if (state.currentWeek < 40) {
      state.currentWeek++;
      state.dueDate = weekToDueDate(state.currentWeek);
      state.startMode = "week";
      save(); renderAll();
    }
  });

  // kicks
  $("#kick-add").addEventListener("click", () => {
    if (!state.kicks.startedAt) state.kicks.startedAt = Date.now();
    state.kicks.count++;
    if (state.kicks.count >= 10) {
      toast("Ten movements counted.");
    }
    save();
    renderHome();
  });
  $("#kick-reset").addEventListener("click", () => {
    state.kicks = { count: 0, startedAt: null };
    save();
    renderHome();
  });

  // journal
  $$(".mood").forEach(b => b.addEventListener("click", () => {
    $$(".mood").forEach(o => o.classList.remove("active"));
    b.classList.add("active");
    selectedMood = b.dataset.mood;
  }));
  $("#save-entry").addEventListener("click", () => {
    const txt = $("#entry-text").value.trim();
    if (!txt && !selectedMood) { toast("Add a mood or a few words"); return; }
    state.journal.push({
      id: Date.now(),
      date: new Date().toISOString(),
      week: state.currentWeek,
      mood: selectedMood,
      text: txt
    });
    save();
    toast("Saved.");
    renderJournal();
  });

  // birth plan modal
  $("#open-plan").addEventListener("click", () => $("#plan-modal").showModal());
  $("#close-plan").addEventListener("click", () => $("#plan-modal").close());
  $("#copy-plan").addEventListener("click", () => {
    const text = $("#plan-preview").innerText;
    navigator.clipboard.writeText(text).then(() => toast("Copied to share"));
  });
  $("#print-plan").addEventListener("click", () => window.print());

  // contraction timer
  $("#timer-btn").addEventListener("click", () => {
    const btn = $("#timer-btn");
    if (!contractionStart) {
      contractionStart = Date.now();
      btn.textContent = "End contraction";
      btn.classList.add("running");
      contractionTick = setInterval(() => {
        const s = Math.floor((Date.now() - contractionStart) / 1000);
        btn.textContent = "End contraction (" + formatSec(s) + ")";
      }, 500);
    } else {
      const end = Date.now();
      clearInterval(contractionTick);
      state.contractions.push({ start: contractionStart, end });
      save();
      contractionStart = null;
      btn.textContent = "Start a contraction";
      btn.classList.remove("running");
      renderContractions();
    }
  });
  $("#timer-reset").addEventListener("click", () => {
    if (confirm("Clear all contractions logged?")) {
      state.contractions = [];
      save();
      renderContractions();
    }
  });

  if (state.dueDate) renderAll();

  // PWA: register service worker if available
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", setup);
