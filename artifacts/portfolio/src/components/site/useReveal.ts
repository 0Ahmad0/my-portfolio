import { useEffect, type DependencyList } from "react";

/**
 * Fades [data-reveal] elements up as they scroll into view. Only elements that
 * start below the fold are hidden, so nothing visible on load ever blinks, and
 * nothing is hidden at all without JS or with reduced motion.
 */
export function useReveal(deps: DependencyList) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not(.revealed)")].filter(
      (el) => el.classList.contains("reveal-wait") || el.getBoundingClientRect().top > innerHeight,
    );
    const io = new IntersectionObserver(
      (entries) => {
        // Siblings arriving together cascade, 70ms apart.
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 70}ms`);
            el.classList.add("revealed");
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of waiting) {
      el.classList.add("reveal-wait");
      io.observe(el);
    }
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
