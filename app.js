// Daily Plate: shows the fixed day (plan.js) with its pictures (img/, spots.js),
// lets you tick off each item and glass of water, and builds a grocery list.
// Everything is saved in this browser only.
(() => {
  "use strict";

  const KEY = "daily-plate:v1";
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ------------------------------------------------------------ state
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  const state = Object.assign({ days: {}, people: 1, shopDays: 7 }, load());
  if (typeof state.days !== "object" || !state.days) state.days = {};
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: works, just not saved */ }
  }

  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  let view = today();

  function dayState(d) {
    const k = keyOf(d);
    if (!state.days[k]) state.days[k] = { ticks: {}, water: 0 };
    return state.days[k];
  }
  const peekDay = (d) => state.days[keyOf(d)] || { ticks: {}, water: 0 };
  function prune() { // keep the last 60 days
    const keep = keyOf(addDays(today(), -60));
    Object.keys(state.days).forEach((k) => { if (k < keep) delete state.days[k]; });
  }

  // ------------------------------------------------------------ plan helpers
  const defaultSide = (d) => (FISH_DAYS.includes(d.getDay()) ? "fish" : "chicken");
  const sideFor = (d) => peekDay(d).side || defaultSide(d);
  const sceneFor = (m, d) => (m.scene === "lunch" ? `lunch-${sideFor(d)}` : m.scene);
  const itemsOf = (m, d) => m.items.map((it) => (it.side ? SIDES[sideFor(d)] : it));
  const allItems = (d) => DAY.flatMap((m) => itemsOf(m, d).map((it) => ({ m, it })));
  const tickKey = (m, it) => `${m.id}.${it.id}`;

  function grams(name, amt, unit) {
    if (unit === "pcs" || unit === "scoop") return amt * (FOODS[name][6] || 0);
    if (unit === "tsp") return name === OIL ? amt * 5 : 0;
    return amt;
  }
  const zero = () => ({ kcal: 0, protein: 0, fibre: 0, fat: 0, sat: 0, oil: 0 });
  function nutrition(ings) {
    const n = zero();
    ings.forEach(([name, amt, unit]) => {
      const r = FOODS[name];
      const f = grams(name, amt, unit || "g") / 100;
      n.protein += r[1] * f; n.fibre += r[2] * f; n.fat += r[3] * f; n.sat += r[4] * f; n.kcal += r[5] * f;
      if (name === OIL) n.oil += amt;
    });
    return n;
  }
  const add = (a, b) => { Object.keys(a).forEach((k) => { a[k] += b[k]; }); return a; };
  const mealNut = (m, d) => itemsOf(m, d).reduce((acc, it) => add(acc, nutrition(it.ings)), zero());
  const dayNut = (d) => DAY.reduce((acc, m) => add(acc, mealNut(m, d)), zero());

  const r0 = (x) => Math.round(x).toLocaleString("en-IN");
  function tsp(x) { // 3.5 -> "3½"
    let w = Math.floor(x + 1e-9);
    const f = x - w;
    let s = "";
    if (f >= 0.875) w += 1;
    else if (f >= 0.625) s = "¾";
    else if (f >= 0.375) s = "½";
    else if (f >= 0.125) s = "¼";
    return (w ? String(w) : "") + s || "0";
  }

  // A round close-up of one dish, cut from its meal picture. Percentages,
  // so it fits any size of circle.
  function crop(scene, spot) {
    const sc = window.SPOTS && SPOTS[scene];
    const p = sc && sc[spot];
    if (!p) return "";
    const [x, y, r] = p;
    const a = 1 / (2 * r);                  // picture width / circle width
    const b = sc.h / (2 * r * sc.w);        // picture height / circle height
    const px = ((0.5 - x * a) / (1 - a)) * 100;
    const py = ((0.5 - y * b) / (1 - b)) * 100;
    return `background-image:url(img/${scene}.webp);background-size:${(a * 100).toFixed(2)}% ${(b * 100).toFixed(2)}%;` +
      `background-position:${px.toFixed(2)}% ${py.toFixed(2)}%`;
  }

  function minutesOf(time) {
    const m = /(\d+):(\d+)\s*(am|pm)/i.exec(time);
    let h = +m[1] % 12;
    if (m[3].toLowerCase() === "pm") h += 12;
    return h * 60 + +m[2];
  }
  // The moment that is due now or next (today only).
  function nextMoment() {
    if (keyOf(view) !== keyOf(today())) return null;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const t = peekDay(view).ticks;
    return DAY.find((m) => minutesOf(m.time) + 45 >= mins && !itemsOf(m, view).every((it) => t[tickKey(m, it)])) || null;
  }

  // ------------------------------------------------------------ header
  const SHORT = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };
  function renderHero() {
    const n = dayNut(view);
    $("#trio").innerHTML = Object.keys(SHORT).map((id) => {
      const m = DAY.find((x) => x.id === id);
      const scene = sceneFor(m, view);
      return `<a class="trio-plate" href="#m-${id}">
        <span class="trio-img" role="img" aria-label="${esc(m.title)} plate" style="${crop(scene, "plate")}"></span>
        <span class="trio-label"><b>${SHORT[id]}</b>${esc(m.time)}</span></a>`;
    }).join("");
    $("#hero-stats").innerHTML = [
      [r0(n.kcal), "kcal"], [`${r0(n.protein)} g`, "protein"], [`${r0(n.fibre)} g`, "fibre"], [`${tsp(n.oil)} tsp`, "oil"],
    ].map(([v, l]) => `<span><b>${v}</b>${l}</span>`).join("");
  }

  // ------------------------------------------------------------ day bar
  function progressOf(d) {
    const t = peekDay(d).ticks;
    const items = allItems(d);
    return { done: items.filter(({ m, it }) => t[tickKey(m, it)]).length, total: items.length };
  }

  function renderDaybar() {
    const t0 = today();
    const wd = (d, w) => d.toLocaleDateString("en-IN", { weekday: w });
    $("#day-title").textContent = keyOf(view) === keyOf(t0) ? "Today" : wd(view, "long");
    $("#day-date").textContent = view.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    const strip = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(t0, -i);
      const { done, total } = progressOf(d);
      const sel = keyOf(d) === keyOf(view);
      strip.push(`<button class="wk${sel ? " sel" : ""}" data-day="${keyOf(d)}" aria-pressed="${sel}"
        aria-label="${esc(d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }))}: ${done} of ${total} done">
        <span class="wk-d">${esc(wd(d, "short").slice(0, 2))}</span>
        <span class="wk-ring" style="--p:${Math.round((done / total) * 100)}"><span>${d.getDate()}</span></span></button>`);
    }
    $("#week").innerHTML = strip.join("");
    const { done, total } = progressOf(view);
    $("#done-count").textContent = `${done} of ${total}`;
    $("#done-bar").style.width = `${Math.round((done / total) * 100)}%`;
    renderWater();
  }

  function renderWater() {
    const n = peekDay(view).water || 0;
    const glasses = [];
    for (let i = 1; i <= TARGETS.waterGlasses; i++) {
      glasses.push(`<button class="glass${i <= n ? " full" : ""}" data-glass="${i}" aria-label="Glass ${i}" aria-pressed="${i <= n}">
        <svg viewBox="0 0 24 32" aria-hidden="true"><path class="g-fill" d="M5.7 12h12.6l-1.4 16a2 2 0 0 1-2 1.8H9.1a2 2 0 0 1-2-1.8z"/>
        <path class="g-line" d="M4 3h16l-2.3 25.3A2 2 0 0 1 15.7 30H8.3a2 2 0 0 1-2-1.7z"/></svg></button>`);
    }
    $("#water").innerHTML = glasses.join("");
    const litres = +(n * 0.25).toFixed(2);
    $("#water-count").textContent = `${n} of ${TARGETS.waterGlasses} glasses · ${litres} of ${TARGETS.waterGlasses * 0.25} L`;
  }

  // ------------------------------------------------------------ meals
  // The meal's own numbers: big figures for the main meals, one line for the small ones.
  function mealNumbers(m, n) {
    if (m.small) {
      if (n.kcal < 1) return "";
      return `<p class="meal-nut">${r0(n.kcal)} kcal · ${r0(n.protein)} g protein · ${r0(n.fibre)} g fibre</p>`;
    }
    const figs = [[r0(n.kcal), "kcal"], [`${r0(n.protein)} g`, "protein"], [`${r0(n.fibre)} g`, "fibre"]];
    if (n.oil > 0) figs.push([`${tsp(n.oil)} tsp`, "oil"]);
    return `<div class="meal-figs">${figs.map(([v, l]) => `<span><b>${v}</b>${l}</span>`).join("")}</div>`;
  }

  function renderMeals() {
    const t = peekDay(view).ticks;
    const next = nextMoment();
    const side = sideFor(view);
    $("#meals").innerHTML = DAY.map((m) => {
      const scene = sceneFor(m, view);
      const items = itemsOf(m, view);
      const done = items.filter((it) => t[tickKey(m, it)]).length;
      const isNext = next && next.id === m.id;
      const [, hh, ap] = /^(\S+)\s+(\S+)$/.exec(m.time);
      const rows = items.map((it) => {
        const on = !!t[tickKey(m, it)];
        return `<li><button class="item${on ? " on" : ""}" data-tick="${tickKey(m, it)}" aria-pressed="${on}">
          <span class="thumb" style="${crop(scene, it.spot)}"></span>
          <span class="item-txt"><b>${esc(it.name)}</b><small>${esc(it.portion)}</small></span>
          <span class="tick" aria-hidden="true"></span></button></li>`;
      }).join("");
      const sideCtl = m.side ? `
        <div class="side-pick" role="group" aria-label="Grilled side for this day">
          <span>Grilled side</span>
          ${["chicken", "fish"].map((s) => `<button type="button" data-side="${s}" aria-pressed="${s === side}">${s === "chicken" ? "Chicken" : "Fish"}</button>`).join("")}
          <small>Fish on Monday, Wednesday and Friday</small>
        </div>` : "";
      const how = items.map((it) => `<div class="how-dish"><h4>${esc(it.name)}</h4><ol>${it.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>`).join("");
      const names = items.map((it) => it.name.toLowerCase()).join(", ");
      const kind = m.small ? " small" : items.length > 6 ? " long" : "";
      return `<article class="meal${kind}${isNext ? " next" : ""}" id="m-${m.id}">
        <div class="when"><span class="hh">${esc(hh)}</span><span class="ap">${esc(ap)}</span></div>
        <div class="card">
          <figure class="plate">
            <img src="img/${scene}.webp" width="${m.small ? 720 : 1200}" height="${m.small ? 540 : 900}" alt="${esc(m.title)}: ${esc(names)}"${m.id === "morning" ? "" : ' loading="lazy"'} decoding="async">
          </figure>
          <div class="meal-top">
            <header class="meal-head">
              <h3>${esc(m.title)}${isNext ? '<span class="up-next">Up next</span>' : ""}</h3>
              <span class="meal-done" aria-label="${done} of ${items.length} done">${done}/${items.length}</span>
            </header>
            <p class="meal-lede">${esc(m.lede)}</p>
            ${sideCtl}
            ${mealNumbers(m, mealNut(m, view))}
          </div>
          <ul class="items">${rows}</ul>
          <details class="how"><summary>How to make</summary>${how}</details>
        </div>
      </article>`;
    }).join("");
  }

  // ------------------------------------------------------------ totals
  function bar(label, value, note, v, goal, kind) {
    const max = Math.max(v, goal) * 1.12;
    const cls = kind === "min" ? (v >= goal ? "" : " warn") : (v <= goal ? "" : " over");
    return `<div class="bar-row">
      <span class="bar-label">${label}</span>
      <span class="bar-track" aria-hidden="true"><span class="bar-fill${cls}" style="width:${((v / max) * 100).toFixed(1)}%"></span>
        <span class="bar-mark" style="left:${((goal / max) * 100).toFixed(1)}%"></span></span>
      <span class="bar-val">${value}</span>
      <span class="bar-note">${note}</span>
    </div>`;
  }

  function renderTotals() {
    const n = dayNut(view);
    const satLimit = (n.kcal * TARGETS.satPct) / 100 / 9;
    const good = n.fat - n.sat;
    $("#bars").innerHTML = [
      bar("Protein", `${r0(n.protein)} g`, `Goal ${TARGETS.protein} g a day`, n.protein, TARGETS.protein, "min"),
      bar("Fibre", `${r0(n.fibre)} g`, `At least ${TARGETS.fibre} g; this plan has about twice that, with isabgol`, n.fibre, TARGETS.fibre, "min"),
      bar("Calories", r0(n.kcal), `Under ${r0(TARGETS.kcal)} for steady fat loss`, n.kcal, TARGETS.kcal, "max"),
      bar("Saturated fat", `${r0(n.sat)} g`, `Limit ${r0(satLimit)} g, ${TARGETS.satPct}% of calories, for the heart`, n.sat, satLimit, "max"),
      bar("Cooking oil", `${tsp(n.oil)} tsp`, `Limit ${TARGETS.oilTsp} tsp for the whole day, measured per dish`, n.oil, TARGETS.oilTsp, "max"),
      `<div class="bar-row"><span class="bar-label">Good fats</span>
        <span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${((good / n.fat) * 100).toFixed(1)}%"></span></span>
        <span class="bar-val">${r0(good)} g</span>
        <span class="bar-note">${Math.round((good / n.fat) * 100)}% of the ${r0(n.fat)} g fat is unsaturated: nuts, seeds, avocado, fish and omega-3</span></div>`,
    ].join("");
    $("#per-meal").innerHTML = `<caption>Meal by meal</caption>
      <thead><tr><th>Meal</th><th>Time</th><th>kcal</th><th>Protein</th><th>Fibre</th></tr></thead><tbody>` +
      DAY.map((m) => {
        const x = mealNut(m, view);
        return `<tr><td>${esc(m.title)}</td><td>${esc(m.time)}</td><td>${r0(x.kcal)}</td><td>${r0(x.protein)} g</td><td>${r0(x.fibre)} g</td></tr>`;
      }).join("") +
      `</tbody><tfoot><tr><td>Whole day</td><td></td><td>${r0(n.kcal)}</td><td>${r0(n.protein)} g</td><td>${r0(n.fibre)} g</td></tr></tfoot>`;
  }

  // ------------------------------------------------------------ groceries
  const GROUPS = ["Vegetables", "Fruit", "Dairy & eggs", "Chicken & fish", "Dal & grains", "Nuts & seeds", "Supplements", "Oil", "Spices"];

  function shopping() {
    const tot = {}; // name -> {amt, unit, group, days}
    for (let i = 0; i < state.shopDays; i++) {
      const d = addDays(today(), i);
      DAY.forEach((m) => itemsOf(m, d).forEach((it) => it.ings.forEach(([name, amt, unit]) => {
        const group = FOODS[name][0];
        let n = name, a = amt, u = unit || "g";
        if (BUY_AS[name]) { const [bn, k, bu] = BUY_AS[name]; n = bn; a = amt * k; u = bu; }
        if (name === OIL) { u = "ml"; a = amt * 5; }
        if (group === "Spices") { u = "pack"; a = 0; }
        const e = tot[n] || (tot[n] = { amt: 0, unit: u, group, days: new Set() });
        e.amt += a * state.people;
        e.days.add(i);
      })));
    }
    return tot;
  }

  function fmtAmt(e) {
    const a = e.amt;
    if (e.unit === "pack") return "";
    if (e.unit === "pcs") return `${Math.ceil(a - 1e-9)}`;
    if (e.unit === "scoop") return `${Math.ceil(a - 1e-9)} scoops`;
    // Round up, so the list never comes up short.
    const step = a >= 200 ? 50 : a >= 50 ? 10 : 5;
    const r = Math.max(step, Math.ceil(a / step - 1e-9) * step);
    if (r >= 1000) return `${(Math.ceil(a / 100 - 1e-9) / 10).toLocaleString("en-IN")} ${e.unit === "g" ? "kg" : "L"}`;
    return `${r} ${e.unit}`;
  }
  const label = (name, e) => (e.group === "Chicken & fish" && e.days.size < state.shopDays
    ? `${name}, for ${e.days.size} day${e.days.size > 1 ? "s" : ""}` : name);
  const groupRows = (tot, g) => Object.entries(tot)
    .filter(([, e]) => e.group === g && (e.amt > 0 || e.unit === "pack"))
    .sort(([a], [b]) => a.localeCompare(b));

  function renderShop() {
    const tot = shopping();
    $("#shop-people").textContent = `${state.people} ${state.people > 1 ? "people" : "person"}`;
    $("#shop-days").value = String(state.shopDays);
    $("#shop-list").innerHTML = GROUPS.map((g) => {
      const rows = groupRows(tot, g);
      if (!rows.length) return "";
      if (g === "Spices") return `<section class="shop-group"><h4>Spices and tea to keep stocked</h4><p class="pantry">${rows.map(([n]) => esc(n)).join(", ")}</p></section>`;
      return `<section class="shop-group"><h4>${esc(g)}</h4><ul>${rows.map(([n, e]) => `<li><span>${esc(label(n, e))}</span> <b>${fmtAmt(e)}</b></li>`).join("")}</ul></section>`;
    }).join("");
  }

  function shopText() {
    const tot = shopping();
    const lines = [`Groceries for ${state.shopDays} days, ${state.people} ${state.people > 1 ? "people" : "person"}`];
    GROUPS.forEach((g) => {
      const rows = groupRows(tot, g);
      if (!rows.length) return;
      lines.push("", g === "Spices" ? "Spices and tea to keep stocked" : g);
      rows.forEach(([n, e]) => lines.push(g === "Spices" ? `- ${n}` : `- ${label(n, e)}: ${fmtAmt(e)}`));
    });
    return lines.join("\n");
  }

  // ------------------------------------------------------------ why
  function renderWhy() {
    $("#why").innerHTML = WHY.map((w) => `<div class="why-card"><h3>${esc(w.title)}</h3><ul>${w.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("");
  }

  // ------------------------------------------------------------ wiring
  function renderAll() {
    renderHero();
    renderDaybar();
    renderMeals();
    renderTotals();
    renderShop();
  }

  document.addEventListener("click", (e) => {
    const tick = e.target.closest("[data-tick]");
    if (tick) {
      const ds = dayState(view);
      const k = tick.dataset.tick;
      if (ds.ticks[k]) delete ds.ticks[k]; else ds.ticks[k] = Date.now();
      save();
      const on = !!ds.ticks[k];
      tick.classList.toggle("on", on);
      tick.setAttribute("aria-pressed", String(on));
      const art = tick.closest(".meal");
      const m = DAY.find((x) => `m-${x.id}` === art.id);
      const items = itemsOf(m, view);
      const done = items.filter((it) => ds.ticks[tickKey(m, it)]).length;
      const badge = $(".meal-done", art);
      badge.textContent = `${done}/${items.length}`;
      badge.setAttribute("aria-label", `${done} of ${items.length} done`);
      renderDaybar();
      return;
    }
    const wk = e.target.closest("[data-day]");
    if (wk) {
      const [y, mo, d] = wk.dataset.day.split("-").map(Number);
      view = new Date(y, mo - 1, d);
      renderAll();
      const again = $(`[data-day="${wk.dataset.day}"]`);
      if (again) again.focus();
      return;
    }
    const g = e.target.closest("[data-glass]");
    if (g) {
      const ds = dayState(view);
      const i = +g.dataset.glass;
      ds.water = ds.water === i ? i - 1 : i;
      save();
      renderWater();
      const again = $(`[data-glass="${i}"]`);
      if (again) again.focus();
      return;
    }
    const sd = e.target.closest("[data-side]");
    if (sd) {
      const ds = dayState(view);
      const s = sd.dataset.side;
      if (s === defaultSide(view)) delete ds.side; else ds.side = s;
      save();
      renderAll();
      const again = $(`#m-lunch [data-side="${s}"]`);
      if (again) again.focus();
      return;
    }
    const step = e.target.closest("[data-people]");
    if (step) {
      state.people = Math.min(6, Math.max(1, state.people + +step.dataset.people));
      save();
      renderShop();
      return;
    }
    if (e.target.closest("#copy-list")) {
      const text = shopText();
      const b = $("#copy-list");
      const done = (ok) => {
        b.textContent = ok ? "Copied" : "Copy it from the box below";
        if (!ok) { const ta = $("#copy-fallback"); ta.hidden = false; ta.value = text; ta.focus(); ta.select(); }
        setTimeout(() => { b.textContent = "Copy list"; }, 2500);
      };
      try {
        navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
      } catch (err) { done(false); }
    }
  });

  $("#shop-days").addEventListener("change", (e) => {
    state.shopDays = +e.target.value || 7;
    save();
    renderShop();
  });

  // Install button (Android and desktop Chrome). iPhone: Share, then Add to Home Screen.
  let installEvt = null;
  const ib = $("#install");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installEvt = e;
    if (ib) ib.hidden = false;
  });
  if (ib) ib.addEventListener("click", async () => {
    if (!installEvt) return;
    installEvt.prompt();
    await installEvt.userChoice.catch(() => null);
    installEvt = null;
    ib.hidden = true;
  });

  // If the app stays open past midnight, move on to the new day when it is shown again.
  let shownDay = keyOf(today());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    const now = keyOf(today());
    if (now !== shownDay) {
      if (keyOf(view) === shownDay) view = today();
      shownDay = now;
      renderAll();
    }
  });

  prune();
  save();
  renderWhy();
  renderAll();
})();
