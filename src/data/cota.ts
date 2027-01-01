interface Settings {
    /** GoatCounter site code (the `code` in code.goatcounter.com). `null` loads no counter. */
    goatcounterCode: string | null;
    /** The counter loads only on this exact hostname. */
    productionHost: string | null;
}

export const COTA_SETTINGS: Settings = {
    goatcounterCode: null,
    productionHost: null,
};

const PRIVACY_OWNER = {
    name: "[NAME]",
    email: "[CONTACT EMAIL]",
    deleteBy: "[DATE]",
};

export const COTA = {
    title: "Cota: altitude stickers for your story",
    description: "Cota isn't out yet. Join the list for one email when it launches.",
    headline: "Put your summit's altitude on your story.",
    status: "Cota isn't out yet. These are previews of the stickers we're planning.",
    mockups: {
        label: "Sticker previews",
        box: "Sticker preview: a framed box reading Sedlo Vršič, 1611 m, coordinates and 28 Dec 2026.",
        callout: "Sticker preview: a marker line labelled Sedlo Vršič, 1611 m, 28 Dec 2026.",
        digits: "Sticker preview: 1611 m in four large digit boxes above Sedlo Vršič, 28 Dec 2026.",
        scale: "Sticker preview: 1611 m marked on a scale from 0 to 2000 above Sedlo Vršič, 28 Dec 2026.",
    },
    form: {
        label: "Email",
        honeypotLabel: "Leave this field empty",
        button: "Email me at launch",
        consent: "By signing up, you agree to get one email when Cota launches. Nothing else.",
        privacyLink: "Privacy",
        success: "You're on the list.",
        error: "That didn't send. Please try again.",
    },
    privacy: {
        heading: "Privacy",
        sections: [
            {
                heading: "Who",
                body: `${PRIVACY_OWNER.name}, ${PRIVACY_OWNER.email}, is responsible for your data.`,
            },
            {
                heading: "What and why",
                body: "With your consent, we store your email, signup time and the link source (such as Instagram) to send one launch email and see which posts work. Our form provider may also record your IP address and browser details.",
            },
            {
                heading: "Visitor counting",
                body: "We count visits by source with GoatCounter, without cookies. It receives technical data such as your IP address, browser, screen size, the page address and the site you came from. We rely on our legitimate interest in measuring this test; you can object by emailing us.",
            },
            {
                heading: "Where",
                body: "Netlify hosts this page and stores signups, and may process data in the US under the EU-US Data Privacy Framework or standard contractual clauses. GoatCounter is hosted in Finland and Germany. We'll update this notice before using an email-sending service.",
            },
            {
                heading: "How long",
                body: `We delete your email within 30 days of the launch email or of dropping the idea, and by ${PRIVACY_OWNER.deleteBy} at the latest. If we drop it, we won't email you.`,
            },
            {
                heading: "Your rights",
                body: "Email us any time to withdraw consent, or to access, correct, delete, restrict or receive a copy of your data. You can complain to the Czech data protection authority at uoou.gov.cz.",
            },
        ],
    },
};
