// Site-level copy. Everything textual that isn't tied to a specific project,
// experience entry, or company lives here. Project descriptions live in their
// respective MDX frontmatter under src/content/.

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
        techNow: ["React Native", "Expo", "TypeScript", "Astro", "Skia", "MDX"],
        techProduction: [
            "React",
            "Next.js",
            "TanStack Query",
            "GraphQL",
            "Zustand",
            "Storybook",
            "CI/CD",
            "EAS",
        ],
        techCurious: ["SwiftUI", "View Transitions", "Effect", "Rust", "WebGPU", "Three.js"],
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
} as const;
