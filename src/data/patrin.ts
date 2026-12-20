// All prose for chomat.tech/patrin. Claims are fixed by the Patrin marketing
// kit: describe this version only, and check any change against it.

type Item = { title: string; body: string };

export type PatrinShot = "dashboard" | "holdings" | "history";

type Patrin = {
    meta: { title: string; description: string; ogAlt: string };
    name: string;
    hero: { headline: string; lede: string };
    cta: {
        emailLabel: string;
        submit: string;
        note: string;
        comingSoon: string;
        supportLead: string;
        endTitle: string;
    };
    benefits: { title: string; items: Item[] };
    screenshots: {
        title: string;
        items: { shot: PatrinShot; caption: string; alt: string }[];
        footnote: string;
    };
    plans: {
        title: string;
        free: { title: string; items: string[] };
        complete: { title: string; intro: string; items: string[]; note: string };
    };
    faq: { title: string; items: Item[] };
    footer: { label: string; support: string; privacy: string };
    email: string;
};

export const PATRIN: Patrin = {
    meta: {
        title: "Patrin: net worth tracker for iPhone",
        description:
            "Patrin is a net worth tracker for iPhone. You type in what you own and owe, and your financial data never leaves your device. No account, no bank login.",
        ogAlt: "Patrin. Your entire net worth. On your device. Nowhere else.",
    },
    name: "Patrin",
    hero: {
        headline: "Your entire net worth. On your device. Nowhere else.",
        lede: "A net worth tracker for iPhone. Type in what you own and owe, and see one number.",
    },
    cta: {
        emailLabel: "Email address",
        submit: "Tell me at launch",
        note: "Email only, used for the launch note, then deleted.",
        comingSoon: "Coming soon to iPhone.",
        supportLead: "Questions?",
        endTitle: "One number for everything you own and owe",
    },
    benefits: {
        title: "Why Patrin",
        items: [
            {
                title: "Your financial data never leaves your device",
                body: "No account, no bank login, no cloud. No backup or export in this version: a lost phone means lost data.",
            },
            {
                title: "Every asset, debts subtracted",
                body: "Add any number of assets and debts, each in one of 32 currencies. What you owe comes off the total.",
            },
            {
                title: "Every change remembered",
                body: "Each value you record is kept with its date. History is recorded from day one.",
            },
        ],
    },
    screenshots: {
        title: "What it looks like",
        items: [
            {
                shot: "dashboard",
                caption: "Your net worth, and how it changed.",
                alt: "Patrin dashboard with sample data: a net worth of €736,072.78, a one-year chart, and assets grouped into real estate, ETFs and stocks.",
            },
            {
                shot: "holdings",
                caption: "Debts come off the total.",
                alt: "Patrin asset list with sample data: cash, vehicles, crypto and collectibles by category, then a mortgage and a car loan under liabilities.",
            },
            {
                shot: "history",
                caption: "Each value is kept with its date.",
                alt: "Patrin page for a sample apartment: its current value of €560,000.00, a chart of all its history, and six dated values.",
            },
        ],
        footnote:
            "Shown with Patrin Complete. History beyond one month comes with Patrin Complete.",
    },
    plans: {
        title: "What is free, and what is Patrin Complete",
        free: {
            title: "Free",
            items: [
                "Any number of assets and debts",
                "Their current values and your net worth",
                "One month of history",
                "Monthly checkup",
            ],
        },
        complete: {
            title: "Patrin Complete",
            intro: "A one-time purchase, no subscription. It adds:",
            items: [
                "Longer history: 3M, 6M, YTD, 1Y and All chart ranges, and older values of each asset or debt",
                "Allocation: how your assets are split between categories",
                "Category filter: hide categories from view without deleting anything",
                "Your own day for the monthly checkup",
            ],
            note: "History is recorded from the first day, even before you buy.",
        },
    },
    faq: {
        title: "Privacy questions",
        items: [
            {
                title: "Where is my data?",
                body: "On your iPhone, inside the app. There is no account, and your financial data never leaves your device.",
            },
            {
                title: "What does the app send?",
                body: "Anonymous usage statistics: which features are used and how many assets of each type you have. Never amounts, names, notes, currencies or your net worth. They are on by default, and you can switch them off in Settings > Network.",
            },
            {
                title: "What if I lose my phone?",
                body: "Your data is lost. This version has no backup or export, and Patrin is not part of iCloud or computer backups. Erasing the phone or deleting the app removes the data too.",
            },
            {
                title: "Does it connect to my bank?",
                body: "No. There is no bank connection. You type every value yourself.",
            },
            {
                title: "Is this financial advice?",
                body: "No. Patrin adds up the numbers you enter. It gives no financial, tax or investment advice.",
            },
        ],
    },
    footer: { label: "Patrin pages", support: "Support", privacy: "Privacy policy" },
    email: "patrinapp@protonmail.com",
};

const isMailerLiteUrl = (value: string): boolean => {
    const { protocol, hostname } = new URL(value);
    // assets.mailerlite.com is covered by the subdomain suffix.
    return protocol === "https:" && hostname.endsWith(".mailerlite.com");
};

// Throws at build time, so a wrong or placeholder form target never ships.
const checkWaitlistAction = (action: string | null): string | null => {
    if (action !== null && !isMailerLiteUrl(action)) {
        throw new Error(`waitlistAction must be an https MailerLite URL, got: ${action}`);
    }
    return action;
};

/** The waitlist form target. `null` shows "coming soon" instead of the form. */
export const waitlistAction = checkWaitlistAction(null);
