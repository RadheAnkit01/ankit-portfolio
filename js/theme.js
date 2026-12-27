/**
 * Centralized Theme System — Light / Dark / System (Default: System).
 * Persists explicit user choice in localStorage, responds live to OS
 * prefers-color-scheme changes when "system" is active, and keeps all
 * switcher UIs (header dropdown + mobile segmented pill) synchronized.
 */
import { icon } from "./icons.js";

const STORAGE_KEY = "obs-theme";
const VALID_PREFS = ["light", "dark", "system"];
const THEME_META = {
  light: { label: "Light", icon: "sun", metaColor: "#f4efe4" },
  dark: { label: "Dark", icon: "moon", metaColor: "#05060a" },
  system: { label: "System", icon: "monitor" },
};

const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
let currentPref = "system";
let currentResolved = "dark";
let changeCallback = null;

export function getThemePref() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return VALID_PREFS.includes(saved) ? saved : "system";
  } catch {
    return "system";
  }
}

export function resolveTheme(pref = currentPref) {
  if (pref === "light" || pref === "dark") return pref;
  return darkMedia.matches ? "dark" : "light";
}

export function getResolvedTheme() {
  return currentResolved;
}

function applyTheme(pref, { animate = false, notify = true } = {}) {
  const safePref = VALID_PREFS.includes(pref) ? pref : "system";
  const resolved = resolveTheme(safePref);
  currentPref = safePref;
  currentResolved = resolved;

  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    clearTimeout(applyTheme._timer);
    applyTheme._timer = setTimeout(() => root.classList.remove("theme-transition"), 360);
  }

  root.dataset.themePref = safePref;
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", THEME_META[resolved].metaColor);
  }

  syncSwitcherUI();
  if (notify) changeCallback?.(resolved, safePref);
}

export function setTheme(pref, { animate = true } = {}) {
  const safePref = VALID_PREFS.includes(pref) ? pref : "system";
  try {
    localStorage.setItem(STORAGE_KEY, safePref);
  } catch {
    // Ignore storage failures in restricted contexts
  }
  applyTheme(safePref, { animate, notify: true });
}

function syncSwitcherUI() {
  const triggerIcon = document.getElementById("theme-trigger-icon");
  const triggerBtn = document.getElementById("theme-trigger");
  if (triggerIcon) {
    triggerIcon.innerHTML = icon(THEME_META[currentPref].icon);
  }
  if (triggerBtn) {
    triggerBtn.setAttribute(
      "aria-label",
      `Theme: ${THEME_META[currentPref].label}${
        currentPref === "system" ? ` (${currentResolved})` : ""
      }. Change theme.`
    );
    triggerBtn.setAttribute("title", `Theme: ${THEME_META[currentPref].label}`);
  }

  // Update both header dropdown options and mobile drawer segmented pill
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    const active = btn.dataset.themeChoice === currentPref;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  const osHint = document.getElementById("theme-system-state");
  if (osHint) {
    osHint.textContent = darkMedia.matches ? "Dark OS" : "Light OS";
  }
}

function renderSwitchers() {
  const desktopMount = document.getElementById("theme-switcher-mount");
  if (desktopMount) {
    desktopMount.innerHTML = `
      <div class="theme-menu" id="theme-menu">
        <button type="button" class="theme-trigger" id="theme-trigger"
                aria-haspopup="true" aria-expanded="false" aria-controls="theme-popover"
                data-cursor="THEME">
          <span class="theme-trigger__icon" id="theme-trigger-icon"></span>
        </button>
        <div class="theme-popover" id="theme-popover" role="radiogroup" aria-label="Color theme" aria-hidden="true">
          ${VALID_PREFS.map((mode) => {
            const meta = THEME_META[mode];
            const sub =
              mode === "system"
                ? `<span class="theme-option__sub" id="theme-system-state"></span>`
                : "";
            return `
            <button type="button" class="theme-option" role="radio" aria-checked="false"
                    data-theme-choice="${mode}">
              <span class="theme-option__icon">${icon(meta.icon)}</span>
              <span class="theme-option__text">
                <span>${meta.label}</span>
                ${sub}
              </span>
              <span class="theme-option__dot" aria-hidden="true"></span>
            </button>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  const mobileMount = document.getElementById("mobile-theme-mount");
  if (mobileMount) {
    mobileMount.innerHTML = `
      <div class="theme-segment" role="radiogroup" aria-label="Color theme">
        ${VALID_PREFS.map(
          (mode) => `
        <button type="button" class="theme-segment__btn" role="radio" aria-checked="false"
                data-theme-choice="${mode}">
          ${icon(THEME_META[mode].icon)}
          <span>${THEME_META[mode].label}</span>
        </button>`
        ).join("")}
      </div>
    `;
  }
}

export function initTheme({ onChange } = {}) {
  changeCallback = onChange || null;
  renderSwitchers();

  const saved = getThemePref();
  applyTheme(saved, { animate: false, notify: false });

  // Dropdown open/close interactions
  const menu = document.getElementById("theme-menu");
  const trigger = document.getElementById("theme-trigger");
  const popover = document.getElementById("theme-popover");

  const setOpen = (open) => {
    if (!menu || !trigger || !popover) return;
    menu.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    popover.setAttribute("aria-hidden", String(!open));
  };

  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = menu?.classList.contains("is-open");
    setOpen(!isOpen);
  });

  document.addEventListener("click", (e) => {
    if (menu?.classList.contains("is-open") && !menu.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.classList.contains("is-open")) {
      setOpen(false);
      trigger?.focus({ preventScroll: true });
    }
  });

  // Wire all theme buttons (desktop dropdown + mobile segmented pill)
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(btn.dataset.themeChoice, { animate: true });
      setOpen(false);
    });
  });

  // Live OS color-scheme listener (active when System is selected)
  const onOsChange = () => {
    if (currentPref === "system") {
      applyTheme("system", { animate: true, notify: true });
    } else {
      syncSwitcherUI();
    }
  };
  if (typeof darkMedia.addEventListener === "function") {
    darkMedia.addEventListener("change", onOsChange);
  }

  return {
    getThemePref: () => currentPref,
    getResolvedTheme: () => currentResolved,
    setTheme,
  };
}
