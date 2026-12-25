// Display helpers shared across content-rendering components.

export type Interval = { start: Date; end: Date | "present" };

const year = (d: Date): number => d.getFullYear();

export const formatInterval = (iv: Interval): string => {
    const startY = year(iv.start);
    if (iv.end === "present") return `${startY}–now`;
    return `${startY}–${year(iv.end)}`;
};

const shortEnd = (end: Date | "present"): string =>
    end === "present" ? "now" : String(year(end) % 100).padStart(2, "0");

/** "2019–21", "2025–now". */
export const formatShortInterval = (iv: Interval): string =>
    `${year(iv.start)}–${shortEnd(iv.end)}`;

export const formatIntervals = (intervals: readonly Interval[]): string =>
    intervals.map(formatInterval).join(", ");

const listFormat = new Intl.ListFormat("en-GB");

/** "A, B and C". */
export const formatList = (items: readonly string[]): string => listFormat.format(items);

export const isCurrent = (intervals: readonly Interval[]): boolean =>
    intervals.some((iv) => iv.end === "present");

// Pastel tile tokens of the home-screen design (`--p-*`).
export const TILE_TINTS = ["butter", "mint", "apricot", "pink", "lilac"] as const;

export type TileTint = (typeof TILE_TINTS)[number];

export const fillClass = (tint: TileTint): string => `fill-${tint}`;

const BENTO_TO_COL: Record<string, string> = {
    sm: "col-4",
    md: "col-5",
    lg: "col-7",
    xl: "col-12",
};

export const bentoCol = (size: "sm" | "md" | "lg" | "xl"): string => BENTO_TO_COL[size] ?? "col-4";

const STICKER_PREFIX = "s-";

export const stickerClass = (tone?: string): string => {
    if (!tone) return "";
    // Internal palette tokens use single-letter ("lav") for lavender.
    const map: Record<string, string> = {
        butter: "s-butter",
        sage: "s-sage",
        rose: "s-rose",
        sky: "s-sky",
        lavender: "s-lav",
        teal: "s-teal",
    };
    return map[tone] ?? `${STICKER_PREFIX}${tone}`;
};

const TINT_MAP: Record<string, string> = {
    butter: "tint-butter",
    sage: "tint-sage",
    rose: "tint-rose",
    sky: "tint-sky",
    lavender: "tint-lavender",
    mint: "tint-mint",
    blossom: "tint-blossom",
    coral: "tint-coral",
    peach: "tint-peach",
    lime: "tint-lime",
    teal: "tint-teal",
};

export const tintClass = (tone?: string): string => {
    if (!tone) return "";
    return TINT_MAP[tone] ?? "";
};

// Per-project display overrides for the "Now" bento. Keyed by project
// slug: which MiniUI mock to render, and a tint override for the card.
export const miniKindBySlug: Record<string, "igic" | "pregnancy"> = {
    igic: "igic",
    companion: "pregnancy",
};

export const nowTintBySlug: Record<string, string> = {
    igic: "tint-butter",
    companion: "tint-sage",
};

/** Up-to-two-letter monogram from a name: "Partners Bank" → "PB". */
export const initials = (name: string): string =>
    name
        .split(/\s+/)
        .map((w) => w[0] ?? "")
        .join("")
        .slice(0, 2)
        .toUpperCase();
