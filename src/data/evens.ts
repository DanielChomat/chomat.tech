// Prose for the /evens/case-study page, from the Evens artboard. Name, one-liner,
// platform and status come from apps.ts.

import { APPS } from "./apps.ts";
import type { FillTint } from "./format.ts";

type Chapter = {
    title: string;
    paragraphs: readonly string[];
    figure: {
        tint?: FillTint;
        rows?: readonly { label: string; value: string }[];
        items?: readonly string[];
        qr?: boolean;
    };
};

const tint = APPS.find(({ id }) => id === "evens")?.tint;

const CHAPTERS: readonly Chapter[] = [
    {
        title: "Paying back is the point",
        paragraphs: [
            "Evens works out who pays whom to get everyone even. For each payment it shows a QR code your banking app can scan.",
            "Czech accounts get the SPAYD format and euro accounts get EPC.",
        ],
        figure: { tint, qr: true },
    },
    {
        title: "Crowns and euros on one trip",
        paragraphs: [
            "Each expense stays in the currency it was paid in. The European Central Bank rate is saved with it, so balances don’t shift later.",
        ],
        figure: {
            rows: [
                { label: "Fuel", value: "1\u00a0450\u00a0Kč" },
                { label: "Groceries", value: "€38.20" },
            ],
        },
    },
    {
        title: "Join with a link",
        paragraphs: [
            "There is no sign-up. You open an invite link or scan its QR code, and you’re on the trip.",
            "Everyone’s phone stays in sync, and changes made offline are sent once you’re back online.",
        ],
        figure: {
            tint,
            items: ["Open the invite", "Add expenses", "See who owes", "Scan and pay"],
        },
    },
    {
        title: "What’s left before release",
        paragraphs: [
            "The main flow works from creating a trip to marking a payment as paid. Next comes store polish, then one real trip settled from start to finish in the app.",
        ],
        figure: {
            rows: [
                { label: "Works today", value: "Create to paid" },
                { label: "Next", value: "One real trip" },
            ],
        },
    },
];

const nextApp = APPS.filter(({ id }) => id === "patrin").map(({ name, href }) => ({
    label: `Next, ${name}`,
    href,
}));

export const EVENS = {
    meta: {
        title: "Evens — Daniel Chomat",
        description: "Split trip expenses, then settle up with a bank QR payment.",
    },
    chapters: CHAPTERS,
    // Sample figure on the homepage tile's QR card.
    tile: { amount: "1\u00a0750\u00a0Kč", tag: "Pay by bank QR" },
    // Accessible names of the working app screen; `notFoundLabel` is the 404 page's.
    screen: {
        label: "Evens, splitting a trip to Vienna",
        notFoundLabel: "Evens, splitting a dinner for four",
    },
    links: { label: "Evens pages", support: "Support", privacy: "Privacy policy" },
    next: {
        label: "More apps",
        links: [...nextApp, { label: "All apps", href: "/apps" }],
    },
};
