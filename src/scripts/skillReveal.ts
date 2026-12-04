/**
 * Smoothly reveals `[data-reveal]` containers as they scroll into view (CSS in animations.css).
 *
 * Uses compositor-only opacity + transform transitions with a low threshold (0.06) so
 * elements never remain stuck invisible during fast scrolling or anchor jumps.
 * Elements already at or above the viewport on load reveal immediately.
 */
const STAGGER_MS = 55;
const MAX_STAGGER_STEPS = 4;
const REVEAL_CLASS = "js-reveal";

export function initSkillReveal(): () => void {
  const root = document.documentElement;
  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

  if (targets.length === 0 || !("IntersectionObserver" in window)) {
    root.classList.remove(REVEAL_CLASS);
    return () => {};
  }

  const reveal = (el: HTMLElement, delayMs = 0) => {
    el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    el.classList.add("is-revealed");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const appearing = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

      appearing.forEach((el, index) => {
        reveal(el, Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS);
        observer.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -4% 0px", threshold: 0.06 }
  );

  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      reveal(el, 0);
    } else {
      observer.observe(el);
    }
  }

  root.setAttribute("data-reveal-ready", "");

  return () => {
    observer.disconnect();
    root.classList.remove(REVEAL_CLASS);
  };
}
