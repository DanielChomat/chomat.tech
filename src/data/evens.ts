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

type Trip = {
    title: string;
    payee: string;
    /** Full name on the Pay sheet. */
    payeeName: string;
    amount: string;
    /** `mine` marks the payment that "Mark as Paid" removes. */
    payments: readonly { label: string; amount: string; mine?: boolean }[];
    expenses: readonly { title: string; by: string; amount: string }[];
};

// `paid` is the figure after "Mark as Paid", where it changes.
type Bar = { id: string; name: string; value: string; paid?: string; up: boolean };

const TRIP: Trip = {
    title: "Vienna",
    payee: "Anna",
    payeeName: "Anna Nováková",
    amount: "1\u00a0750\u00a0Kč",
    payments: [
        { label: "You pay Anna", amount: "1\u00a0750\u00a0Kč", mine: true },
        { label: "Tomáš pays Anna", amount: "620\u00a0Kč" },
        { label: "Tomáš pays Marta", amount: "600\u00a0Kč" },
    ],
    expenses: [
        { title: "Hotel Wien Nord", by: "Anna paid", amount: "€186,00" },
        { title: "Dinner at Schmidt Wirt", by: "Marta paid", amount: "€72,40" },
        { title: "Belvedere tickets", by: "Tomáš paid", amount: "€36,00" },
    ],
};

const NOT_FOUND_TRIP: Trip = {
    title: "Dinner for four",
    payee: "Petra",
    payeeName: "Petra",
    amount: "101\u00a0Kč",
    payments: [
        { label: "You pay Petra", amount: "101\u00a0Kč", mine: true },
        { label: "Tomáš pays Petra", amount: "101\u00a0Kč" },
        { label: "Jana pays Petra", amount: "101\u00a0Kč" },
    ],
    expenses: [{ title: "Dinner for four", by: "Petra paid", amount: "404\u00a0Kč" }],
};

const BARS: readonly Bar[] = [
    { id: "you", name: "You", value: "−1\u00a0750", paid: "0", up: false },
    { id: "anna", name: "Anna", value: "+2\u00a0370", paid: "+620", up: true },
    { id: "marta", name: "Marta", value: "+600", up: true },
    { id: "tomas", name: "Tomáš", value: "−1\u00a0220", up: false },
];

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
    // The working app screen, with a sample trip. The `notFound` entries are the
    // 404 page's.
    screen: {
        label: "Evens, splitting a trip to Vienna",
        notFoundLabel: "Evens, splitting a dinner for four",
        trip: TRIP,
        notFoundTrip: NOT_FOUND_TRIP,
        bars: BARS,
        notFoundBill: "Bill 404\u00a0Kč, split four ways",
        youOwe: "You owe",
        even: "You’re even",
        zero: "0\u00a0Kč",
        pay: "Pay",
        tabsLabel: "View",
        activityTab: "Activity",
        balancesTab: "Balances",
        paymentsHeading: "Payments to get even",
        note: "Evens never moves money. Each payment is a QR code for your bank app.",
        activityHeading: "Today",
        addExpense: "+ Add Expense",
        closeLabel: "Close",
        to: "To",
        markPaid: "Mark as Paid",
    },
    links: { label: "Evens pages", support: "Support", privacy: "Privacy policy" },
    next: {
        label: "More apps",
        links: [...nextApp, { label: "All apps", href: "/apps" }],
    },
};
