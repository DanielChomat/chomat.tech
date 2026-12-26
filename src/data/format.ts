// Display helpers shared across content-rendering components.

export type Interval = { start: Date; end: Date | "present" };

const year = (d: Date): number => d.getFullYear();

const shortEnd = (end: Date | "present"): string =>
    end === "present" ? "now" : String(year(end) % 100).padStart(2, "0");

/** "2019–21", "2025–now". */
export const formatShortInterval = (iv: Interval): string =>
    `${year(iv.start)}–${shortEnd(iv.end)}`;

/** "SwiftUI for iPhone. Coming soon." */
export const formatPlatformLine = (app: { platform: string; statusLabel: string }): string =>
    `${app.platform}. ${app.statusLabel}.`;

/** "On the App Store" → "on the App Store", for use mid-sentence. */
export const lowerFirst = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

const listFormat = new Intl.ListFormat("en-GB");

/** "A, B and C". */
export const formatList = (items: readonly string[]): string => listFormat.format(items);

// Pastel tile tokens of the home-screen design (`--p-*`).
export const TILE_TINTS = ["butter", "mint", "apricot", "pink", "lilac"] as const;

export type TileTint = (typeof TILE_TINTS)[number];

// Each app's own page fill (`--app-*`).
export type AppTint = "dph-hned" | "evens" | "patrin";

export type FillTint = TileTint | AppTint;

export const fillClass = (tint: FillTint): string => `fill-${tint}`;
