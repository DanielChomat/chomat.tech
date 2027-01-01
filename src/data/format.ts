// Display helpers shared across content-rendering components.

export type Interval = { start: Date; end: Date | "present" };

const year = (d: Date): number => d.getFullYear();

const shortEnd = (end: Date | "present"): string =>
    end === "present" ? "now" : String(year(end) % 100).padStart(2, "0");

/** "2019–21", "2025–now". */
export const formatShortInterval = (iv: Interval): string =>
    `${year(iv.start)}–${shortEnd(iv.end)}`;

const MS_PER_MONTH = 30.44 * 24 * 60 * 60 * 1000;

/** Length of an interval in whole months; "present" counts up to today. */
export const months = ({ start, end }: Interval): number =>
    Math.round(((end === "present" ? new Date() : end).getTime() - start.getTime()) / MS_PER_MONTH);

/** "1210" → "1 210", with a no-break space. */
export const groupThousands = (digits: string): string =>
    digits.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

export const splitCents = (cents: number): { whole: string; cents: string } => ({
    whole: groupThousands(String(Math.floor(cents / 100))),
    cents: String(cents % 100).padStart(2, "0"),
});

/** 121000 → "1 210,00". */
export const formatCents = (value: number): string => {
    const { whole, cents } = splitCents(value);
    return `${whole},${cents}`;
};

/** "SwiftUI for iPhone. Coming soon." */
export const formatPlatformLine = (app: { platform: string; statusLabel: string }): string =>
    `${app.platform}. ${app.statusLabel}.`;

/** "On the App Store" → "on the App Store", for use mid-sentence. */
export const lowerFirst = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

const listFormat = /* @__PURE__ */ new Intl.ListFormat("en-GB");

/** "A, B, C". */
export const formatCommaList = (items: readonly string[]): string => items.join(", ");

/** "A, B and C". */
export const formatList = (items: readonly string[]): string => listFormat.format(items);

// Pastel tile tokens of the home-screen design (`--p-*`).
export const TILE_TINTS = ["butter", "mint", "apricot", "pink", "lilac"] as const;

export type TileTint = (typeof TILE_TINTS)[number];

// Each app's own page fill (`--app-*`).
export type AppTint = "dph-hned" | "evens" | "patrin";

export type FillTint = TileTint | AppTint;

export const fillClass = (tint: FillTint): string => `fill-${tint}`;
