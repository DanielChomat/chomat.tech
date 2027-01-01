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
    name: "Daniel Chomat",
    email: "oddnomads@proton.me",
    deleteBy: "1 January 2028",
};

export const COTA = {
    title: "Cota: altitude stickers for your story",
    description: "Cota isn't out yet. Join the list for one email when it launches.",
    brand: "Cota",
    headline: "Put your summit's altitude on your story",
    subheadline: "Cota isn't out yet. Leave your email and you'll hear the day it is.",
    stories: {
        fuji: "Story with the digits sticker: 3776 m, Mount Fuji",
        kilimanjaro: "Story with the scale sticker: 5895 m, Kilimanjaro",
        matterhorn: "Story with the callout sticker pointing at the peak: Matterhorn, 4478 m",
    },
    tryIt: {
        heading: "Try it with your last summit",
        intro: "A preview of the stickers we're planning.",
        placeLabel: "Summit",
        altitudeLabel: "Metres",
        groupLabel: "Sticker",
        kinds: [
            { id: "box", label: "Box", preview: "Box sticker preview" },
            { id: "callout", label: "Callout", preview: "Callout sticker preview" },
            { id: "digits", label: "Digits", preview: "Digits sticker preview" },
            { id: "scale", label: "Scale", preview: "Scale sticker preview" },
        ],
        defaults: { place: "", altitude: "2500", kind: "box" },
        fallbackName: "Your summit",
        date: "21 MAY 2026",
        link: "Want this? Get the launch email",
    },
    form: {
        label: "Email",
        placeholder: "you@example.com",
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
