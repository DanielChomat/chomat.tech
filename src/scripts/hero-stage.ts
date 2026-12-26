// Behaviour for HeroStage.astro: app rotation, picking an app, and the name's
// tap toggle. The inline script there defines showApp and picks the first app.

type Hero = HTMLElement & { showApp: (id: string) => void };

const ROTATE_MS = 6000;

const initHero = (hero: Hero): void => {
    const picks = Array.from(hero.querySelectorAll<HTMLButtonElement>("button[data-app]"));
    const nameButton = hero.querySelector<HTMLButtonElement>("[data-hero-name]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let picked = false;
    // Rotation also holds while the pointer or keyboard focus is on the hero.
    // Focus left behind by a click or tap does not count.
    const hasKeyboardFocus = (): boolean => hero.querySelector(":focus-visible") !== null;
    let hovered = hero.matches(":hover");
    let focused = hasKeyboardFocus();

    const showNext = (): void => {
        const current = picks.findIndex((pick) => pick.getAttribute("aria-pressed") === "true");
        const next = picks[(current + 1) % picks.length]?.dataset.app;
        if (next) hero.showApp(next);
    };

    // Restarts from scratch, so a returning tab gets a full interval.
    const syncRotation = (): void => {
        window.clearInterval(timer);
        if (picked || hovered || focused || reducedMotion.matches || document.hidden) return;
        timer = window.setInterval(showNext, ROTATE_MS);
    };

    for (const pick of picks) {
        pick.addEventListener("click", () => {
            picked = true;
            syncRotation();
            if (pick.dataset.app) hero.showApp(pick.dataset.app);
        });
    }

    nameButton?.addEventListener("click", () => {
        nameButton.setAttribute("aria-pressed", String(hero.classList.toggle("is-egg")));
    });

    const setHovered = (next: boolean): void => {
        hovered = next;
        syncRotation();
    };
    const setFocused = (next: boolean): void => {
        focused = next;
        syncRotation();
    };
    hero.addEventListener("pointerenter", () => setHovered(true));
    hero.addEventListener("pointerleave", () => setHovered(false));
    hero.addEventListener("focusin", () => setFocused(hasKeyboardFocus()));
    // A move within the hero fires focusin straight after.
    hero.addEventListener("focusout", () => setFocused(false));
    // :hover can be stale after a back/forward cache restore, so start
    // unhovered and leave it to the pointer events.
    window.addEventListener("pageshow", ({ persisted }) => {
        if (!persisted) return;
        hovered = false;
        focused = hasKeyboardFocus();
        syncRotation();
    });

    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);
    syncRotation();
};

const hero = document.querySelector<Hero>("[data-hero-stage]");
if (hero) initHero(hero);
