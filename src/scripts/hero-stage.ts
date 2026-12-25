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

    const showNext = (): void => {
        const current = picks.findIndex((pick) => pick.getAttribute("aria-pressed") === "true");
        const next = picks[(current + 1) % picks.length]?.dataset.app;
        if (next) hero.showApp(next);
    };

    // Restarts from scratch, so a returning tab gets a full interval.
    const syncRotation = (): void => {
        window.clearInterval(timer);
        if (picked || reducedMotion.matches || document.hidden) return;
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

    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);
    syncRotation();
};

const hero = document.querySelector<Hero>("[data-hero-stage]");
if (hero) initHero(hero);
