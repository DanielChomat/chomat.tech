// Site-level copy. Everything textual that isn't tied to a specific project,
// experience entry, or company lives here. Project descriptions live in their
// respective MDX frontmatter under src/content/.

const TECH_NOW = ["React Native", "Expo", "TypeScript", "Astro", "Skia", "MDX"] as const;
const TECH_PRODUCTION = [
    "React",
    "Next.js",
    "TanStack Query",
    "GraphQL",
    "Zustand",
    "Storybook",
    "CI/CD",
    "EAS",
] as const;
const TECH_CURIOUS = ["Claude Code", "MCP", "Agent SDK", "Agent workflows", "Evals"] as const;

const PAGE_LINKS = [
    { label: "Home", href: "/" },
    { label: "Apps", href: "/apps" },
    { label: "Experience", href: "/experience" },
] as const;

export const SITE = {
    meta: {
        title: "Daniel Chomat — Senior React Native Engineer",
        description:
            "I’m a React Native engineer focused on production mobile apps, product thinking, and modern front-end architecture — with six years across fintech, healthcare, and startups.",
        // Open Graph card copy (rendered by src/pages/og.png.ts). Kept here
        // so the share image stays a render-only consumer of site content.
        ogTagline:
            "Senior React Native engineer. Six years across fintech, healthcare, and startups.",
        ogLocale: "he/him",
    },
    shell: {
        brand: "chomat.tech",
        brandAriaLabel: "chomat.tech home",
        skipLabel: "Skip to content",
        homeNavAriaLabel: "Sections",
        pageNavAriaLabel: "Pages",
        homeNav: [
            { label: "Now", href: "#now" },
            { label: "Apps", href: "#apps" },
            { label: "Work", href: "#work" },
            { label: "Tech", href: "#tech" },
            { label: "Contact", href: "#contact" },
        ],
        pageNav: [...PAGE_LINKS, { label: "Contact", href: "#contact" }],
        // The 404 page has no contact section.
        notFoundNav: PAGE_LINKS,
        cta: { label: "Say ahoj", href: "#contact" },
        menuLabel: "Menu",
        themeToDark: "Switch to Night shift theme",
        themeToLight: "Switch to Daylight theme",
    },
    homeHero: {
        name: "Daniel Chomat",
        bubble: "ahoj! “Ch” as in loch",
        headline: "I build and ship mobile apps",
        lead: "React\u00a0Native engineer. Days at Partners\u00a0Bank, evenings on small apps of my own.",
        primaryCta: { label: "See what I’m building", href: "#apps" },
        secondaryCta: { label: "GitHub", href: "https://github.com/DanielChomat" },
        // Followed by the app name and `showAppSuffix`.
        showAppPrefix: "Show",
        showAppSuffix: "in the phone",
    },
    homeNow: {
        heading: "Right now",
        apps: { title: "Three small apps, one evening at a time" },
        day: {
            title: "Building a mobile-only bank",
            body: "Partners\u00a0Bank, back for round two since 2025.",
        },
        curiousTitle: "Poking at, after hours",
        curious: TECH_CURIOUS,
    },
    homeApps: {
        heading: "Small apps, built in the evenings",
        // Set apart as a sticker; must be an exact substring of `heading`.
        headingSticker: "evenings",
        lede: "Built slowly and intentionally, one at a time.",
        caseStudyLabel: "Case study",
        bank: {
            title: "Partners\u00a0Bank app",
            logoName: "Partners\u00a0Bank",
            body: "Helped build the first Czech app-only bank, then came back to ship the next version.",
            meta: "React\u00a0Native, my day job. Shipped.",
            link: { label: "The story", href: "/experience#partners-bank" },
        },
        allLink: { label: "All apps and experiments", href: "/apps" },
    },
    homeWork: {
        heading: "Where my time went",
        intro: "From agency web work to a bank’s mobile app.",
        also: "I’ve also worked with Walletory and SocialSharks.",
        storage: {
            title: "Career storage",
            range: "2019 → now",
            hint: "Tap a block to see what I built it with.",
            // Only true when at least one of the job's tools has a key in Tech.
            litNote: "The matching keys are lit below.",
        },
        companiesLabel: "Companies I’ve worked with",
    },
    homeTech: {
        heading: "Tools I reach for",
        intro: "iOS and Android with React\u00a0Native, web since 2017.",
        groups: [
            { title: "Using now", items: TECH_NOW },
            { title: "Shipped with", items: TECH_PRODUCTION },
        ],
    },
    contactSection: {
        // Two parts: the design sets the second one apart.
        heading: { lead: "Say", accent: "ahoj" },
        body: "App ideas or React\u00a0Native shop talk.",
        links: [
            { label: "GitHub", href: "https://github.com/DanielChomat" },
            { label: "LinkedIn", href: "https://linkedin.com/in/danielchomat" },
        ],
    },
    siteFooter: {
        copyright: "© Daniel Chomat 2026",
        notFoundLink: { label: "Lost? There’s a 404 with a surprise", href: "/404" },
        languagesLabel: "Languages I speak",
        languages: ["EN", "ES", "CZ"],
        currentLanguage: "EN",
        backToTop: "Back to top",
    },
    appsPage: {
        meta: {
            title: "Apps and experiments — Daniel Chomat",
            description: "What’s out, what’s close, and what I’m still trying out.",
        },
        heading: "Apps and experiments",
        intro: "What’s out, what’s close, and what I’m still trying out.",
        caseStudyLabel: "Case study",
        bank: {
            title: "Partners\u00a0Bank app",
            body: "The first Czech app-only bank.",
            meta: "React\u00a0Native, my day job. Shipped.",
            link: { label: "The story", href: "/experience#partners-bank" },
        },
        earlyHeading: "Still early",
    },
    experienceStory: {
        meta: {
            title: "Experience — Daniel Chomat",
            description:
                "Front-end first, React Native next, across agency work, fintech, healthcare and my own clients.",
        },
        heading: "Where my time went",
        intro: "Front-end first, React\u00a0Native next, across agency work, fintech, healthcare and my own clients.",
        // Followed by the role's `tech`, joined with `formatList`.
        builtWithLead: "Built with",
        earlierHeading: "Earlier work",
        companiesLabel: "Companies I’ve worked with since 2019",
    },
    lostPage: {
        meta: {
            title: "Page not found — Daniel Chomat",
            description: "Nothing lives at this address yet.",
        },
        heading: "Nothing lives at this address yet",
        body: "It could be an old link or a typo. Tap the phone, or try one of these.",
        phoneButtonLabel: "404. Show it in the next app",
        // Read out after a tap, followed by the app name.
        screenAnnouncement: "Now showing",
        links: PAGE_LINKS,
    },
} as const;
