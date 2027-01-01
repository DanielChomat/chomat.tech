// Behaviour of the working app screens (ScreenDph, ScreenEvens, ScreenPatrin).
// Initialises every instance on the page. The components also import the types and
// the calculator from here to render their defaults, so nothing may touch the DOM
// at import time outside the guard at the bottom. No copy lives here: both states
// of every screen are rendered at build time and only shown or hidden.

/** The keys of `VATNOW[lang].screen` fit, so a page can pass that object as it is. */
export type DphLabels = {
    /** Accessible name of the whole screen. */
    label: string;
    title: string;
    netTag: string;
    grossTag: string;
    /** Accessible name of the rate buttons. */
    rateLabel: string;
    commaLabel: string;
    /** Face of the decimal key, echoed in the typed price. Amounts keep ",". */
    decimalMark: string;
    deleteLabel: string;
};

export type DphRate = 21 | 12;

export type DphView = {
    typed: string;
    netWhole: string;
    netCents: string;
    off: string;
    added: string;
    grossWhole: string;
    grossCents: string;
};

const MAX_WHOLE_DIGITS = 7;
const MAX_DECIMALS = 2;

const groupThousands = (digits: string): string =>
    digits.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

const splitCents = (cents: number): { whole: string; cents: string } => ({
    whole: groupThousands(String(Math.floor(cents / 100))),
    cents: String(cents % 100).padStart(2, "0"),
});

const formatCents = (value: number): string => {
    const { whole, cents } = splitCents(value);
    return `${whole},${cents}`;
};

/** The typed price after a key press. `fresh` means a digit replaces the sample price. */
export const pressKey = (typed: string, key: string, fresh: boolean): string => {
    if (key === "del") return typed.slice(0, -1);
    const base = fresh ? "" : typed;
    const [whole = "", decimals] = base.split(",");
    if (key === ",") return decimals === undefined ? `${base || "0"},` : base;
    if (decimals !== undefined) return decimals.length < MAX_DECIMALS ? base + key : base;
    if (whole === "0") return key;
    return whole.length < MAX_WHOLE_DIGITS ? base + key : base;
};

/** Every figure on the DPH screen. Works in haléře, so the rows always add up. */
export const dphView = (typed: string, rate: DphRate, decimalMark = ","): DphView => {
    const [whole = "", decimals] = (typed || "0").split(",");
    const price = Number(whole) * 100 + Number((decimals ?? "").padEnd(MAX_DECIMALS, "0"));
    const net = Math.round((price * 100) / (100 + rate));
    const gross = Math.round((price * (100 + rate)) / 100);
    const netParts = splitCents(net);
    const grossParts = splitCents(gross);
    return {
        typed: groupThousands(whole) + (decimals === undefined ? "" : `${decimalMark}${decimals}`),
        netWhole: netParts.whole,
        netCents: netParts.cents,
        off: `−${formatCents(price - net)}`,
        added: `+${formatCents(gross - price)}`,
        grossWhole: grossParts.whole,
        grossCents: grossParts.cents,
    };
};

const all = <T extends Element = HTMLElement>(root: ParentNode, selector: string): T[] =>
    Array.from(root.querySelectorAll<T>(selector));

const initDph = (root: HTMLElement): void => {
    let typed = root.dataset.sxTyped ?? "0";
    let rate: DphRate = 21;
    let fresh = true;
    const rateButtons = all<HTMLButtonElement>(root, "[data-sx-rate]");

    const render = (): void => {
        const view = dphView(typed, rate, root.dataset.sxDecimal);
        for (const out of all(root, "[data-sx-out]")) {
            const next = view[out.dataset.sxOut as keyof DphView];
            if (out.textContent !== next) out.textContent = next;
        }
        for (const button of rateButtons) {
            button.setAttribute("aria-pressed", String(button.dataset.sxRate === String(rate)));
        }
    };

    for (const button of rateButtons) {
        button.addEventListener("click", () => {
            rate = button.dataset.sxRate === "12" ? 12 : 21;
            render();
        });
    }
    for (const button of all<HTMLButtonElement>(root, "[data-sx-key]")) {
        button.addEventListener("click", () => {
            typed = pressKey(typed, button.dataset.sxKey ?? "", fresh);
            fresh = false;
            render();
        });
    }
};

const initEvens = (root: HTMLElement): void => {
    const sheet = root.querySelector<HTMLElement>("[data-sx-sheet]");
    const pay = root.querySelector<HTMLButtonElement>("[data-sx-pay]");
    const status = root.querySelector<HTMLElement>("[data-sx-status]");
    const closeButton = root.querySelector<HTMLButtonElement>("[data-sx-close]");
    const markButton = root.querySelector<HTMLButtonElement>("[data-sx-mark]");
    if (!sheet || !pay || !status || !closeButton || !markButton) return;
    const tabs = all<HTMLButtonElement>(root, "[data-sx-tab]");

    // Everything behind the sheet is inert while it is open.
    const setSheet = (open: boolean): void => {
        sheet.hidden = !open;
        for (const child of Array.from(root.children)) {
            if (child !== sheet) child.toggleAttribute("inert", open);
        }
    };
    // preventScroll: the sheet is still sliding in, and focus would scroll the glass.
    const focus = (element: HTMLElement): void => element.focus({ preventScroll: true });
    const close = (): void => {
        setSheet(false);
        focus(pay);
    };

    pay.addEventListener("click", () => {
        setSheet(true);
        focus(closeButton);
    });
    closeButton.addEventListener("click", close);
    markButton.addEventListener("click", () => {
        setSheet(false);
        root.setAttribute("data-sx-settled", "");
        for (const element of all(root, "[data-sx-until-paid]")) element.hidden = true;
        for (const element of all(root, "[data-sx-once-paid]")) element.hidden = false;
        focus(status);
    });
    root.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || sheet.hidden) return;
        event.preventDefault();
        event.stopPropagation();
        close();
    });

    for (const tab of tabs) {
        tab.addEventListener("click", () => {
            for (const other of tabs) other.setAttribute("aria-pressed", String(other === tab));
            for (const panel of all(root, "[data-sx-panel]")) {
                panel.hidden = panel.dataset.sxPanel !== tab.dataset.sxTab;
            }
        });
    }
};

const initPatrin = (root: HTMLElement): void => {
    const walk = root.querySelector<HTMLButtonElement>("[data-sx-walk]");
    // Under reduced motion there are no animations, so this does nothing.
    walk?.addEventListener("click", () => {
        for (const animation of walk.getAnimations({ subtree: true })) {
            animation.cancel();
            animation.play();
        }
    });
};

const INITS: Record<string, (root: HTMLElement) => void> = {
    dph: initDph,
    evens: initEvens,
    patrin: initPatrin,
};

if (typeof document !== "undefined") {
    for (const root of all(document, "[data-sx]")) {
        INITS[root.dataset.sx ?? ""]?.(root);
        for (const button of all<HTMLButtonElement>(root, "button")) button.disabled = false;
    }
}
