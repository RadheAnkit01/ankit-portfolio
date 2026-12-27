/**
 * Unified Motion Engine — Lenis 1.3.32 + GSAP 3.15.1 + ScrollTrigger + SplitText.
 * Single ticker, safe CDN fallback, reduced-motion compliant, modal pause/resume.
 */
let lenisInstance = null;
let gsapRef = null;
let scrollTriggerRef = null;

export async function initMotion() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Always keep magnetic buttons & spotlight tracking functional even without CDN
  initSpotlights();
  if (!prefersReduced) initMagneticButtons();

  if (prefersReduced) {
    return { pauseScroll, resumeScroll, scrollToTarget, refreshScroll };
  }

  try {
    const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/SplitText"),
      import("lenis"),
    ]);

    gsapRef = gsap;
    scrollTriggerRef = ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    // Initialize Lenis synced onto GSAP's ticker (single RAF loop)
    lenisInstance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisInstance.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Signal CSS that reveal engine is alive
    document.documentElement.classList.add("motion-ready");

    // 1. Hero monument entrance (word-level mask reveal for clean responsive wrapping)
    const heroName = document.querySelector(".hero__title");
    if (heroName) {
      const split = new SplitText(heroName, { type: "words, lines", mask: "lines" });
      gsap.from(split.words, {
        yPercent: 112,
        opacity: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.055,
        delay: 0.06,
      });
    }

    gsap.from(
      [".hero__eyebrow", ".hero__identity", ".hero__lead", ".hero__sub", ".hero__actions > *", ".hero__footer"],
      {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.07,
        delay: 0.25,
        clearProps: "transform",
      }
    );

    // 2. Scroll-triggered reveals (fast & crisp so content never lingers dimmed)
    const revealEls = gsap.utils.toArray("[data-reveal]");
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.62,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    });

    // 3. Meridian scroll progress fill
    const meridianFill = document.getElementById("meridian-fill");
    if (meridianFill) {
      gsap.to(meridianFill, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    }

    // 4. Experience timeline vertical spine draw
    const spineFill = document.getElementById("experience-spine-fill");
    const expSection = document.getElementById("experience");
    if (spineFill && expSection) {
      gsap.to(spineFill, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: expSection,
          start: "top 72%",
          end: "bottom 65%",
          scrub: 0.25,
        },
      });
    }

    // 5. Subtle parallax drift on alternating device stages
    gsap.utils.toArray(".device-stack").forEach((stack) => {
      gsap.fromTo(
        stack,
        { y: 20 },
        {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: stack,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    });

    // Recompute trigger bounds after webfonts finish settling
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  } catch (err) {
    console.warn("Motion libraries unavailable; displaying static layout cleanly.", err);
    document.documentElement.classList.remove("motion-ready");
  }

  return { pauseScroll, resumeScroll, scrollToTarget, refreshScroll };
}

export function pauseScroll() {
  lenisInstance?.stop();
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

export function resumeScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  lenisInstance?.start();
}

export function scrollToTarget(selectorOrEl) {
  const target =
    typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -72, duration: 1.1 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function refreshScroll() {
  if (scrollTriggerRef) {
    requestAnimationFrame(() => scrollTriggerRef.refresh());
  }
}

/** Smooth spring-damped magnetic pull on primary buttons */
function initMagneticButtons() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const strength = 0.24;
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/** Pointer-tracking radial sheen inside project spreads & skill cells */
export function initSpotlights() {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".project-spread, .skill-cell");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, { passive: true });
}

export function animateFilteredItems(selector) {
  if (!gsapRef) return;
  const items = gsapRef.utils.toArray(selector);
  if (!items.length) return;
  gsapRef.fromTo(
    items,
    { opacity: 0, y: 16, scale: 0.985 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.45,
      ease: "power2.out",
      stagger: 0.025,
      clearProps: "transform",
    }
  );
}
