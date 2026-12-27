/**
 * Precision Observatory Reticle Cursor (pointer-fine desktop only).
 * Replaces heavy particle trails with a calm, damped brass reticle
 * that expands with contextual labels over interactive targets.
 */
export function initCursor() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReduced || !finePointer) return;

  const root = document.getElementById("obs-cursor");
  const dot = document.getElementById("obs-cursor-dot");
  const ring = document.getElementById("obs-cursor-ring");
  const label = document.getElementById("obs-cursor-label");
  if (!root || !dot || !ring || !label) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let rafId = null;
  let visible = false;

  const render = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    rafId = requestAnimationFrame(render);
  };

  const onMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      root.classList.add("is-visible");
      if (!rafId) rafId = requestAnimationFrame(render);
    }

    const target = e.target.closest(
      "[data-cursor], a, button, input, textarea, [role='button']"
    );

    if (!target) {
      root.classList.remove("is-hover", "is-labeled");
      label.textContent = "";
      return;
    }

    const customLabel = target.dataset?.cursor;
    if (customLabel) {
      root.classList.add("is-labeled");
      root.classList.remove("is-hover");
      label.textContent = customLabel;
    } else {
      root.classList.add("is-hover");
      root.classList.remove("is-labeled");
      label.textContent = "";
    }
  };

  const onLeave = () => {
    visible = false;
    root.classList.remove("is-visible", "is-hover", "is-labeled");
    label.textContent = "";
  };

  const onResetState = () => {
    root.classList.remove("is-hover", "is-labeled");
    label.textContent = "";
  };

  window.addEventListener("mousemove", onMove, { passive: true });
  window.addEventListener("scroll", onResetState, { passive: true });
  document.addEventListener("mouseleave", onLeave);
  document.addEventListener("click", (e) => {
    if (e.target.closest("a[href^='#']")) onResetState();
  });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("scroll", onResetState);
    document.removeEventListener("mouseleave", onLeave);
  };
}
