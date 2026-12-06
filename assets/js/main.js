/* ============================================================
   MAIN.JS — portfolio interactions. Content lives in data.js.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TYPE_LABEL = { education: "study", work: "work", project: "project", travel: "travel", award: "win" };

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const burger = $("#nav-burger");
  const navLinks = $("#nav-links");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  $$("#nav-links a").forEach(a =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Active section highlight
  const sections = $$("section[id], header[id]");
  const linkFor = (id) => $(`#nav-links a[href="#${id}"]`);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && linkFor(e.target.id)) {
        $$("#nav-links a").forEach(a => a.classList.remove("active"));
        linkFor(e.target.id).classList.add("active");
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach(s => sectionObserver.observe(s));

  /* ---------- hero: rotating words ---------- */
  (function heroWords() {
    const el = $("#hero-rotate-word");
    if (!el) return;
    const words = DATA.hero.words;
    if (reduceMotion) { el.textContent = words[0]; return; }
    let wi = 0;
    function type(word, i) {
      el.textContent = word.slice(0, i);
      if (i < word.length) setTimeout(() => type(word, i + 1), 55);
      else setTimeout(() => erase(word, word.length), 1900);
    }
    function erase(word, i) {
      el.textContent = word.slice(0, i);
      if (i > 0) setTimeout(() => erase(word, i - 1), 28);
      else { wi = (wi + 1) % words.length; setTimeout(() => type(words[wi], 0), 260); }
    }
    type(words[0], 0);
  })();

  /* ---------- reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revealObserver.observe(el));

  /* ---------- stats ---------- */
  (function renderStats() {
    const grid = $("#stats");
    if (!grid) return;
    DATA.stats.forEach((s, i) => {
      const d = document.createElement("div");
      d.className = "stat reveal";
      d.dataset.delay = String(i % 4);
      d.innerHTML = `<div class="value">${s.value}</div><div class="label">${s.label}</div>`;
      grid.appendChild(d);
      revealObserver.observe(d);
    });
  })();

  /* ---------- timeline + map ---------- */
  const timelineEl = $("#timeline");
  const mapStatus = $("#map-status");
  let map = null, markers = {}, routeLines = [];
  let playing = false, playTimer = null;

  const events = [...DATA.timeline].sort((a, b) => a.dateISO.localeCompare(b.dateISO));
  const eventsById = Object.fromEntries(events.map(e => [e.id, e]));

  function initMap() {
    const mapEl = $("#map");
    if (!mapEl) return;
    if (typeof L === "undefined") {
      mapEl.innerHTML = `<div class="map-fallback">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>
        <div><strong>The interactive map needs Leaflet + map tiles.</strong><br>Open this page with an internet connection to see the journey plotted.</div>
      </div>`;
      return;
    }
    map = L.map(mapEl, { zoomControl: true, attributionControl: true, scrollWheelZoom: false, worldCopyJump: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd", maxZoom: 19
    }).addTo(map);
    map.on("click", () => stopPlay());
  }

  function markerIcon(type, isStop) {
    return L.divIcon({
      className: "",
      html: `<div class="ev-dot t-${type}${isStop ? " stop" : ""}" data-type="${type}"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });
  }

  function popupHtml(ev) {
    return `<div class="pop-date">${ev.date}</div><div class="pop-title">${ev.title}</div><div class="pop-place">${ev.place}</div>`;
  }

  function drawEvents() {
    if (!map) return;
    const all = [];
    events.forEach(ev => {
      if (ev.path) {
        const line = L.polyline(ev.path, {
          color: "#2dd4bf", weight: 2.2, opacity: 0.75,
          dashArray: "6 8", lineCap: "round"
        }).addTo(map);
        routeLines.push(line);
        ev.path.forEach((c, idx) => {
          if (idx === 0) return; // start = the event marker itself
          const stop = L.marker(c, {
            icon: markerIcon(ev.type, true),
            keyboard: false,
            title: ev.title
          }).addTo(map);
          stop.bindPopup(`<div class="pop-date">${ev.date} · stop ${idx + 1}/${ev.path.length - 1}</div><div class="pop-title">${ev.title}</div><div class="pop-place">en route</div>`);
          markers[ev.id + "-stop" + idx] = stop;
          all.push(c);
        });
        all.push(...ev.path);
      }
      if (ev.coords) {
        const m = L.marker(ev.coords, { icon: markerIcon(ev.type, false), title: ev.title }).addTo(map);
        m.bindPopup(popupHtml(ev));
        m.on("click", () => { stopPlay(); selectEvent(ev.id, { fromMap: true }); });
        markers[ev.id] = m;
        all.push(ev.coords);
      }
    });
    if (all.length) map.fitBounds(L.latLngBounds(all).pad(0.18));
  }

  function renderTimeline() {
    events.forEach((ev, i) => {
      const li = document.createElement("div");
      li.className = `event t-${ev.type}${ev.highlight ? " highlight" : ""}`;
      li.dataset.id = ev.id;
      li.dataset.type = ev.type;
      li.style.animationDelay = `${Math.min(i * 40, 400)}ms`;
      li.innerHTML = `
        <span class="node"></span>
        <div class="meta">
          <span class="date">${ev.date}</span>
          <span class="type-badge">${TYPE_LABEL[ev.type] || ev.type}</span>
        </div>
        <h3>${ev.title}</h3>
        <div class="place">${ev.place}</div>
        <div class="desc">${ev.desc}</div>`;
      li.addEventListener("click", () => { stopPlay(); selectEvent(ev.id); });
      timelineEl.appendChild(li);
    });
  }

  function selectEvent(id, { fromMap = false } = {}) {
    const ev = eventsById[id];
    if (!ev) return;
    $$(".event").forEach(el => el.classList.toggle("active", el.dataset.id === id));
    Object.entries(markers).forEach(([mid, m]) => {
      const el = m.getElement()?.querySelector(".ev-dot");
      if (el) el.classList.toggle("selected", mid === id);
    });
    if (map) {
      if (ev.path) {
        map.flyToBounds(L.latLngBounds(ev.path).pad(0.25), { duration: 1.4 });
      } else if (ev.coords) {
        map.flyTo(ev.coords, ev.zoom || 11, { duration: 1.4 });
      }
      const mk = markers[id];
      if (mk && !fromMap) mk.openPopup();
    }
    if (mapStatus) mapStatus.innerHTML = `<strong>${ev.date}</strong> — ${ev.title}`;
    if (!fromMap) {
      const el = $(`.event[data-id="${id}"]`);
      el?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  /* filters */
  function applyFilter(type) {
    const showAll = type === "all";
    $$(".event").forEach(el => {
      el.style.display = (showAll || el.dataset.type === type) ? "" : "none";
    });
    Object.entries(markers).forEach(([mid, m]) => {
      const ev = eventsById[mid.split("-stop")[0]];
      if (!ev) return;
      const show = showAll || ev.type === type;
      if (show && !map.hasLayer(m)) map.addLayer(m);
      if (!show && map.hasLayer(m)) map.removeLayer(m);
    });
    routeLines.forEach(l => {
      const show = showAll || type === "travel";
      if (show && !map.hasLayer(l)) map.addLayer(l);
      if (!show && map.hasLayer(l)) map.removeLayer(l);
    });
    $$(".chip[data-type]").forEach(c => c.classList.toggle("active", c.dataset.type === type));
  }

  (function initFilters() {
    const wrap = $("#journey-filters");
    if (!wrap) return;
    const counts = {};
    events.forEach(e => counts[e.type] = (counts[e.type] || 0) + 1);
    const types = ["all", ...Object.keys(counts)];
    types.forEach(t => {
      const chip = document.createElement("button");
      chip.className = `chip${t === "all" ? " active" : ""}`;
      chip.dataset.type = t;
      const label = t === "all" ? "all" : TYPE_LABEL[t] || t;
      chip.innerHTML = t === "all"
        ? `all · ${events.length}`
        : `<span class="dot t-${t}"></span>${label} · ${counts[t]}`;
      chip.addEventListener("click", () => { stopPlay(); applyFilter(t); });
      wrap.appendChild(chip);
    });
  })();

  /* play through the journey */
  const playBtn = $("#play-journey");
  function stopPlay() {
    playing = false;
    if (playTimer) { clearTimeout(playTimer); playTimer = null; }
    if (playBtn) {
      playBtn.innerHTML = playBtn.dataset.icon + " Play the journey";
      playBtn.setAttribute("aria-label", "Play through the timeline on the map");
    }
  }
  if (playBtn) {
    playBtn.dataset.icon = playBtn.innerHTML.trim();
    playBtn.addEventListener("click", () => {
      if (playing) { stopPlay(); return; }
      const visible = events.filter(e => {
        const el = $(`.event[data-id="${e.id}"]`);
        return el && el.style.display !== "none";
      });
      if (!visible.length) return;
      playing = true;
      playBtn.innerHTML = playBtn.dataset.icon + " Stop";
      let i = 0;
      const step = () => {
        if (!playing) return;
        selectEvent(visible[i].id);
        i++;
        if (i < visible.length) playTimer = setTimeout(step, 4200);
        else stopPlay();
      };
      step();
    });
  }

  /* ---------- business tabs ---------- */
  (function initShots() {
    const frame = $("#qb-shot-frame");
    if (!frame) return;
    const tabs = $("#shot-tabs");
    const url = $("#shot-url");
    const img = $("#shot-img");
    const cap = $("#shot-cap");
    DATA.business.images.forEach((shot, i) => {
      const b = document.createElement("button");
      b.className = `shot-tab${i === 0 ? " active" : ""}`;
      b.textContent = shot.caption;
      b.addEventListener("click", () => {
        $$(".shot-tab", tabs).forEach(t => t.classList.remove("active"));
        b.classList.add("active");
        img.src = shot.src;
        img.alt = shot.alt;
        cap.textContent = shot.caption;
        url.textContent = "shopee.sg/qualitybuilds";
      });
      tabs.appendChild(b);
    });
    const first = DATA.business.images[0];
    if (first) { img.src = first.src; img.alt = first.alt; cap.textContent = first.caption; }
    url.textContent = "shopee.sg/qualitybuilds";
  })();

  /* ---------- certificates gallery ---------- */
  (function initCerts() {
    const strip = $("#cert-strip");
    const lightbox = $("#lightbox");
    if (!strip || !lightbox) return;
    let current = 0;
    const lbImg = $("#lb-img"), lbCap = $("#lb-cap");

    function renderStrip() {
      DATA.certificates.forEach((c, i) => {
        const btn = document.createElement("button");
        btn.className = "cert";
        btn.setAttribute("aria-label", `Open ${c.title}`);
        btn.innerHTML = `<img src="${c.src}" alt="${c.title}" loading="lazy">`;
        btn.addEventListener("click", () => openLb(i));
        strip.appendChild(btn);
      });
    }
    function openLb(i) {
      current = i;
      const c = DATA.certificates[i];
      lbImg.src = c.src;
      lbImg.alt = c.title;
      lbCap.textContent = `${c.title} — ${i + 1} / ${DATA.certificates.length}`;
      lightbox.classList.add("open");
      $("#lb-close").focus();
    }
    function closeLb() { lightbox.classList.remove("open"); }
    function move(d) { openLb((current + d + DATA.certificates.length) % DATA.certificates.length); }

    $("#lb-close").addEventListener("click", closeLb);
    $("#lb-prev").addEventListener("click", () => move(-1));
    $("#lb-next").addEventListener("click", () => move(1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
    renderStrip();
  })();

  /* ---------- footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- easter egg: Konami code → snowball weather ---------- */
  (function konami() {
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let pos = 0;
    document.addEventListener("keydown", (e) => {
      pos = (e.key === seq[pos] || e.key.toLowerCase() === seq[pos]) ? pos + 1 : 0;
      if (pos === seq.length) {
        pos = 0;
        snow();
      }
    });
    function snow() {
      const flakes = 60;
      for (let i = 0; i < flakes; i++) {
        const f = document.createElement("div");
        f.className = "snowflake";
        f.textContent = "●";
        f.style.left = Math.random() * 100 + "vw";
        f.style.fontSize = 2 + Math.random() * 6 + "px";
        f.style.opacity = 0.4 + Math.random() * 0.6;
        const dur = 4 + Math.random() * 7;
        f.style.animationDuration = dur + "s";
        f.style.animationDelay = Math.random() * 2.5 + "s";
        document.body.appendChild(f);
        setTimeout(() => f.remove(), (dur + 3) * 1000);
      }
    }
  })();

  /* ---------- boot ---------- */
  renderTimeline();
  initMap();
  drawEvents();
  window.addEventListener("load", () => { if (map) setTimeout(() => map.invalidateSize(), 250); });
})();
