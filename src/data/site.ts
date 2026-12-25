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
const TECH_CURIOUS = [
    "SwiftUI",
    "View Transitions",
    "Effect",
    "Rust",
    "WebGPU",
    "Three.js",
] as const;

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
        ogLocale: "Czechia, he/him",
    },
    nav: [
        { label: "Now", href: "#now" },
        { label: "Experience", href: "#experience" },
        { label: "Work", href: "#work" },
        { label: "Tech", href: "#tech" },
        { label: "Contact", href: "#contact" },
    ],
    hero: {
        name: "Daniel Chomat",
        bio: "I’m a senior React Native engineer in Czechia. I’ve spent six years building production apps across fintech, healthcare, and digital products. I started in front-end, then went deeper into React Native and mobile product engineering.",
        status: {
            ariaLabel: "What I’m working on now",
            roleLead: "Currently at ",
            roleBold: "Partners Bank",
            roleBody:
                "Back helping build a Czech mobile-only bank, with a focus on React Native, product quality, and reliable delivery.",
            buildingLead: "Building ",
            buildingBold: "side products",
            buildingBody:
                "Small mobile apps for parenting, travel, and everyday utilities, made in evenings and weekends.",
            availability: "Open to selected freelance and good async conversations.",
            ctaPrimary: "See what I’m building",
            ctaPrimaryHref: "#now",
            ctaSecondary: "Resume.pdf",
            ctaSecondaryHref: "/resume.pdf",
        },
    },
    now: {
        heading: "Small products, built slowly and intentionally",
        featuredCtaLabel: "case study",
        empty: {
            title: "Quiet on the bench right now",
            body: "I’m between builds. New experiments will show up here as they take shape.",
        },
    },
    experience: {
        link: { label: "Full timeline", href: "/experience" },
        heading: "Six years, from web to mobile",
        intro: "I started in front-end and agency work, moved into React Native, and took on broader ownership across architecture, delivery, deployment, and product.",
        currentLabel: "Currently here",
    },
    companies: {
        label: "Companies I’ve worked with since 2019",
    },
    work: {
        heading: "Production apps with real users and real constraints",
        linkLabel: "See all projects",
        linkHref: "/projects",
        empty: {
            title: "Nothing shipped here yet",
            body: "Selected production work will land here as projects go live.",
        },
    },
    tech: {
        heading: "Modern stack with a product mindset",
        groupLabels: {
            now: "Using now",
            production: "Production experience",
            curious: "Currently exploring",
        },
        aboutTitle: "About",
        techNow: TECH_NOW,
        techProduction: TECH_PRODUCTION,
        techCurious: TECH_CURIOUS,
    },
    contact: {
        heading: "Let’s talk, especially about mobile products",
        // Rendered by ContactCard.astro. `tint` is the card palette class;
        // `muted` dims the blurb (resume).
        cards: [
            {
                href: "https://github.com/DanielChomat",
                title: "GitHub",
                blurb: "Code, experiments, and side projects.",
                tint: "tint-sky",
            },
            {
                href: "https://linkedin.com/in/danielchomat",
                title: "LinkedIn",
                blurb: "Experience, projects, and professional background.",
                tint: "tint-lavender",
            },
            // Resume card parked until /resume.pdf ships — restore with the nav links.
            // {
            //   href: "/resume.pdf",
            //   title: "Resume",
            //   blurb: "PDF, updated 2026.",
            //   tint: "inked",
            //   muted: true,
            // },
        ],
    },
    experiencePage: {
        homeCrumb: "Back to home",
        resumeLink: "Resume",
        heading: "Six years",
        intro: "Front-end first, React Native next. Agency work, fintech, healthcare, and client projects, owning requirements, architecture, delivery, and deployment.",
        about: "I’m a product-minded engineer building mobile apps with real users and real constraints. Based in Czechia, working across React Native, TypeScript, and modern front-end.",
        summary: [
            {
                title: "Currently",
                blurb: "Mobile engineer at Partners Bank, Prague",
                tint: "tint-teal",
            },
            {
                title: "Stack",
                blurb: "React Native, TypeScript, Expo, Skia, and Storybook",
                tint: "tint-butter",
            },
            {
                title: "Experience",
                blurb: "Fintech and healthcare, in agency, startup, and product teams",
                tint: "tint-sage",
            },
            {
                title: "Open to",
                blurb: "Selected freelance work and async conversations",
                tint: "tint-rose",
            },
        ],
        currentLabel: "Currently here",
        nav: [{ label: "Experience", href: "/experience" }],
        navActiveIndex: 0,
    },
    notFound: {
        heading: "This URL doesn’t resolve to anything I’ve built yet",
        body: "Could be a stale link, a future page, or a typo. The site is small enough that you can probably find what you wanted from one of these.",
        cards: [
            {
                title: "Home",
                blurb: "The main page",
                href: "/",
                tint: "tint-sky",
            },
            {
                title: "Now",
                blurb: "Side products",
                href: "/#now",
                tint: "tint-butter",
            },
            {
                title: "Work",
                blurb: "Production apps",
                href: "/#work",
                tint: "tint-sage",
            },
            {
                title: "Contact",
                blurb: "Say hi",
                href: "/#contact",
                tint: "tint-lavender",
            },
        ],
        nav: [{ label: "Home", href: "/" }],
    },
    footer: {
        copyright: "© 2026 Daniel Chomat",
        backToTop: "Back to top",
    },
    // Home-screen redesign. The older keys above are for the old components,
    // except `meta` (stays) and `hero.name`, which og.png.ts reads: point it
    // at `homeHero.name` before removing `hero`.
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
        lead: "React Native engineer in Czechia. Days at Partners Bank, evenings on small apps of my own.",
        primaryCta: { label: "See what I’m building", href: "#apps" },
        secondaryCta: { label: "GitHub", href: "https://github.com/DanielChomat" },
        // Followed by the app name and `showAppSuffix`.
        showAppPrefix: "Show",
        showAppSuffix: "in the phone",
    },
    homeNow: {
        heading: "Right now",
        apps: { title: "Three small apps, one evening at a time" },
        clockLabel: "Prague time",
        clockCaption: "Prague, usually async",
        day: {
            title: "Building a mobile-only bank",
            body: "Partners Bank, back for round two since 2025.",
        },
        availability: "Open to selected freelance and async chats",
        cta: { label: "Say ahoj", href: "#contact" },
        curiousTitle: "Poking at, after hours",
        curious: TECH_CURIOUS,
    },
    homeApps: {
        heading: "Small apps, built in the evenings",
        caseStudyLabel: "Case study",
        bank: {
            title: "Partners Bank app",
            logoName: "Partners Bank",
            body: "Helped build the first Czech app-only bank, then came back to ship the next version.",
            meta: "React Native, my day job. Shipped.",
            link: { label: "The story", href: "/experience#partners-bank" },
        },
        allLink: { label: "All apps and experiments", href: "/apps" },
    },
    homeWork: {
        heading: "Where my time went",
        intro: "From agency web work to a bank’s mobile app.",
        also: "I’ve also worked with Walletory and SocialSharks.",
    },
    homeTech: {
        heading: "Tools I reach for",
        intro: "iOS and Android with React Native, web since 2017.",
        groups: [
            { title: "Using now", items: TECH_NOW },
            { title: "Shipped with", items: TECH_PRODUCTION },
        ],
    },
    contactSection: {
        // Two parts: the design sets the second one apart.
        heading: { lead: "Say", accent: "ahoj" },
        body: "App ideas, freelance, or React Native shop talk.",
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
            title: "Partners Bank app",
            logoName: "Partners Bank",
            body: "The first Czech app-only bank.",
            meta: "React Native, my day job. Shipped.",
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
        intro: "Front-end first, React Native next, across agency work, fintech, healthcare and my own clients.",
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
        links: PAGE_LINKS,
    },
} as const;
