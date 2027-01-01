// Behaviour for HeroStage.astro: app rotation and its countdown bar, picking an
// app, and the name's tap toggle. Any [data-hero-pick="<app id>"] on the page
// picks too. The inline script there defines showApp and picks the first app.

type Hero = HTMLElement & { showApp: (id: string) => void };

const ROTATE_MS = 6000;

const initHero = (hero: Hero): void => {
    const picks = Array.from(hero.querySelectorAll<HTMLButtonElement>("button[data-app]"));
    const nameButton = hero.querySelector<HTMLButtonElement>("[data-hero-name]");
    const phone = hero.querySelector<HTMLElement>("[data-hero-phone]");
    const countdown = hero.querySelector<HTMLElement>("[data-hero-timer]");
    countdown?.style.setProperty("--rotate-duration", `${ROTATE_MS}ms`);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    // Set for good once the visitor touches the phone or picks an app.
    let stopped = false;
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
        window.clearTimeout(timer);
        if (countdown) countdown.hidden = true;
        if (stopped || hovered || focused || reducedMotion.matches || document.hidden) return;
        if (countdown) {
            // A reflow between hiding and showing restarts the bar's animation.
            void countdown.offsetWidth;
            countdown.hidden = false;
        }
        timer = window.setTimeout(() => {
            showNext();
            syncRotation();
        }, ROTATE_MS);
    };

    const stopRotation = (): void => {
        stopped = true;
        syncRotation();
    };
    const pickApp = (id: string | undefined): void => {
        if (!picks.some((pick) => pick.dataset.app === id)) return;
        stopRotation();
        if (id) hero.showApp(id);
    };

    for (const pick of picks) {
        pick.addEventListener("click", () => pickApp(pick.dataset.app));
    }
    // Click covers taps and keyboard presses of the buttons on the screen.
    phone?.addEventListener("click", stopRotation);
    document.addEventListener("click", (event) => {
        const { target, defaultPrevented, metaKey, ctrlKey, shiftKey, altKey } = event;
        // A modified click opens the link elsewhere, so this page stays as it is.
        if (defaultPrevented || metaKey || ctrlKey || shiftKey || altKey) return;
        if (!(target instanceof Element)) return;
        const link = target.closest<HTMLElement>("[data-hero-pick]");
        if (link) pickApp(link.dataset.heroPick);
    });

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
