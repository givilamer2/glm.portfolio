/* ============================================================
   CV.JS — renders the standardized CV from data.js.
   Edit content in data.js, not here.
   ============================================================ */
(function () {
  "use strict";

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const P = DATA.profile;
  const CV = DATA.cv;

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  const app = document.getElementById("cv-root");

  /* ---------- header ---------- */
  app.appendChild(el(`
    <header class="cv-header">
      <h1 class="cv-name">${esc(P.name)}</h1>
      <p class="cv-role">${esc(P.role)}</p>
      <div class="cv-contact">
        <span>${esc(P.location)}</span>
        <span>${esc(P.nationality)}</span>
        <span><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></span>
        <span><a href="tel:${esc(P.phone.replace(/\s/g, ""))}">${esc(P.phone)}</a></span>
        ${P.github ? `<span><a href="${esc(P.github)}">GitHub</a></span>` : ""}
        ${P.linkedin ? `<span><a href="${esc(P.linkedin)}">LinkedIn</a></span>` : ""}
      </div>
    </header>
  `));

  /* ---------- small section builder ---------- */
  function section(title, inner) {
    app.appendChild(el(`
      <section class="cv-section">
        <h2>${esc(title)}</h2>
        ${inner}
      </section>
    `));
  }

  /* ---------- profile ---------- */
  section("Profile", `<p class="cv-summary">${esc(CV.summary)}</p>`);

  /* ---------- education ---------- */
  section("Education", CV.education.map(ed => `
    <div class="cv-item">
      <div class="item-head">
        <div class="item-title">${esc(ed.school)}<small>${esc(ed.degree)}</small></div>
        <div class="item-period">${esc(ed.period)}</div>
      </div>
      <div class="item-place">${esc(ed.place)}</div>
      <ul class="item-notes"><li>${esc(ed.notes)}</li></ul>
    </div>`).join(""));

  /* ---------- experience ---------- */
  section("Experience", CV.experience.map(x => `
    <div class="cv-item">
      <div class="item-head">
        <div class="item-title">${esc(x.role)} — ${esc(x.org)}<small>${esc(x.place)}</small></div>
        <div class="item-period">${esc(x.period)}</div>
      </div>
      <ul class="item-notes">${x.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
    </div>`).join(""));

  /* ---------- projects ---------- */
  section("Projects", CV.projects.map(p => `
    <div class="cv-item">
      <div class="item-head">
        <div class="item-title">${esc(p.name)}</div>
        <div class="item-period">${esc(p.meta)}</div>
      </div>
      <ul class="item-notes"><li>${esc(p.notes)}</li></ul>
    </div>`).join(""));

  /* ---------- awards + languages (two columns) ---------- */
  const awardsHtml = CV.awards.map(a => `
    <li><span>${esc(a.title)}</span><span class="when">${esc(a.date)}</span></li>`).join("");
  const langsHtml = DATA.languages.map(l => `
    <li><span>${esc(l.name)}</span><span class="when">${esc(l.level || "—")}</span></li>`).join("");
  section("Awards & languages", `
    <div class="two-col">
      <ul class="flat-list">${awardsHtml}</ul>
      <ul class="flat-list">${langsHtml}</ul>
    </div>`);

  /* ---------- skills ---------- */
  section("Skills", DATA.skills.map(g => `
    <div class="skill-row">
      <div class="skill-cat">${esc(g.group)}</div>
      <div class="skill-list">${g.items.map(esc).join(", ")}</div>
    </div>`).join(""));

  /* ---------- interests ---------- */
  section("Interests", `<p class="cv-summary">${esc(CV.interests)}</p>`);

  /* ---------- footer note ---------- */
  app.appendChild(el(`
    <p class="cv-footer-note">
      References and certificate scans available on request ·
      <a href="index.html">jiaqizhao.dev</a> ← this site, the portfolio version
    </p>`));

  /* ---------- print button ---------- */
  document.getElementById("print-cv").addEventListener("click", () => window.print());
})();
