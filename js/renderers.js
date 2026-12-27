/**
 * Data-Driven UI Renderers
 * Adding new items to data/*.js automatically updates cards, grids, filters,
 * hero metrics, and timelines without modifying UI code.
 */
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { galleryItems } from "../data/gallery.js";
import { skills, skillGroups, coreTracks, areasOfInterest } from "../data/skills.js";
import { experiences, experienceMeta } from "../data/experience.js";
import { certifications } from "../data/certifications.js";
import { education, educationMeta } from "../data/education.js";
import { contactChannels } from "../data/contact.js";
import { icon } from "./icons.js";
import { openProjectModal, openCertModal, openLightbox } from "./modals.js";
import { animateFilteredItems, refreshScroll, scrollToTarget } from "./motion.js";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let toastTimer = null;
export function showToast(message) {
  const toast = document.getElementById("obs-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-open");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-open"), 2600);
}

/* -------------------------------------------------------------------------
   Header, Mobile Drawer & Footer Chrome
   ------------------------------------------------------------------------- */
export function renderChrome() {
  const brandIcon = document.getElementById("brand-icon");
  if (brandIcon) brandIcon.innerHTML = icon("brand");

  const headerGithub = document.getElementById("header-github-link");
  if (headerGithub) {
    headerGithub.href = profile.githubUrl;
    headerGithub.innerHTML = icon("github");
  }

  const desktopNav = document.getElementById("desktop-nav");
  if (desktopNav) {
    desktopNav.innerHTML = profile.navigation
      .map(
        (item) =>
          `<a href="#${esc(item.id)}" class="obs-nav__link" data-nav-id="${esc(
            item.id
          )}">${esc(item.label)}</a>`
      )
      .join("");
  }

  const mobileNav = document.getElementById("mobile-nav");
  if (mobileNav) {
    mobileNav.innerHTML = profile.navigation
      .map(
        (item) =>
          `<a href="#${esc(item.id)}" class="mobile-drawer__link" data-nav-id="${esc(
            item.id
          )}"><span>${esc(item.label)}</span><span>${esc(item.index)}</span></a>`
      )
      .join("");
  }

  const mobileDegree = document.getElementById("mobile-degree-label");
  if (mobileDegree) mobileDegree.textContent = profile.degreeLabel;

  const mobileSocials = document.getElementById("mobile-socials");
  if (mobileSocials) {
    mobileSocials.innerHTML = contactChannels
      .filter((c) => ["github", "linkedin", "leetcode"].includes(c.id))
      .map(
        (c) =>
          `<a href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">${esc(
            c.name
          )}</a>`
      )
      .join("");
  }

  // Real IST observatory clock (live local time in Asia/Kolkata)
  const clockEl = document.getElementById("obs-clock-text");
  if (clockEl) {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        clockEl.textContent = `IST ${formatted}`;
      } catch {
        clockEl.textContent = profile.degreeLabel;
      }
    };
    tick();
    setInterval(tick, 30000);
  }

  // Footer
  const footerCopy = document.getElementById("footer-copy");
  if (footerCopy) {
    footerCopy.textContent = `© ${new Date().getFullYear()} ${profile.name} — The Digital Observatory`;
  }

  const footerLinks = document.getElementById("footer-links");
  if (footerLinks) {
    const socials = contactChannels
      .filter((c) => c.id !== "email")
      .map(
        (c) =>
          `<a href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">${esc(
            c.name
          )}</a>`
      );
    if (profile.resumeUrl) {
      const dlAttr = profile.resumeUrl.toLowerCase().endsWith(".pdf") ? " download" : "";
      socials.push(
        `<a href="${esc(profile.resumeUrl)}" target="_blank" rel="noopener noreferrer"${dlAttr}>${esc(
          profile.resumeLabel || "Resume"
        )}</a>`
      );
    }
    footerLinks.innerHTML = socials.join("");
  }

  const topIcon = document.getElementById("top-btn-icon");
  if (topIcon) topIcon.innerHTML = icon("arrowUp");

  const sendIcon = document.getElementById("send-btn-icon");
  if (sendIcon) sendIcon.innerHTML = icon("send");
}

/* -------------------------------------------------------------------------
   01 / Hero (Metrics dynamically derived from real data counts)
   ------------------------------------------------------------------------- */
export function renderHero() {
  const heroContent = document.getElementById("hero-content");
  if (heroContent) {
    const isPdf = profile.resumeUrl?.toLowerCase().endsWith(".pdf");
    const resumeBtn = profile.resumeUrl
      ? `<a href="${esc(profile.resumeUrl)}" class="btn btn--ghost" target="_blank" rel="noopener noreferrer"${
          isPdf ? " download" : ""
        } data-magnetic data-cursor="${isPdf ? "PDF" : "RESUME"}">
           ${icon(isPdf ? "download" : "external")}<span>${esc(
          profile.resumeLabel || "View Resume"
        )}</span>
         </a>`
      : "";

    heroContent.innerHTML = `
      <p class="hero__eyebrow">
        <span class="hero__eyebrow-rule" aria-hidden="true"></span>
        <span>01 / ${esc(profile.name)} · ${esc(profile.degreeLabel)}</span>
      </p>
      <h1 class="hero__title">
        <span class="hero__title-line">${esc(profile.heroHeadlineTop)}</span>
        <span class="hero__title-line"><span class="hero__title-last">${esc(
          profile.heroHeadlineBottom
        )}</span></span>
      </h1>
      <div class="hero__identity">
        <span class="hero__identity-badge">${esc(profile.roleTitle)}</span>
        <span class="hero__identity-sep" aria-hidden="true">|</span>
        <span>${esc(profile.stackIdentity)}</span>
      </div>
      <p class="hero__lead">${esc(profile.heroLead)}</p>
      <p class="hero__sub">${esc(profile.heroSub)}</p>
      <div class="hero__actions">
        <a href="#projects" class="btn btn--primary" data-magnetic data-cursor="EXPLORE">
          <span>Explore Projects</span>
          ${icon("arrowRight")}
        </a>
        <a href="${esc(
          profile.githubUrl
        )}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost" data-magnetic>
          ${icon("github")}
          <span>GitHub</span>
          ${icon("arrowUpRight")}
        </a>
        ${resumeBtn}
      </div>
    `;
  }

  // Grounded dynamic counts computed strictly from unique entries in actual data arrays
  const metricsEl = document.getElementById("hero-metrics");
  if (metricsEl) {
    const uniqueTech = new Set(skills.flatMap((cat) => cat.items));
    const currentSem = education.find((e) => e.current) || education[education.length - 1];
    const items = [
      { value: String(projects.length).padStart(2, "0"), label: "Featured Builds" },
      { value: String(uniqueTech.size), label: "Technologies Mapped" },
      { value: String(certifications.length).padStart(2, "0"), label: "Verified Credential" + (certifications.length === 1 ? "" : "s") },
      { value: currentSem ? `Sem ${currentSem.index}` : "B.Tech", label: currentSem?.status || "Pursuing" },
    ];

    metricsEl.innerHTML = items
      .map(
        (m) => `
      <div class="hero-metric">
        <span class="hero-metric__val">${esc(m.value)}</span>
        <span class="hero-metric__label">${esc(m.label)}</span>
      </div>`
      )
      .join("");
  }
}

/* -------------------------------------------------------------------------
   02 / About Me (Auto-Cycling Portrait Carousel + Compact Identity Dossier)
   ------------------------------------------------------------------------- */
let aboutCarouselTimer = null;

export function renderAbout() {
  const container = document.getElementById("about-container");
  if (!container) return;

  const { heading, paragraphs, pillars, specs } = profile.about;
  const photos = Array.isArray(profile.portraits) ? profile.portraits : [];

  container.innerHTML = `
    <aside class="dossier-column" data-reveal>
      ${
        photos.length
          ? `<figure class="about-portrait" id="about-portrait-carousel" aria-label="Portraits of ${esc(profile.name)}">
               <div class="about-portrait__media">
                 <span class="portrait-reticle portrait-reticle--tl" aria-hidden="true"></span>
                 <span class="portrait-reticle portrait-reticle--tr" aria-hidden="true"></span>
                 <span class="portrait-reticle portrait-reticle--bl" aria-hidden="true"></span>
                 <span class="portrait-reticle portrait-reticle--br" aria-hidden="true"></span>
                 <div class="about-portrait__frame">
                   ${photos
                     .map(
                       (photo, idx) => `
                     <img
                       class="about-portrait__img${idx === 0 ? " is-active" : ""}"
                       src="${esc(photo.src)}"
                       alt="${esc(photo.alt)}"
                       width="${photo.width}"
                       height="${photo.height}"
                       style="object-position: ${esc(photo.objectPosition || "center 18%")};"
                       loading="${idx === 0 ? "lazy" : "lazy"}"
                       decoding="async"
                       data-slide="${idx}"
                       aria-hidden="${idx === 0 ? "false" : "true"}"
                     />`
                     )
                     .join("")}
                 </div>
               </div>
               <figcaption class="about-portrait__bar">
                 <span class="about-portrait__caption-text" id="about-portrait-caption">${esc(photos[0].caption || "")}</span>
                 ${
                   photos.length > 1
                     ? `<div class="about-portrait__dots" role="tablist" aria-label="Choose portrait">
                          ${photos
                            .map(
                              (photo, idx) => `
                            <button
                              type="button"
                              role="tab"
                              class="about-portrait__dot${idx === 0 ? " is-active" : ""}"
                              aria-selected="${idx === 0 ? "true" : "false"}"
                              aria-label="Show portrait ${idx + 1}: ${esc(photo.caption || photo.alt)}"
                              data-dot="${idx}"
                            >${String(idx + 1).padStart(2, "0")}</button>`
                            )
                            .join("")}
                        </div>`
                     : ""
                 }
               </figcaption>
             </figure>`
          : ""
      }
      <div class="dossier-card">
        <p class="mono-label dossier-card__eyebrow">Identity Dossier</p>
        <dl class="dossier-card__list">
          ${specs
            .map(
              (spec) => `
            <div class="dossier-card__row">
              <dt>${esc(spec.label)}</dt>
              <dd>${esc(spec.value)}</dd>
            </div>`
            )
            .join("")}
        </dl>
      </div>
    </aside>

    <div class="about-content" data-reveal>
      <h3 class="about-content__lead">${esc(heading)}</h3>
      <div class="about-content__body">
        ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      </div>
      <div class="about-pillars">
        ${pillars
          .map(
            (pillar) => `
          <div class="about-pillar">
            <p class="about-pillar__num">${esc(pillar.index)}</p>
            <h3>${esc(pillar.title)}</h3>
            <p>${esc(pillar.description)}</p>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  // Wire smooth auto-cycling portrait switcher (pauses on hover/focus/hidden tab/reduced motion)
  clearInterval(aboutCarouselTimer);
  aboutCarouselTimer = null;

  if (photos.length <= 1) return;

  const figure = document.getElementById("about-portrait-carousel");
  const imgs = Array.from(figure?.querySelectorAll(".about-portrait__img") || []);
  const dots = Array.from(figure?.querySelectorAll(".about-portrait__dot") || []);
  const captionEl = document.getElementById("about-portrait-caption");
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const INTERVAL_MS = 4200;

  let current = 0;
  let paused = false;

  const showSlide = (idx) => {
    current = (idx + photos.length) % photos.length;
    imgs.forEach((img, i) => {
      const active = i === current;
      img.classList.toggle("is-active", active);
      img.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    if (captionEl) captionEl.textContent = photos[current].caption || "";
  };

  const startTimer = () => {
    if (prefersReduced) return;
    clearInterval(aboutCarouselTimer);
    aboutCarouselTimer = setInterval(() => {
      if (!paused && !document.hidden) showSlide(current + 1);
    }, INTERVAL_MS);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.dot));
      startTimer();
    });
  });

  figure?.addEventListener("mouseenter", () => { paused = true; });
  figure?.addEventListener("mouseleave", () => { paused = false; });
  figure?.addEventListener("focusin", () => { paused = true; });
  figure?.addEventListener("focusout", () => { paused = false; });

  startTimer();
}

/* -------------------------------------------------------------------------
   03 / Featured Projects (Alternating Spreads with Layered Device Stacks)
   ------------------------------------------------------------------------- */
export function renderProjects({ onHover } = {}) {
  const container = document.getElementById("projects-container");
  if (!container) return;

  container.innerHTML = projects
    .map((proj, idx) => {
      const reverseClass = idx % 2 === 1 ? "project-spread--reverse" : "";
      const cover = proj.coverImages?.length ? proj.coverImages : proj.images;
      const primary = cover[0];
      const left = cover[1] || cover[0];
      const right = cover[2] || cover[1] || cover[0];

      const actionLinks = (proj.buttons || [])
        .filter((b) => b.link && b.link !== "#")
        .map(
          (b) => `
          <a href="${esc(b.link)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">
            ${icon(b.icon === "download" ? "download" : b.icon === "github" ? "github" : "external")}
            <span>${esc(b.label)}</span>
          </a>`
        )
        .join("");

      return `
      <article class="project-spread ${reverseClass}" data-project-idx="${idx}" data-reveal>
        <div class="project-spread__stage" role="button" tabindex="0"
             aria-label="Inspect ${esc(proj.title)} case study" data-cursor="VIEW">
          <div class="device-stack">
            <div class="device-frame device-frame--left">
              <img src="${esc(left)}" alt="${esc(proj.title)} secondary screen" loading="lazy" />
            </div>
            <div class="device-frame device-frame--right">
              <img src="${esc(right)}" alt="${esc(proj.title)} preview screen" loading="lazy" />
            </div>
            <div class="device-frame device-frame--primary">
              <img src="${esc(primary)}" alt="${esc(proj.title)} primary screen" loading="lazy" />
            </div>
          </div>
        </div>

        <div class="project-spread__info">
          <div class="project-meta">
            <span class="project-catalog-id">${esc(proj.catalogId || `PRJ-0${idx + 1}`)}</span>
            <span class="tag tag--accent">${esc(proj.category)}</span>
            <span class="mono-label">${proj.images.length} Screens</span>
          </div>
          <h3 class="project-title">${esc(proj.title)}</h3>
          <p class="project-subtitle">${esc(proj.subtitle)}</p>
          <p class="project-desc">${esc(proj.shortDescription)}</p>
          ${
            proj.engineeringPillars?.length
              ? `<dl class="project-pillars">${proj.engineeringPillars
                  .map(
                    (ep) => `
                  <div class="project-pillar-row">
                    <dt>${esc(ep.label)}</dt>
                    <dd>${esc(ep.detail)}</dd>
                  </div>`
                  )
                  .join("")}</dl>`
              : proj.focusPoints?.length
              ? `<ul class="project-points">${proj.focusPoints
                  .map((pt) => `<li>${esc(pt)}</li>`)
                  .join("")}</ul>`
              : ""
          }
          <div class="project-tags">
            ${proj.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn--primary btn--sm" data-open-project="${idx}" data-cursor="OPEN">
              ${icon("eye")}
              <span>Case Study</span>
            </button>
            ${actionLinks}
          </div>
        </div>
      </article>`;
    })
    .join("");

  container.querySelectorAll(".project-spread").forEach((card) => {
    const idx = Number(card.dataset.projectIdx);
    const project = projects[idx];
    const stage = card.querySelector(".project-spread__stage");
    const openBtn = card.querySelector("[data-open-project]");

    stage?.addEventListener("click", () => openProjectModal(project, stage));
    stage?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project, stage);
      }
    });
    openBtn?.addEventListener("click", () => openProjectModal(project, openBtn));

    card.addEventListener("mouseenter", () => onHover?.(idx));
    card.addEventListener("mouseleave", () => onHover?.(-1));
  });
}

/* -------------------------------------------------------------------------
   03.B / Filterable Screen Archive with Responsive Load More / Show Less
   ------------------------------------------------------------------------- */
export function renderGallery() {
  const filtersEl = document.getElementById("gallery-filters");
  const gridWrap = document.getElementById("gallery-grid-wrap");
  const gridEl = document.getElementById("gallery-grid");
  const countEl = document.getElementById("gallery-count-label");
  const controlsEl = document.getElementById("gallery-controls");
  const progressFill = document.getElementById("gallery-progress-fill");
  const statusText = document.getElementById("gallery-status-text");
  const toggleBtn = document.getElementById("gallery-toggle-btn");
  const toggleLabel = document.getElementById("gallery-toggle-label");
  const toggleIcon = document.getElementById("gallery-toggle-icon");
  const gallerySection = document.getElementById("gallery");
  if (!filtersEl || !gridEl) return;

  const getInitialLimit = () => {
    const w = window.innerWidth;
    if (w >= 1200) return 12; // 6 cols × 2 rows
    if (w >= 921) return 8;   // 4 cols × 2 rows
    if (w >= 641) return 6;   // 3 cols × 2 rows
    return 6;                 // 2 cols × 3 rows
  };

  const categories = ["All", ...new Set(galleryItems.map((i) => i.category))];
  let activeCategory = "All";
  let isExpanded = false;
  let lastLimit = getInitialLimit();

  const getFiltered = () =>
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const createTile = (item, idx, filtered) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-tile";
    btn.dataset.galleryIdx = String(idx);
    btn.setAttribute("aria-label", item.note || "View screenshot");
    btn.setAttribute("data-cursor", "VIEW");
    btn.innerHTML = `
      <img src="${esc(item.image)}" alt="${esc(item.note || "")}" loading="lazy" decoding="async" />
      <div class="gallery-tile__overlay">
        <span class="gallery-tile__cat">${esc(item.category)}</span>
        <span class="gallery-tile__note">${esc(item.note || "")}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      openLightbox(filtered, idx, btn);
    });
    return btn;
  };

  const updateControls = (visibleCount, totalCount) => {
    const hasMore = totalCount > lastLimit;
    const isCollapsed = hasMore && !isExpanded;
    const remaining = Math.max(0, totalCount - visibleCount);

    if (countEl) {
      countEl.textContent = hasMore
        ? `Showing ${visibleCount} of ${totalCount} Screens`
        : `${totalCount} ${totalCount === 1 ? "Screen" : "Screens"}`;
    }

    gridWrap?.classList.toggle("is-collapsed", isCollapsed);
    controlsEl?.classList.toggle("hidden", !hasMore);

    if (hasMore) {
      const pct = Math.round((visibleCount / totalCount) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (statusText) {
        statusText.textContent = isExpanded
          ? `All ${totalCount} screens visible`
          : `Showing ${visibleCount} of ${totalCount} screens`;
      }
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", String(isExpanded));
        toggleBtn.setAttribute("data-cursor", isExpanded ? "LESS" : "MORE");
      }
      if (toggleLabel) {
        toggleLabel.textContent = isExpanded
          ? "Show Less"
          : `View All Screens (+${remaining})`;
      }
      if (toggleIcon) {
        toggleIcon.innerHTML = icon(isExpanded ? "chevronUp" : "chevronDown");
      }
    }
  };

  const drawGrid = (animate = false) => {
    lastLimit = getInitialLimit();
    const filtered = getFiltered();
    const visibleCount = isExpanded
      ? filtered.length
      : Math.min(filtered.length, lastLimit);

    gridEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (let i = 0; i < visibleCount; i++) {
      frag.appendChild(createTile(filtered[i], i, filtered));
    }
    gridEl.appendChild(frag);
    updateControls(visibleCount, filtered.length);

    if (animate) {
      animateFilteredItems("#gallery-grid .gallery-tile");
      refreshScroll();
    }
  };

  const expandIncrementally = () => {
    const filtered = getFiltered();
    const startIdx = gridEl.children.length;
    const frag = document.createDocumentFragment();
    for (let i = startIdx; i < filtered.length; i++) {
      const tile = createTile(filtered[i], i, filtered);
      tile.classList.add("is-newly-added");
      frag.appendChild(tile);
    }
    gridEl.appendChild(frag);
    isExpanded = true;
    updateControls(filtered.length, filtered.length);
    animateFilteredItems("#gallery-grid .gallery-tile.is-newly-added");
    gridEl
      .querySelectorAll(".is-newly-added")
      .forEach((el) => el.classList.remove("is-newly-added"));
    refreshScroll();
  };

  toggleBtn?.addEventListener("click", () => {
    if (!isExpanded) {
      expandIncrementally();
    } else {
      isExpanded = false;
      drawGrid(true);
      if (gallerySection) {
        const rect = gallerySection.getBoundingClientRect();
        if (rect.top < -80) {
          scrollToTarget(gallerySection);
        }
      }
    }
  });

  filtersEl.innerHTML = categories
    .map((cat) => {
      const count =
        cat === "All"
          ? galleryItems.length
          : galleryItems.filter((i) => i.category === cat).length;
      return `
      <button type="button" role="tab" aria-selected="${cat === activeCategory}"
              class="filter-pill ${cat === activeCategory ? "is-active" : ""}"
              data-filter="${esc(cat)}">
        ${esc(cat)}<span class="filter-pill__count">${count}</span>
      </button>`;
    })
    .join("");

  filtersEl.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.filter;
      isExpanded = false;
      filtersEl.querySelectorAll(".filter-pill").forEach((p) => {
        const match = p.dataset.filter === activeCategory;
        p.classList.toggle("is-active", match);
        p.setAttribute("aria-selected", String(match));
      });
      drawGrid(true);
    });
  });

  // Adapt visible row count smoothly when resizing across grid breakpoints while collapsed
  window.addEventListener("resize", () => {
    const nextLimit = getInitialLimit();
    if (nextLimit !== lastLimit && !isExpanded) {
      drawGrid(false);
      refreshScroll();
    }
  });

  drawGrid(false);
}

/* -------------------------------------------------------------------------
   04 / Skills & Technologies Matrix
   ------------------------------------------------------------------------- */
export function renderSkills() {
  const tracksEl = document.getElementById("skills-core-tracks");
  const filtersEl = document.getElementById("skills-filters");
  const gridEl = document.getElementById("skills-container");
  const countEl = document.getElementById("skills-count-label");
  if (!filtersEl || !gridEl) return;

  if (tracksEl && Array.isArray(coreTracks)) {
    tracksEl.innerHTML = coreTracks
      .map(
        (track) => `
      <article class="core-track-card core-track-card--${esc(track.accent)}">
        <div class="core-track-card__top">
          <h3 class="core-track-card__title">${esc(track.title)}</h3>
          <span class="core-track-card__index">TRACK ${esc(track.index)}</span>
        </div>
        <p class="core-track-card__summary">${esc(track.summary)}</p>
        <div class="core-track-card__tags">
          ${track.items
            .map(
              (item) =>
                `<span class="tag ${
                  track.accent === "starlight" ? "tag--starlight" : "tag--accent"
                }">${esc(item)}</span>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  const groups = skillGroups?.length
    ? skillGroups
    : ["All", ...new Set(skills.map((s) => s.group))];
  let activeGroup = "All";

  const drawSkills = (animate = false) => {
    const filtered =
      activeGroup === "All" ? skills : skills.filter((s) => s.group === activeGroup);

    const techTotal = new Set(filtered.flatMap((s) => s.items)).size;
    if (countEl) {
      countEl.textContent = `${techTotal} ${
        techTotal === 1 ? "Technology" : "Technologies"
      } · ${filtered.length} ${filtered.length === 1 ? "Domain" : "Domains"}`;
    }

    gridEl.innerHTML = filtered
      .map(
        (cat, idx) => `
      <article class="skill-cell ${cat.wide ? "skill-cell--wide" : ""} ${
          cat.accent ? `skill-cell--${esc(cat.accent)}` : ""
        }">
        <div class="skill-cell__top">
          <div class="skill-cell__meta">
            <span class="skill-cell__index">${String(idx + 1).padStart(2, "0")}</span>
            <h3 class="skill-cell__title">${esc(cat.title)}</h3>
            <div class="skill-cell__badge-row">
              <span class="skill-cell__group">${esc(cat.group)}</span>
              ${
                cat.badge
                  ? `<span class="tag ${
                      cat.accent === "starlight" ? "tag--starlight" : "tag--accent"
                    }">${esc(cat.badge)}</span>`
                  : ""
              }
            </div>
          </div>
          ${
            cat.iconKey
              ? `<div class="skill-cell__icon">${icon(cat.iconKey)}</div>`
              : cat.icon
              ? `<div class="skill-cell__icon"><img src="${esc(
                  cat.icon
                )}" alt="" loading="lazy" /></div>`
              : ""
          }
        </div>
        ${
          cat.summary
            ? `<p class="skill-cell__summary">${esc(cat.summary)}</p>`
            : ""
        }
        <div class="skill-cell__tags">
          ${cat.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
        </div>
        ${
          cat.sourceUrl
            ? `<div class="skill-cell__footer">
                 <a href="${esc(cat.sourceUrl)}" target="_blank" rel="noopener noreferrer"
                    class="btn btn--ghost btn--sm">
                   <span>${esc(cat.sourceLabel || "Reference")}</span>
                   ${icon("arrowUpRight")}
                 </a>
               </div>`
            : ""
        }
      </article>`
      )
      .join("");

    if (animate) {
      animateFilteredItems("#skills-container .skill-cell");
      refreshScroll();
    }
  };

  filtersEl.innerHTML = groups
    .map(
      (grp) => `
    <button type="button" role="tab" aria-selected="${grp === activeGroup}"
            class="filter-pill ${grp === activeGroup ? "is-active" : ""}"
            data-group="${esc(grp)}">
      ${esc(grp)}
    </button>`
    )
    .join("");

  filtersEl.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeGroup = pill.dataset.group;
      filtersEl.querySelectorAll(".filter-pill").forEach((p) => {
        const match = p.dataset.group === activeGroup;
        p.classList.toggle("is-active", match);
        p.setAttribute("aria-selected", String(match));
      });
      drawSkills(true);
    });
  });

  drawSkills(false);

  // Render Areas of Interest strip directly below the unified skills grid
  const aiInterestsEl = document.getElementById("ai-interests-container");
  if (aiInterestsEl && Array.isArray(areasOfInterest) && areasOfInterest.length) {
    aiInterestsEl.innerHTML = `
      <span class="ai-interests__label">Areas of Interest</span>
      ${areasOfInterest
        .map((interest) => `<span class="tag">${esc(interest)}</span>`)
        .join("")}
    `;
  }
}

/* -------------------------------------------------------------------------
   05 / Professional Experience Meridian Timeline (Auto-adapts to future entries)
   ------------------------------------------------------------------------- */
export function renderExperience() {
  const filtersEl = document.getElementById("experience-filters");
  const container = document.getElementById("experience-container");
  if (!container) return;

  if (!experiences.length) {
    filtersEl?.classList.add("hidden");
    container.innerHTML = `
      <article class="exp-entry" data-reveal>
        <span class="exp-entry__node exp-entry__node--live" aria-hidden="true"></span>
        <div class="exp-entry__header">
          <div>
            <h3 class="exp-entry__role">${esc(experienceMeta.emptyTitle)}</h3>
            <p class="exp-entry__org">${esc(profile.degreeLabel)}</p>
          </div>
          <div class="exp-entry__meta">
            <span class="tag tag--accent">Currently Seeking</span>
          </div>
        </div>
        <p class="exp-entry__summary">${esc(experienceMeta.emptySummary)}</p>
        <div class="project-tags" style="margin-bottom: 0;">
          ${experienceMeta.openRoles
            .map((role) => `<span class="tag tag--starlight">${esc(role)}</span>`)
            .join("")}
        </div>
        <div class="exp-empty-actions">
          <a href="#contact" class="btn btn--primary btn--sm" data-cursor="CONNECT">
            <span>Get in Touch</span>
            ${icon("arrowRight")}
          </a>
          <span class="exp-schema-note">Future roles render automatically from <code>data/experience.js</code></span>
        </div>
      </article>
    `;
    return;
  }

  const types = ["All", ...new Set(experiences.map((e) => e.type))];
  let activeType = "All";

  const drawEntries = (animate = false) => {
    const filtered =
      activeType === "All"
        ? experiences
        : experiences.filter((e) => e.type === activeType);

    container.innerHTML = filtered
      .map(
        (exp) => `
      <article class="exp-entry">
        <span class="exp-entry__node ${
          exp.current ? "exp-entry__node--live" : ""
        }" aria-hidden="true"></span>
        <div class="exp-entry__header">
          <div>
            <h3 class="exp-entry__role">${esc(exp.role)}</h3>
            <p class="exp-entry__org">${esc(exp.organization)}</p>
          </div>
          <div class="exp-entry__meta">
            <span class="tag tag--accent">${esc(exp.type)}</span>
            <span>${esc(exp.period)}</span>
            ${exp.location ? `<span>· ${esc(exp.location)}</span>` : ""}
          </div>
        </div>
        <p class="exp-entry__summary">${esc(exp.summary)}</p>
        ${
          exp.highlights?.length
            ? `<ul class="exp-entry__highlights">${exp.highlights
                .map((h) => `<li>${esc(h)}</li>`)
                .join("")}</ul>`
            : ""
        }
        <div class="exp-entry__footer">
          <div class="skill-cell__tags">
            ${(exp.skills || []).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          </div>
          ${
            exp.links?.length
              ? `<div class="project-actions">${exp.links
                  .map(
                    (l) =>
                      `<a href="${esc(
                        l.url
                      )}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm"><span>${esc(
                        l.label
                      )}</span>${icon("external")}</a>`
                  )
                  .join("")}</div>`
              : ""
          }
        </div>
      </article>`
      )
      .join("");

    if (animate) {
      animateFilteredItems("#experience-container .exp-entry");
      refreshScroll();
    }
  };

  if (filtersEl && types.length > 2) {
    filtersEl.classList.remove("hidden");
    filtersEl.innerHTML = types
      .map(
        (t) => `
      <button type="button" role="tab" aria-selected="${t === activeType}"
              class="filter-pill ${t === activeType ? "is-active" : ""}" data-type="${esc(t)}">
        ${esc(t)}
      </button>`
      )
      .join("");
    filtersEl.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeType = pill.dataset.type;
        filtersEl.querySelectorAll(".filter-pill").forEach((p) => {
          const match = p.dataset.type === activeType;
          p.classList.toggle("is-active", match);
          p.setAttribute("aria-selected", String(match));
        });
        drawEntries(true);
      });
    });
  }

  drawEntries(false);
}

/* -------------------------------------------------------------------------
   06 / Certifications & Achievements (Single Wide Plate vs Adaptive Grid)
   ------------------------------------------------------------------------- */
export function renderCertifications() {
  const filtersEl = document.getElementById("cert-filters");
  const container = document.getElementById("cert-container");
  if (!container) return;

  const categories = ["All", ...new Set(certifications.map((c) => c.category))];
  let activeCat = "All";

  const drawCerts = (animate = false) => {
    const filtered =
      activeCat === "All"
        ? certifications
        : certifications.filter((c) => c.category === activeCat);

    container.classList.toggle("cert-grid--single", filtered.length === 1);

    container.innerHTML = filtered
      .map(
        (cert, idx) => `
      <article class="cert-plate" data-reveal>
        ${
          cert.image
            ? `<button type="button" class="cert-plate__preview" data-cert-idx="${idx}"
                       aria-label="Open full preview for ${esc(cert.title)}" data-cursor="VIEW">
                 <img src="${esc(cert.image)}" alt="${esc(cert.title)} issued by ${esc(
                cert.org
              )}" loading="lazy" />
               </button>`
            : cert.embedUrl
            ? `<button type="button" class="cert-plate__preview" data-cert-idx="${idx}"
                       aria-label="Open verified ${esc(cert.org)} certificate for ${esc(cert.title)}" data-cursor="VIEW">
                 <div class="cert-embed-plate">
                   <div class="cert-embed-plate__badge">H<span>■</span></div>
                   <p class="cert-embed-plate__org">${esc(cert.org)}</p>
                   <p class="cert-embed-plate__heading">Certificate of Accomplishment</p>
                   <p class="cert-embed-plate__ribbon">${esc(cert.title)}</p>
                   <p class="cert-embed-plate__name">${esc(profile.name)}</p>
                   <p class="cert-embed-plate__meta">${esc(cert.date)}${
                cert.credentialId ? ` · ID ${esc(cert.credentialId)}` : ""
              }</p>
                 </div>
               </button>`
            : ""
        }
        <div class="cert-plate__body">
          <div class="cert-plate__top">
            <span class="tag tag--accent">${esc(cert.category)}</span>
            <span class="cert-plate__date">${esc(cert.date)}</span>
          </div>
          <h3 class="cert-plate__title">${esc(cert.title)}</h3>
          <p class="cert-plate__org">${esc(cert.org)}${
            cert.credentialId ? ` · ID ${esc(cert.credentialId)}` : ""
          }</p>
          ${
            cert.summary
              ? `<p class="cert-plate__summary">${esc(cert.summary)}</p>`
              : ""
          }
          ${
            cert.courses?.length
              ? `<div class="cert-plate__courses">${cert.courses
                  .map((course) => `<span class="tag">${esc(course)}</span>`)
                  .join("")}</div>`
              : ""
          }
          <div class="cert-plate__actions">
            ${
              cert.image || cert.embedUrl
                ? `<button type="button" class="btn btn--primary btn--sm" data-cert-idx="${idx}">
                     ${icon("eye")}<span>View Certificate</span>
                   </button>`
                : ""
            }
            ${
              cert.verifyUrl
                ? `<a href="${esc(
                    cert.verifyUrl
                  )}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">
                     <span>Verify Credential</span>${icon("external")}
                   </a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");

    container.querySelectorAll("[data-cert-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        openCertModal(filtered[Number(el.dataset.certIdx)], el);
      });
    });

    if (animate) {
      animateFilteredItems("#cert-container .cert-plate");
      refreshScroll();
    }
  };

  if (filtersEl && categories.length > 2) {
    filtersEl.classList.remove("hidden");
    filtersEl.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" role="tab" aria-selected="${cat === activeCat}"
              class="filter-pill ${cat === activeCat ? "is-active" : ""}" data-cat="${esc(cat)}">
        ${esc(cat)}
      </button>`
      )
      .join("");
    filtersEl.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCat = pill.dataset.cat;
        filtersEl.querySelectorAll(".filter-pill").forEach((p) => {
          const match = p.dataset.cat === activeCat;
          p.classList.toggle("is-active", match);
          p.setAttribute("aria-selected", String(match));
        });
        drawCerts(true);
      });
    });
  }

  drawCerts(false);
}

/* -------------------------------------------------------------------------
   07 / Education & Academic Journey
   ------------------------------------------------------------------------- */
export function renderEducation() {
  const banner = document.getElementById("edu-degree-banner");
  const container = document.getElementById("edu-container");
  const controls = document.getElementById("edu-controls");
  const prevBtn = document.getElementById("edu-prev");
  const nextBtn = document.getElementById("edu-next");
  if (!container) return;

  if (banner) {
    banner.innerHTML = `${esc(educationMeta.degree)} — <span>${esc(
      educationMeta.major
    )}${educationMeta.period ? ` (${esc(educationMeta.period)})` : ""}${
      educationMeta.cgpa ? ` · CGPA ${esc(educationMeta.cgpa)}` : ""
    } · ${esc(educationMeta.status)}</span>`;
  }

  const scrollable = education.length > 3;
  container.classList.toggle("edu-track--scrollable", scrollable);
  if (controls) controls.classList.toggle("hidden", !scrollable);

  if (prevBtn && nextBtn && scrollable) {
    prevBtn.innerHTML = icon("chevronLeft");
    nextBtn.innerHTML = icon("chevronRight");
    prevBtn.addEventListener("click", () =>
      container.scrollBy({ left: -380, behavior: "smooth" })
    );
    nextBtn.addEventListener("click", () =>
      container.scrollBy({ left: 380, behavior: "smooth" })
    );
  }

  container.innerHTML = education
    .map(
      (term) => `
    <article class="edu-card ${term.current ? "edu-card--current" : ""}" data-reveal>
      <div class="edu-card__top">
        <span class="edu-card__index">TERM ${esc(term.index)}</span>
        <span class="tag ${term.current ? "tag--accent" : ""}">${esc(term.status)}</span>
      </div>
      <div>
        <h3 class="edu-card__sem">${esc(term.semester)}</h3>
        <p class="edu-card__date">${esc(term.date)}</p>
      </div>
      <ul class="edu-card__courses">
        ${term.courses.map((c) => `<li>${esc(c)}</li>`).join("")}
      </ul>
    </article>`
    )
    .join("");
}

/* -------------------------------------------------------------------------
   08 / Contact Channels + Copy Email + Mailto Composer
   ------------------------------------------------------------------------- */
export function renderContact() {
  const container = document.getElementById("contact-channels");
  const emailLabel = document.getElementById("composer-email-label");
  if (emailLabel) emailLabel.textContent = profile.email;

  if (container) {
    container.innerHTML = contactChannels
      .map(
        (ch) => `
      <div class="contact-row">
        <div class="contact-row__icon">${icon(ch.icon)}</div>
        <div>
          <p class="contact-row__name">${esc(ch.name)}</p>
          <p class="contact-row__handle">${esc(ch.handle)}</p>
        </div>
        <div class="contact-row__actions">
          ${
            ch.copyValue
              ? `<button type="button" class="icon-action-btn" data-copy="${esc(
                  ch.copyValue
                )}" aria-label="Copy ${esc(ch.name)}" title="Copy ${esc(ch.name)}">
                   ${icon("copy")}
                 </button>`
              : ""
          }
          <a href="${esc(ch.link)}" target="_blank" rel="noopener noreferrer"
             class="btn btn--ghost btn--sm">
            <span>${esc(ch.buttonText)}</span>
            ${icon("arrowUpRight")}
          </a>
        </div>
      </div>`
      )
      .join("");

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(value);
          btn.innerHTML = icon("check");
          showToast(`Copied ${value}`);
          setTimeout(() => {
            btn.innerHTML = icon("copy");
          }, 1800);
        } catch {
          showToast(`Email: ${value}`);
        }
      });
    });
  }

  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !subject || !message) {
      showToast("Please complete all fields before composing.");
      return;
    }

    const fullBody = `Hi Ankit,\n\n${message}\n\n— ${name}`;
    const mailtoUrl = `mailto:${encodeURIComponent(
      profile.email
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;

    window.location.href = mailtoUrl;
    showToast("Opening your email client...");
    form.reset();
  });
}
