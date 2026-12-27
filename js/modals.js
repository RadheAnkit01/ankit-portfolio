/**
 * Accessible Modals & Lightbox Manager
 * Manages Project Case-Study modal, Certificate preview modal, and unified Lightbox
 * with ESC/Arrow keyboard shortcuts, touch swipe, focus return, and Lenis scroll lock.
 */
import { icon } from "./icons.js";
import { pauseScroll, resumeScroll } from "./motion.js";

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let lastTrigger = null;
let openStack = []; // tracks active modals in z-order: "project" | "cert" | "lightbox"

let lightboxItems = [];
let lightboxIndex = 0;
let touchStartX = 0;

function syncScrollLock() {
  if (openStack.length > 0) pauseScroll();
  else resumeScroll();
}

function pushModal(id, el, trigger) {
  if (trigger) lastTrigger = trigger;
  if (!openStack.includes(id)) openStack.push(id);
  el.classList.add("is-open");
  el.setAttribute("aria-hidden", "false");
  syncScrollLock();
}

function popModal(id, el) {
  openStack = openStack.filter((item) => item !== id);
  el.classList.remove("is-open");
  el.setAttribute("aria-hidden", "true");
  syncScrollLock();
  if (openStack.length === 0 && lastTrigger && typeof lastTrigger.focus === "function") {
    lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  }
}

export function initModals() {
  // Inject crisp close & nav icons
  const projClose = document.getElementById("project-modal-close");
  const certClose = document.getElementById("cert-modal-close");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (projClose) projClose.innerHTML = icon("close");
  if (certClose) certClose.innerHTML = icon("close");
  if (lbClose) lbClose.innerHTML = icon("close");
  if (lbPrev) lbPrev.innerHTML = icon("chevronLeft");
  if (lbNext) lbNext.innerHTML = icon("chevronRight");

  const projectModal = document.getElementById("project-modal");
  const certModal = document.getElementById("cert-modal");
  const lightboxModal = document.getElementById("lightbox-modal");

  projClose?.addEventListener("click", () => popModal("project", projectModal));
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) popModal("project", projectModal);
  });

  certClose?.addEventListener("click", () => popModal("cert", certModal));
  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) popModal("cert", certModal);
  });

  lbClose?.addEventListener("click", () => popModal("lightbox", lightboxModal));
  lbPrev?.addEventListener("click", () => stepLightbox(-1));
  lbNext?.addEventListener("click", () => stepLightbox(1));
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal || e.target.classList.contains("lightbox-img-wrap")) {
      popModal("lightbox", lightboxModal);
    }
  });

  // Touch swipe inside lightbox
  lightboxModal?.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightboxModal?.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 55) stepLightbox(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  // Unified keyboard handler
  document.addEventListener("keydown", (e) => {
    if (openStack.length === 0) return;
    const top = openStack[openStack.length - 1];

    if (e.key === "Escape") {
      e.preventDefault();
      if (top === "lightbox") popModal("lightbox", lightboxModal);
      else if (top === "cert") popModal("cert", certModal);
      else if (top === "project") popModal("project", projectModal);
    } else if (top === "lightbox") {
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    }
  });
}

export function openProjectModal(project, triggerEl) {
  const modal = document.getElementById("project-modal");
  const body = document.getElementById("project-modal-body");
  if (!modal || !body) return;

  const screens = project.images.map((src, i) => ({
    image: src,
    note: `${project.title} — Screen ${String(i + 1).padStart(2, "0")}`,
    category: project.category,
  }));

  const buttonsHtml = (project.buttons || [])
    .filter((b) => b.link && b.link !== "#")
    .map(
      (b) => `
      <a class="btn ${b.icon === "download" ? "btn--ghost" : "btn--primary"}"
         href="${escapeHtml(b.link)}"
         target="_blank"
         rel="noopener noreferrer">
        ${icon(b.icon === "download" ? "download" : b.icon === "github" ? "github" : "external")}
        <span>${escapeHtml(b.label)}</span>
      </a>`
    )
    .join("");

  body.innerHTML = `
    <div class="modal-kicker">
      <span class="project-catalog-id">${escapeHtml(project.catalogId || "PRJ")}</span>
      <span class="tag tag--accent">${escapeHtml(project.category || "Build")}</span>
      <span class="mono-label">${project.images.length} Screens</span>
    </div>
    <h2 class="modal-title" id="project-modal-title">${escapeHtml(project.title)}</h2>
    <p class="modal-subtitle">${escapeHtml(project.subtitle || "")}</p>
    ${
      project.problem
        ? `<p class="modal-desc"><strong>Engineering Problem:</strong> ${escapeHtml(
            project.problem
          )}</p>`
        : ""
    }
    <p class="modal-desc">${escapeHtml(project.description)}</p>
    ${
      project.engineeringPillars?.length
        ? `<ul class="modal-points">${project.engineeringPillars
            .map(
              (ep) =>
                `<li><strong>${escapeHtml(ep.label)}:</strong> ${escapeHtml(
                  ep.detail
                )}</li>`
            )
            .join("")}</ul>`
        : project.focusPoints?.length
        ? `<ul class="modal-points">${project.focusPoints
            .map((p) => `<li>${escapeHtml(p)}</li>`)
            .join("")}</ul>`
        : ""
    }
    <div class="modal-screens">
      ${project.images
        .map(
          (src, idx) => `
        <button type="button" class="modal-screen-btn" data-screen-idx="${idx}"
                aria-label="Inspect ${escapeHtml(project.title)} screen ${idx + 1}"
                data-cursor="ZOOM">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(project.title)} screen ${idx + 1}" loading="lazy" />
        </button>`
        )
        .join("")}
    </div>
    <div class="modal-tech">
      ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
    </div>
    <div class="modal-links">${buttonsHtml}</div>
  `;

  body.querySelectorAll(".modal-screen-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(screens, Number(btn.dataset.screenIdx), btn);
    });
  });

  pushModal("project", modal, triggerEl);
  const panel = document.getElementById("project-modal-panel");
  if (panel) panel.scrollTop = 0;
  modal.querySelector("#project-modal-close")?.focus({ preventScroll: true });
}

export function openCertModal(cert, triggerEl) {
  const modal = document.getElementById("cert-modal");
  const title = document.getElementById("cert-modal-title");
  const meta = document.getElementById("cert-modal-meta");
  const img = document.getElementById("cert-modal-img");
  const plate = document.getElementById("cert-modal-plate");
  const fallback = document.getElementById("cert-modal-fallback");
  const actions = document.getElementById("cert-modal-actions");
  if (!modal || !title || !img || !fallback || !actions) return;

  meta.textContent = `${cert.category} · ${cert.org} · ${cert.date}${
    cert.credentialId ? ` · ID ${cert.credentialId}` : ""
  }`;
  title.textContent = cert.title;

  fallback.classList.add("hidden");
  img.style.display = "none";
  if (plate) {
    plate.classList.add("hidden");
    plate.innerHTML = "";
  }

  if (cert.image) {
    img.style.display = "block";
    img.onerror = () => {
      img.style.display = "none";
      fallback.classList.remove("hidden");
    };
    img.src = cert.image;
    img.alt = `${cert.title} certificate issued by ${cert.org}`;
  } else if (cert.embedUrl && plate) {
    plate.innerHTML = `
      <div class="cert-embed-plate__badge">H<span>■</span></div>
      <p class="cert-embed-plate__org">${escapeHtml(cert.org)}</p>
      <p class="cert-embed-plate__heading">Certificate of Accomplishment</p>
      <p class="cert-embed-plate__ribbon">${escapeHtml(cert.title)}</p>
      <p class="cert-embed-plate__name">Ankit Raj</p>
      <p class="cert-embed-plate__note">The bearer of this certificate has passed the ${escapeHtml(
        cert.org
      )} skill certification test.</p>
      <p class="cert-embed-plate__meta">Earned on ${escapeHtml(cert.date)}${
      cert.credentialId ? ` · ID: ${escapeHtml(cert.credentialId)}` : ""
    }</p>
    `;
    plate.classList.remove("hidden");
  } else {
    fallback.classList.remove("hidden");
  }

  const btns = [];
  if (cert.verifyUrl) {
    btns.push(
      `<a class="btn btn--primary" href="${escapeHtml(
        cert.verifyUrl
      )}" target="_blank" rel="noopener noreferrer">
         <span>Verify on ${escapeHtml(cert.org.split(" ")[0])}</span>${icon("external")}
       </a>`
    );
  }
  if (cert.embedUrl) {
    btns.push(
      `<a class="btn btn--ghost" href="${escapeHtml(
        cert.embedUrl
      )}" target="_blank" rel="noopener noreferrer">
         <span>Open Official Certificate View</span>${icon("arrowUpRight")}
       </a>`
    );
  }
  actions.innerHTML = btns.join("");

  pushModal("cert", modal, triggerEl);
  modal.querySelector("#cert-modal-close")?.focus({ preventScroll: true });
}

export function openLightbox(items, startIndex = 0, triggerEl) {
  const modal = document.getElementById("lightbox-modal");
  if (!modal || !Array.isArray(items) || items.length === 0) return;

  lightboxItems = items;
  lightboxIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  updateLightboxView();
  pushModal("lightbox", modal, triggerEl);
  modal.querySelector("#lightbox-close")?.focus({ preventScroll: true });
}

function stepLightbox(delta) {
  if (!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  updateLightboxView();
}

function updateLightboxView() {
  const item = lightboxItems[lightboxIndex];
  const img = document.getElementById("lightbox-img");
  const note = document.getElementById("lightbox-note");
  const cat = document.getElementById("lightbox-cat");
  const counter = document.getElementById("lightbox-counter");
  const thumbsWrap = document.getElementById("lightbox-thumbs");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!img || !counter || !thumbsWrap) return;

  img.src = item.image;
  img.alt = item.note || "Gallery screen";
  counter.textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(
    lightboxItems.length
  ).padStart(2, "0")}`;

  if (note) note.textContent = item.note || "";
  if (cat) {
    if (item.category) {
      cat.textContent = item.category;
      cat.classList.remove("hidden");
    } else {
      cat.classList.add("hidden");
    }
  }

  const single = lightboxItems.length <= 1;
  prevBtn?.classList.toggle("hidden", single);
  nextBtn?.classList.toggle("hidden", single);

  thumbsWrap.innerHTML = lightboxItems
    .map(
      (entry, i) => `
      <button type="button" class="lightbox-thumb ${i === lightboxIndex ? "is-active" : ""}"
              data-idx="${i}" aria-label="Show image ${i + 1}">
        <img src="${escapeHtml(entry.image)}" alt="" loading="lazy" />
      </button>`
    )
    .join("");

  thumbsWrap.querySelectorAll(".lightbox-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxIndex = Number(btn.dataset.idx);
      updateLightboxView();
    });
  });

  thumbsWrap.querySelector(".lightbox-thumb.is-active")?.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest",
  });
}
