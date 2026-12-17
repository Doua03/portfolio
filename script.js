// Renders the page from data/profile.js and data/projects.js. You normally never edit this file.
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const pad = n => String(n).padStart(3, "0");
const historyStateKey = "douaPortfolio";
const initialHistoryState = history.state && typeof history.state === "object" ? history.state : {};
history.replaceState({ ...initialHistoryState, [historyStateKey]: { view: "home" } }, "", location.href);
function pushPortfolioState(view) {
  const state = history.state && typeof history.state === "object" ? history.state : {};
  history.pushState({ ...state, [historyStateKey]: view }, "", location.href);
}
function currentPortfolioState() {
  return history.state && history.state[historyStateKey];
}

// ---- Profile ----
$("#stamp").textContent = t(PROFILE.stamp);
$("#hero-name").textContent = PROFILE.name;
$("#open-to").textContent = t(PROFILE.openTo);
PROFILE.card.forEach(([k, v]) => $("#card").append(el("div", "", `<dt>${t(k)}</dt><dd>${t(v)}</dd>`)));
PROFILE.bio.forEach(p => $("#bio").append(el("p", "bio-lead", t(p))));
PROFILE.highlights.forEach(([n, k, v]) => $("#bio").append(el("article", "bio-note", `<span>${n}</span><div><b>${t(k)}</b><p>${t(v)}</p></div>`)));
Object.entries(PROFILE.skills).forEach(([k, v]) => $("#skills").append(el("div", "skill-group", `<b>${t(k === "Languages" ? "Programming languages" : k)}</b><span>${v.map(t).join("</span><span>")}</span>`)));
PROFILE.studies.forEach(([date, degree, field, status]) => {
  $("#study-list").append(el("li", "study-entry", `<span class="study-date">${t(date)}</span><div><span class="study-level">${t(degree)}</span><h3>${t(field)}</h3><small>${t(status)}</small></div>`));
});
PROFILE.links.forEach((l, i) => { const a = el("a", "btn" + (i ? "" : " fill"), t(l.label)); a.href = l.url; if (l.url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; } $("#links").append(a); });

// ---- Folders ----
const cabinet = $("#cabinet");
let n = 0;
DOMAINS.forEach(d => {
  const items = PROJECTS.filter(p => p.domain === d.id);
  if (!items.length) return;
  n++;
  const b = el("button", "folder");
  b.style.setProperty("--c", d.color);
  b.dataset.folderId = d.id;
  b.setAttribute("aria-label", `${t("Open folder")} ${t(d.name)}`);
  const sheets = items.slice(0, 3).map((p, i) => `<span style="--t:${[-5, 3, -2][i]}deg">${t(p.title)}</span>`).join("");
  b.innerHTML = `<span class="tab">${pad(n)}</span><span class="body"><span class="ft"><h3>${t(d.name)}</h3><p>${t(d.intro)}</p></span><span class="sheets">${sheets}</span><span class="count">${items.length} ${t(items.length === 1 ? "project" : "projects")}</span></span>`;
  b.addEventListener("click", e => openFolder(d, items, e));
  cabinet.append(b);
});

// ---- Layouts: one way of showing projects per domain ----
const chips = a => (a || []).map(value => `<li>${t(value)}</li>`).join("");
const LAYOUTS = {
  reel: (p, i) => `<button class="poster" data-i="${i}"><span class="pn">${t("PROJECT")} ${pad(i + 1)}</span><em class="project-tag">${t(p.tag)}</em><h3>${t(p.title)}</h3><p>${t(p.summary)}</p>${p.duration ? `<span class="project-duration">${t(p.duration)}</span>` : ""}</button>`,
  lab: (p, i) => `<article class="sheet-lab" data-i="${i}" tabindex="0"><header><span>${t("Study")} ${pad(i + 1)}</span><em>${t(p.tag)}</em></header><span class="lab-rule"></span><h3>${t(p.title)}</h3><p>${t(p.summary)}</p>
    ${p.pipeline ? `<ol class="steps">${p.pipeline.map((s, k) => `<li><b>${k + 1}</b>${t(s)}</li>`).join("")}</ol>` : ""}${p.duration ? `<span class="project-duration">${t("Built in")} ${t(p.duration)}</span>` : ""}<ul class="chips">${chips(p.tech)}</ul><span class="more">${t("Open the research sheet")}</span></article>`,
  system: (p, i) => `<article class="sys" data-i="${i}" tabindex="0"><span class="sys-number">${pad(i + 1)}</span><div class="sys-head"><h3>${t(p.title)}</h3><em>${t(p.tag)}</em></div><p>${t(p.summary)}</p>
    ${p.pipeline ? `<div class="nodes">${p.pipeline.map(s => `<span class="node">${t(s)}</span>`).join('<i class="wire"></i>')}</div>` : ""}${p.duration ? `<span class="project-duration">${t("Built in")} ${t(p.duration)}</span>` : ""}<ul class="chips">${chips(p.tech)}</ul><span class="more">${t("See how it works")}</span></article>`,
  browser: (p, i) => `<article class="win" data-i="${i}" tabindex="0"><div class="wbar"><i></i><i></i><i></i><span>${t(p.tag)}</span><b>${pad(i + 1)}</b></div>
    <div class="wi"><h3>${t(p.title)}</h3><p>${t(p.summary)}</p>${p.duration ? `<span class="project-duration">${t(p.duration)}</span>` : ""}<ul class="chips">${chips(p.tech)}</ul></div></article>`
};

// ---- Opened folder ----
const overlay = $("#overlay"), drawer = $("#drawer");
let lastBtn, activeFolderId;
function openFolder(d, items, e, fromHistory) {
  if (e) lastBtn = e.currentTarget;
  else if (!lastBtn || lastBtn.dataset.folderId !== d.id) {
    lastBtn = Array.from(cabinet.querySelectorAll(".folder")).find(button => button.dataset.folderId === d.id);
  }
  const wasHidden = overlay.hidden;
  const r = lastBtn.getBoundingClientRect();
  overlay.style.setProperty("--x", ((e && e.clientX) || r.left + r.width / 2) + "px");
  overlay.style.setProperty("--y", ((e && e.clientY) || r.top + r.height / 2) + "px");
  overlay.style.setProperty("--c", d.color);
  $("#ov-title").textContent = t(d.name);
  $("#ov-intro").textContent = t(d.intro);
  $("#ov-count").textContent = items.length + " " + t(items.length === 1 ? "project" : "projects");
  const v = $("#view"); const layout = LAYOUTS[d.layout] ? d.layout : "browser";
  v.className = "view " + layout;
  v.innerHTML = items.map((p, i) => LAYOUTS[layout](p, i)).join("");
  v.querySelectorAll("[data-i]").forEach(node => {
    const go = () => openCase(items[node.dataset.i], +node.dataset.i, d.id);
    node.addEventListener("click", go);
    node.addEventListener("keydown", ev => { if (ev.key === "Enter") go(); });
  });
  if (!fromHistory) pushPortfolioState({ view: "folder", folderId: d.id });
  activeFolderId = d.id;
  overlay.classList.remove("closing"); overlay.hidden = false; overlay.scrollTop = 0;
  document.body.classList.add("lock");
  if (wasHidden) $("#close").focus();
}
function hideFolder() {
  closeCase();
  if (overlay.hidden) return;
  overlay.classList.add("closing");
  setTimeout(() => {
    if (!overlay.classList.contains("closing")) return;
    overlay.hidden = true;
    overlay.classList.remove("closing");
    document.body.classList.remove("lock");
    activeFolderId = undefined;
    lastBtn && lastBtn.focus();
  }, 340);
}
function closeFolder() {
  const state = currentPortfolioState();
  if (state && state.view === "project") history.go(-2);
  else if (state && state.view === "folder") history.back();
  else hideFolder();
}
function closeProject() {
  const state = currentPortfolioState();
  if (state && state.view === "project") history.back();
  else closeCase();
}

// ---- Case study panel (same for every project) ----
function openCase(p, i, folderId, fromHistory) {
  const meta = Object.entries(p.meta || {}).map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join("");
  const images = p.images || [];
  const carouselGroups = p.carousels || [];
  const totalPosters = images.length + carouselGroups.reduce((total, carousel) => total + carousel.images.length, 0);
  const gallery = p.gallery === "campaign-wall"
    ? `<section class="campaign-archive">
        <div class="archive-heading">
          <span class="archive-eyebrow">${t("AIESEC MANOUBA · VISUAL ARCHIVE")}</span>
          <h3>${t("Campaigns, people<br>&amp; moments.")}</h3>
          <p>${t("Campaign sequences and individual posters created for AIESEC Manouba.")}</p>
          <span class="archive-count"><b>${totalPosters}</b><span>${t("designs in<br>the collection")}</span></span>
        </div>
        <div class="collection-heading"><span>01</span><div><h4>${t("Carousel campaigns")}</h4><p>${t("Each set stays together. Swipe, tap an arrow, or choose a slide.")}</p></div><b>${carouselGroups.length} ${t("SETS")}</b></div>
        <div class="carousel-grid">${carouselGroups.map(carousel => `<article class="campaign-carousel" data-carousel>
          <div class="carousel-stage" tabindex="0" role="group" aria-label="${t("Campaign images")}" data-images='${JSON.stringify(carousel.images)}'>
            <button class="carousel-arrow prev" type="button" aria-label="${t("Previous image")}">‹</button>
            <img src="${carousel.images[0]}" alt="${t("Campaign image")} 1 ${t("of")} ${carousel.images.length}" loading="lazy">
            <button class="carousel-arrow next" type="button" aria-label="${t("Next image")}">›</button>
          </div>
          <nav class="carousel-dots" aria-label="${t("Choose an image")}">${carousel.images.map((_, slideIndex) => `<button type="button" class="${slideIndex === 0 ? "active" : ""}" data-slide="${slideIndex}" aria-label="${t("Show image")} ${slideIndex + 1}" aria-pressed="${slideIndex === 0}"></button>`).join("")}</nav>
        </article>`).join("")}</div>
        <div class="collection-heading singles-heading"><span>02</span><div><h4>${t("One-off posters")}</h4><p>${t("Individual visuals, collected in one place.")}</p></div><b>${images.length} ${t("POSTERS")}</b></div>
        <div class="poster-wall">${images.map((src, index) => `<figure class="poster-piece"><img src="${src}" alt="${t("AIESEC individual campaign poster")} ${index + 1}" loading="lazy"><figcaption><span>${t("POSTER")} ${String(index + 1).padStart(2, "0")}</span><span>AIESEC MANOUBA</span></figcaption></figure>`).join("")}</div>
      </section>`
    : "";
  const sec = (label, html) => html ? `<section><h4>${t(label)}</h4>${html}</section>` : "";
  const links = Object.entries(p.links || {}).map(([k, u]) => `<a class="btn fill" href="${u}" target="_blank" rel="noopener">${t(k)}</a>`).join("");
  drawer.classList.toggle("poster-gallery", p.gallery === "campaign-wall");
  drawer.innerHTML = `<button class="btn" id="dclose">${t("Close")}</button><span class="dn">(${pad(i + 1)}) ${t(p.tag)}</span><h2>${t(p.title)}</h2><p class="lead">${t(p.summary)}</p>
    ${meta ? `<dl class="meta">${meta}</dl>` : ""}
    ${gallery}
    ${sec("Video demo", p.video ? `<div class="demo-video"><video controls preload="metadata" playsinline src="${p.video}">${t("Your browser does not support HTML video.")}</video></div>` : "")}
    ${sec("Duration", p.duration ? `<p>${t(p.duration)}</p>` : "")}
    ${sec("The challenge", p.challenge ? `<p>${t(p.challenge)}</p>` : "")}
    ${sec("What was built", p.built ? `<ul class="list">${p.built.map(b => `<li>${t(b)}</li>`).join("")}</ul>` : "")}
    ${sec("How it works", p.pipeline ? `<div class="nodes">${p.pipeline.map(s => `<span class="node">${t(s)}</span>`).join('<i class="wire"></i>')}</div>` : "")}
    ${sec("Result", p.result ? `<p>${t(p.result)}</p>` : "")}
    ${sec("Tech", p.tech ? `<ul class="chips">${chips(p.tech)}</ul>` : "")}
    ${links ? `<div class="row">${links}</div>` : ""}`;
  drawer.hidden = false; drawer.scrollTop = 0;
  if (p.gallery === "campaign-wall") {
    drawer.querySelectorAll("[data-carousel]").forEach(carousel => {
      const stage = carousel.querySelector(".carousel-stage");
      const slidePaths = JSON.parse(stage.dataset.images);
      const image = stage.querySelector("img");
      const dots = Array.from(carousel.querySelectorAll("[data-slide]"));
      let activeSlide = 0;
      const showSlide = index => {
        activeSlide = (index + slidePaths.length) % slidePaths.length;
        image.src = slidePaths[activeSlide];
        image.alt = `${t("Campaign image")} ${activeSlide + 1} ${t("of")} ${slidePaths.length}`;
        dots.forEach((dot, dotIndex) => {
          const active = dotIndex === activeSlide;
          dot.classList.toggle("active", active);
          dot.setAttribute("aria-pressed", String(active));
        });
      };
      carousel.querySelector(".prev").addEventListener("click", () => showSlide(activeSlide - 1));
      carousel.querySelector(".next").addEventListener("click", () => showSlide(activeSlide + 1));
      dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => showSlide(dotIndex)));
      stage.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
        if (event.key === "ArrowRight") showSlide(activeSlide + 1);
      });
      let pointerStart;
      stage.addEventListener("pointerdown", event => { pointerStart = event.clientX; });
      stage.addEventListener("pointerup", event => {
        if (pointerStart === undefined) return;
        const distance = event.clientX - pointerStart;
        if (Math.abs(distance) > 40) showSlide(activeSlide + (distance < 0 ? 1 : -1));
        pointerStart = undefined;
      });
    });
  }
  $("#dclose").addEventListener("click", closeProject); $("#dclose").focus();
  if (!fromHistory) pushPortfolioState({ view: "project", folderId, projectIndex: i });
}
function closeCase() { drawer.hidden = true; drawer.classList.remove("poster-gallery"); }

$("#close").addEventListener("click", closeFolder);
overlay.addEventListener("click", event => {
  if (!drawer.hidden && !event.target.closest("button, a, [data-i]")) closeProject();
});
window.addEventListener("popstate", event => {
  const view = event.state && event.state[historyStateKey];
  if (!view || view.view === "home") {
    hideFolder();
    return;
  }
  const domain = DOMAINS.find(item => item.id === view.folderId);
  if (!domain) {
    hideFolder();
    return;
  }
  const items = PROJECTS.filter(project => project.domain === domain.id);
  if (overlay.hidden || activeFolderId !== domain.id) openFolder(domain, items, null, true);
  if (view.view === "project" && items[view.projectIndex]) {
    openCase(items[view.projectIndex], view.projectIndex, domain.id, true);
  } else {
    closeCase();
  }
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!drawer.hidden || !overlay.hidden) history.back();
});
applyStaticTranslations();
