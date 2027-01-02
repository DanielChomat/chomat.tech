// Scroll entrances (styles/components/reveal.css). Everything is visible by
// default: only [data-reveal] elements still below the viewport are held back,
// and they play once as they come in.

const initReveal = (): void => {
    const [navigation] = performance.getEntriesByType("navigation");
    // Going back must land on a visible tile, or the cover has nothing to shrink into.
    const returning =
        navigation instanceof PerformanceNavigationTiming && navigation.type === "back_forward";
    if (returning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
        (entries) => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                target.classList.remove("is-waiting");
                observer.unobserve(target);
            }
        },
        { rootMargin: "0px 0px -40px 0px" }
    );
    // Every rect is read before any class is written, so layout runs once.
    const below = Array.from(document.querySelectorAll("[data-reveal]")).filter(
        (element) => element.getBoundingClientRect().top > window.innerHeight
    );
    for (const element of below) {
        element.classList.add("reveal", "is-waiting");
        observer.observe(element);
    }
};

initReveal();
