// All prose for chomat.tech/patrin. Claims are fixed by the Patrin marketing
// kit: describe this version only, and check any change against it. The one
// exception is the labelled preview of the redesign (`preview`).

type Item = { title: string; body: string };
type Chapter = { title: string; body: string[] };
/** `swatch` is the app-screen class of the asset's dot. */
type ScreenSection = {
    title: string;
    total: string;
    asset: string;
    value: string;
    swatch: "sx-gold" | "sx-blue" | "sx-grey";
};
type ScreenFigures = { total: string; since: string; sections: ScreenSection[] };

type Patrin = {
    meta: { title: string; description: string; ogAlt: string };
    name: string;
    tile: { allocation: readonly [number, number] };
    screen: {
        label: string;
        replayLabel: string;
        netWorthLabel: string;
        /** Initials under the trail, December to December. */
        months: string[];
        sample: ScreenFigures;
        /** The 404 page's figures. */
        notFound: ScreenFigures;
    };
    hero: { headline: string; lede: string };
    cta: {
        emailLabel: string;
        submit: string;
        note: string;
        comingSoon: string;
        endTitle: string;
    };
    chapters: {
        debts: Chapter & { rows: { label: string; value: string }[] };
        privacy: Chapter & { items: string[] };
        history: Chapter;
    };
    preview: {
        title: string;
        label: string;
        figure: string;
        change: string;
        caption: string;
        alt: string;
        footnote: string;
    };
    plans: {
        title: string;
        body: string;
        free: { title: string; items: string[] };
        complete: { title: string; intro: string; items: string[]; note: string };
    };
    faq: { title: string; items: Item[] };
    links: { label: string; support: string; privacy: string };
    next: { label: string; appPrefix: string; allApps: { label: string; href: string } };
};

export const PATRIN: Patrin = {
    meta: {
        title: "Patrin: net worth tracker for iPhone",
        description:
            "Patrin is a net worth tracker for iPhone. You type in what you own and owe, and your financial data never leaves your device. No account, no bank login.",
        ogAlt: "Patrin. Your entire net worth. On your device. Nowhere else.",
    },
    name: "Patrin",
    // Homepage tile bar, in percent: property and investments, from the sample figures.
    tile: { allocation: [75, 25] },
    // The app screen. Sample figures only.
    screen: {
        label: "Patrin, net worth with a monthly trail",
        replayLabel: "Walk the trail again",
        netWorthLabel: "Net worth",
        months: ["D", "J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
        sample: {
            total: "€602,000",
            since: "+€4,200 since November",
            sections: [
                {
                    title: "Property",
                    total: "€560,000",
                    asset: "Flat",
                    value: "€560,000",
                    swatch: "sx-gold",
                },
                {
                    title: "Investments",
                    total: "€182,000",
                    asset: "ETFs",
                    value: "€182,000",
                    swatch: "sx-blue",
                },
                {
                    title: "Debts",
                    total: "−€140,000",
                    asset: "Mortgage",
                    value: "−€140,000",
                    swatch: "sx-grey",
                },
            ],
        },
        notFound: {
            total: "€404",
            since: "Page not found",
            sections: [
                { title: "Cash", total: "€404", asset: "Cash", value: "€404", swatch: "sx-gold" },
                { title: "Page", total: "€0", asset: "This page", value: "€0", swatch: "sx-grey" },
            ],
        },
    },
    hero: {
        headline: "Your entire net worth. On your device. Nowhere else.",
        lede: "Type in what you own and owe, and see one number.",
    },
    cta: {
        emailLabel: "Email address",
        submit: "Tell me at launch",
        note: "Email only, used for the launch note, then deleted.",
        comingSoon: "Coming soon to iPhone.",
        endTitle: "One number for everything you own and owe",
    },
    chapters: {
        debts: {
            title: "Debts come off the total",
            body: [
                "Add any number of assets and debts, each in one of 32 currencies. Patrin turns them into a single net worth.",
            ],
            // Sample figures, illustrative only.
            rows: [
                { label: "Flat", value: "€560,000" },
                { label: "ETFs", value: "€182,000" },
                { label: "Mortgage", value: "−€140,000" },
                { label: "Net worth", value: "€602,000" },
            ],
        },
        privacy: {
            title: "Your financial data stays on the phone",
            body: [
                "There is no account, no bank login and no cloud. Your financial data never leaves your device.",
                "That has a cost. This version has no backup or export, so losing the phone means losing the data.",
            ],
            items: ["No account", "No bank login", "No cloud", "No backup or export"],
        },
        history: {
            title: "Every value keeps its date",
            body: [
                "History is recorded from the first day, so the chart shows how your net worth got here.",
                "One month of history is free. Longer ranges come with Patrin Complete.",
            ],
        },
    },
    preview: {
        title: "The redesign, previewed",
        // Sample figures, illustrative only.
        label: "Net worth",
        figure: "€602,000",
        change: "+€4,200 since November",
        caption: "A preview of the redesign, with sample figures.",
        alt: "Preview of the redesigned Patrin with sample figures: a net worth of €602,000, up €4,200 since November, above a dotted trail rising month by month from December to December.",
        footnote: "History beyond one month comes with Patrin Complete.",
    },
    plans: {
        title: "Free, with one optional purchase",
        body: "Tracking is free. Patrin Complete is a one-time purchase, not a subscription.",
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
            intro: "It adds:",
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
    links: { label: "Patrin pages", support: "Support", privacy: "Privacy policy" },
    next: { label: "More apps", appPrefix: "Next,", allApps: { label: "All apps", href: "/apps" } },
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
