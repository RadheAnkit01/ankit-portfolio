/**
 * The Digital Observatory — Unified Entry Orchestrator
 * Boots data-driven renderers, modals, navigation spy, mobile drawer,
 * motion engine (Lenis + GSAP), custom cursor, and lazy 3D armillary sphere.
 */
import { projects } from "../data/projects.js";
import {
  renderChrome,
  renderHero,
  renderAbout,
  renderProjects,
  renderGallery,
  renderSkills,
  renderExperience,
  renderCertifications,
  renderEducation,
  renderContact,
} from "./renderers.js";
import { initModals } from "./modals.js";
import { initMotion, pauseScroll, resumeScroll, scrollToTarget } from "./motion.js";
import { initCursor } from "./cursor.js";
import { initObservatory3D } from "./observatory3d.js";
import { initTheme } from "./theme.js";

function initNavigationAndDrawer() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const meridianIndex = document.getElementById("meridian-index");
  const sections = document.querySelectorAll("section[data-chapter]");
  const navLinks = document.querySelectorAll("[data-nav-id]");

  const onScrollHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  // Reliable viewport-anchor scroll spy (handles very tall sections like #projects accurately)
  const setActiveChapter = (sectionId, chapterNum) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.navId === sectionId);
    });
    if (meridianIndex && chapterNum) {
      meridianIndex.textContent = chapterNum;
    }
  };

  const updateActiveSection = () => {
    const anchorY = window.innerHeight * 0.36;
    let activeSec = sections[0];
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= anchorY) {
        activeSec = sec;
      }
    }
    if (activeSec) {
      setActiveChapter(activeSec.id, activeSec.dataset.chapter);
    }
  };
  updateActiveSection();
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection, { passive: true });

  // Mobile drawer open / close
  const setDrawerOpen = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("is-open", open);
    header?.classList.toggle("is-drawer-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    if (open) pauseScroll();
    else resumeScroll();
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isOpen);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920 && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  // Unified smooth anchor routing
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    if (drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
    scrollToTarget(target);
  });
}

async function boot() {
  let observatory = null;

  // 1. Initialize centralized theme system first (syncs switcher UI & OS listener)
  const themeCtrl = initTheme({
    onChange: (resolved) => {
      observatory?.setTheme?.(resolved);
    },
  });

  // 2. Synchronous critical DOM render (instant First Contentful Paint)
  renderChrome();
  renderHero();
  renderAbout();
  renderProjects({
    onHover: (idx) => observatory?.focusProject(idx),
  });
  renderGallery();
  renderSkills();
  renderExperience();
  renderCertifications();
  renderEducation();
  renderContact();
  initModals();
  initNavigationAndDrawer();
  initCursor();

  // 3. Smooth scroll & scroll-triggered motion engine
  await initMotion();

  // 4. Progressive enhancement: Background 3D Armillary Observatory (non-blocking)
  initObservatory3D({
    projectCount: projects.length,
    initialTheme: themeCtrl.getResolvedTheme(),
  }).then((ctrl) => {
    observatory = ctrl;
    // Sync in case theme changed while Three.js loaded
    observatory?.setTheme?.(themeCtrl.getResolvedTheme());
  });
}

document.addEventListener("DOMContentLoaded", boot);
