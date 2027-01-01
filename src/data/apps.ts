// The apps I build on my own. Hero, homepage, /apps, 404 and the "next app"
// links all read this, so a status or name changes in one place.
// Claims follow the headers of vatnow.ts and patrin.ts.

import type { AppTint } from "./format.ts";

export type AppId = "dph-hned" | "evens" | "patrin";

export type AppStatus = "released" | "in-progress" | "coming-soon";

export type App = {
    id: AppId;
    name: string;
    href: string;
    tint: AppTint;
    status: AppStatus;
    statusLabel: string;
    platform: string;
    /** Homepage tile copy. */
    blurb: string;
    /** Shorter line for /apps. */
    oneLiner: string;
    /** `view-transition-name` shared by the tile and the case-study cover. */
    transitionName: `app-${AppId}`;
};

export const APPS: readonly App[] = [
    {
        id: "dph-hned",
        name: "DPH Hned",
        href: "/vatnow/en/",
        tint: "dph-hned",
        status: "released",
        statusLabel: "On the App Store",
        platform: "SwiftUI for iPhone",
        blurb: "Czech VAT in one screen. Type a price, see it with and without DPH.",
        oneLiner: "Type a price, see it without and with VAT.",
        transitionName: "app-dph-hned",
    },
    {
        id: "evens",
        name: "Evens",
        href: "/evens/case-study",
        tint: "evens",
        status: "in-progress",
        statusLabel: "In progress",
        platform: "React\u00a0Native with Expo",
        blurb: "Split trip expenses, then settle up with a Czech or EU bank QR payment (SPAYD or EPC).",
        oneLiner: "Split trip expenses, then settle up with a bank QR payment.",
        transitionName: "app-evens",
    },
    {
        id: "patrin",
        name: "Patrin",
        href: "/patrin",
        tint: "patrin",
        status: "coming-soon",
        statusLabel: "Coming soon",
        platform: "SwiftUI for iPhone",
        blurb: "A net-worth tracker. Type in what you own and owe, and see one number.",
        oneLiner: "Everything you own and owe, as one number.",
        transitionName: "app-patrin",
    },
];

/** Experiments with no page yet; listed on /apps only. */
export const EARLY_APPS: readonly { name: string; oneLiner: string }[] = [
    { name: "Inflace Hned", oneLiner: "What an old price means in today’s money." },
];
