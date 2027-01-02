// Prose for the VAT Now marketing page, /vatnow (Czech) and /vatnow/en.
// Claims follow the app repo's marketing/README.md. Rates shown here come from
// the app's bundled rate files; don't add one from memory.

import type { DphLabels } from "../scripts/app-screens.ts";
import { SITE } from "./site.ts";

export type VatNowLang = "cs" | "en";

type Link = { label: string; href: string; hreflang?: string };

// Every label of the shared nav, contact card and footer. All required, so a
// language can't silently fall back to the English defaults.
type ShellCopy = {
    skipLabel: string;
    nav: {
        items: readonly Link[];
        navAriaLabel: string;
        brandAriaLabel: string;
        menuLabel: string;
        themeToDarkLabel: string;
        themeToLightLabel: string;
        cta: Link;
    };
    contact: { heading: { lead: string; accent: string }; body: string };
    footer: {
        languagesLabel: string;
        currentLanguage: string;
        backToTop: string;
    };
};

export const VATNOW_APP_ID = "6829173244";
export const VATNOW_STORE_URL = `https://apps.apple.com/app/id${VATNOW_APP_ID}`;

export const VATNOW = {
    cs: {
        path: "/vatnow/",
        other: { href: "/vatnow/en/", label: "English", lang: "en" },
        name: "DPH Hned",
        title: "DPH Hned – kalkulačka DPH pro iPhone",
        description:
            "Napíšete cenu a\u00a0hned vidíte částku bez DPH i\u00a0s\u00a0DPH. Zdarma, bez reklam, funguje offline.",
        headline: "Bez DPH i\u00a0s\u00a0DPH. Hned.",
        lead: "Napíšete cenu a\u00a0obě odpovědi vidíte najednou. Žádné přepínání režimů.",
        facts: ["Zdarma", "Bez reklam", "Funguje offline", "Nesbírá žádná data"],
        store: "Stáhnout v\u00a0App Storu",
        state: "SwiftUI pro iPhone s\u00a0iOS 26 nebo novějším. V\u00a0App Storu od listopadu 2026.",
        heroAlt:
            "DPH Hned s\u00a0částkou 850\u00a0000\u00a0Kč: nahoře cena bez DPH, dole cena s\u00a0DPH",
        mistake: {
            heading: "Odečíst 21\u00a0% je špatně",
            body: "Z\u00a0ceny s\u00a0DPH se základ nepočítá odečtením procent, ale dělením. U\u00a0850\u00a0000\u00a0Kč je rozdíl přes 30\u00a0000\u00a0Kč.",
            wrongLabel: "Minus 21\u00a0%",
            wrong: "671\u00a0500\u00a0Kč",
            rightLabel: "Děleno 1,21",
            right: "702\u00a0479,34\u00a0Kč",
        },
        example: [
            { label: "Zadáte", value: "1\u00a0210\u00a0Kč" },
            { label: "Bez DPH 21\u00a0%", value: "1\u00a0000,00\u00a0Kč" },
            { label: "S\u00a0DPH 21\u00a0%", value: "1\u00a0464,10\u00a0Kč" },
        ],
        outside: {
            heading: "Odpoví i\u00a0mimo aplikaci",
            body: "Na rychlou kontrolu nemusíte aplikaci otevírat.",
            surfaces: ["Widgety", "Spotlight", "Zkratky"],
        },
        // Order matters: the page takes the first as the opening chapter, the
        // second as the rate guide and the rest as "outside the app".
        features: [
            {
                image: "dark",
                title: "Obě částky najednou",
                body: "Cenu bez DPH i\u00a0s\u00a0DPH přepočítává při psaní. Klepnutím ji zkopírujete.",
                alt: "DPH Hned v\u00a0tmavém vzhledu s\u00a0oběma výsledky",
            },
            {
                image: "guide",
                title: "Která sazba platí?",
                body: "Přehled běžných položek se sazbami. Jen pro orientaci.",
                alt: "Seznam položek s\u00a0jejich sazbami DPH",
            },
            {
                image: "spotlight",
                title: "Bez otevření aplikace",
                body: "Zadáte částku ve Spotlightu a\u00a0výsledek se ukáže rovnou tam.",
                alt: "Výsledek výpočtu DPH ve Spotlightu",
            },
            {
                image: "widgets",
                title: "Widgety",
                body: "Poslední výpočet na ploše, s\u00a0přepnutím sazby přímo ve widgetu.",
                alt: "Dva widgety DPH Hned na ploše iPhonu",
            },
            {
                image: "shortcuts",
                title: "Zkratky",
                body: "Akce pro výpočet DPH vrací čísla, se kterými můžete dál pracovat.",
                alt: "Akce DPH Hned v\u00a0aplikaci Zkratky",
            },
        ],
        // Labels of the working app screen.
        screen: {
            label: "DPH Hned, funkční kalkulačka DPH",
            rateLabel: "Sazba DPH",
            commaLabel: "Desetinná čárka",
            deleteLabel: "Smazat",
        },
        countriesHeading: "Dvanáct zemí",
        countries: [
            "Česko",
            "Slovensko",
            "Německo",
            "Rakousko",
            "Maďarsko",
            "Polsko",
            "Irsko",
            "Nizozemsko",
            "Francie (pevninská)",
            "Itálie",
            "Belgie",
            "Španělsko (pevnina a\u00a0Baleáry)",
        ],
        countriesNote: "Nebo si nastavte vlastní sazbu.",
        privacyHeading: "Soukromí",
        privacy:
            "Aplikace nemá vlastní síťový kód, reklamy ani analytiku. Vše se počítá ve vašem iPhonu.",
        disclaimer: "Orientační výpočet. Nejedná se o\u00a0daňové poradenství.",
        support: "Podpora",
        privacyLink: "Ochrana soukromí",
        trademarks:
            "Apple, logo Apple a\u00a0iPhone jsou ochranné známky společnosti Apple Inc., registrované v\u00a0USA a\u00a0dalších zemích. App Store je servisní značka společnosti Apple Inc.",
        next: {
            label: "Další aplikace",
            links: [
                { label: "Další: Evens", href: "/evens/case-study", hreflang: "en" },
                { label: "Všechny aplikace", href: "/apps", hreflang: "en" },
            ],
        },
        shell: {
            skipLabel: "Přejít na obsah",
            nav: {
                items: [
                    { label: "Domů", href: "/", hreflang: "en" },
                    { label: "Aplikace", href: "/apps", hreflang: "en" },
                    { label: "Zkušenosti", href: "/experience", hreflang: "en" },
                    { label: "Kontakt", href: "#contact" },
                ],
                navAriaLabel: "Stránky",
                brandAriaLabel: "chomat.tech, úvodní stránka",
                menuLabel: "Nabídka",
                themeToDarkLabel: "Přepnout na tmavý vzhled",
                themeToLightLabel: "Přepnout na světlý vzhled",
                cta: { label: "Řekněte ahoj", href: "#contact" },
            },
            contact: {
                heading: { lead: "Řekněte", accent: "ahoj" },
                body: "Nápady na aplikace nebo debata o\u00a0React\u00a0Native.",
            },
            footer: {
                languagesLabel: "Jazyky, kterými mluvím",
                currentLanguage: "CZ",
                backToTop: "Zpět nahoru",
            },
        } satisfies ShellCopy,
    },
    en: {
        path: "/vatnow/en/",
        other: { href: "/vatnow/", label: "Česky", lang: "cs" },
        name: "VAT Now",
        title: "VAT Now – VAT calculator for iPhone",
        description:
            "Type a price and see it without and with VAT at once. Free, no ads, works offline.",
        headline: "Without VAT and with it. At once.",
        lead: "Type a price and both answers are there. No mode to pick.",
        facts: ["Free", "No ads", "Works offline", "Collects no data"],
        store: "Download on the App Store",
        state: "DPH Hned in Czech. SwiftUI for iPhone with iOS 26 or later. On the App Store since November 2026.",
        heroAlt: "VAT Now with 850,000 CZK: the price without VAT above, with VAT below",
        mistake: {
            heading: "Subtracting the rate is wrong",
            body: "To take VAT off a price, you divide; you don’t subtract the percentage. On CZK\u00a0850,000 at 21% the gap is over CZK\u00a030,000.",
            wrongLabel: "Minus 21%",
            wrong: "CZK\u00a0671,500",
            rightLabel: "Divided by 1.21",
            right: "CZK\u00a0702,479.34",
        },
        example: [
            { label: "You type", value: "CZK\u00a01,210" },
            { label: "Without 21% VAT", value: "CZK\u00a01,000.00" },
            { label: "With 21% VAT", value: "CZK\u00a01,464.10" },
        ],
        outside: {
            heading: "It answers outside the app too",
            body: "A quick check doesn’t need the app open.",
            surfaces: ["Widgets", "Spotlight", "Shortcuts"],
        },
        features: [
            {
                image: "dark",
                title: "Both amounts at once",
                body: "The price without and with VAT updates as you type. Tap to copy.",
                alt: "VAT Now in dark appearance with both results",
            },
            {
                image: "guide",
                title: "Which rate applies?",
                body: "Everyday items and their rates, for orientation only.",
                alt: "A list of items with their VAT rates",
            },
            {
                image: "spotlight",
                title: "Without opening the app",
                body: "Enter an amount in Spotlight and the answer appears right there.",
                alt: "A VAT result shown in Spotlight",
            },
            {
                image: "widgets",
                title: "Widgets",
                body: "Your last calculation on the Home Screen, with the rate switchable in the widget. Shown here with German rates.",
                alt: "Two VAT Now widgets on an iPhone Home Screen",
            },
            {
                image: "shortcuts",
                title: "Shortcuts",
                body: "The Calculate VAT action returns numbers you can use in the next step.",
                alt: "VAT Now actions in the Shortcuts app",
            },
        ],
        screen: {
            label: "VAT Now, a working VAT calculator",
            title: "VAT Now",
            netTag: "EXCL. VAT",
            grossTag: "INCL. VAT",
            rateLabel: "VAT rate",
            commaLabel: "Decimal point",
            // As on the English app's keypad; its amounts still use a comma.
            decimalMark: ".",
            deleteLabel: "Delete",
        },
        countriesHeading: "Twelve countries",
        countries: [
            "Czechia",
            "Slovakia",
            "Germany",
            "Austria",
            "Hungary",
            "Poland",
            "Ireland",
            "Netherlands",
            "France (mainland)",
            "Italy",
            "Belgium",
            "Spain (mainland and Balearics)",
        ],
        countriesNote: "Or set your own rate.",
        privacyHeading: "Privacy",
        privacy:
            "The app has no network code of its own, no ads and no analytics. Everything is calculated on your iPhone.",
        disclaimer: "For guidance only. Not tax advice.",
        support: "Support",
        privacyLink: "Privacy policy",
        trademarks:
            "Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.",
        next: {
            label: "More apps",
            links: [
                { label: "Next, Evens", href: "/evens/case-study" },
                { label: "All apps", href: "/apps" },
            ],
        },
        shell: {
            skipLabel: SITE.shell.skipLabel,
            nav: {
                items: SITE.shell.pageNav,
                navAriaLabel: SITE.shell.pageNavAriaLabel,
                brandAriaLabel: SITE.shell.brandAriaLabel,
                menuLabel: SITE.shell.menuLabel,
                themeToDarkLabel: SITE.shell.themeToDark,
                themeToLightLabel: SITE.shell.themeToLight,
                cta: SITE.shell.cta,
            },
            contact: SITE.contactSection,
            footer: SITE.siteFooter,
        } satisfies ShellCopy,
    },
} as const;

// The DPH Hned app screen as the English pages show it: the Czech app with
// English accessible names. A VAT Now page overrides it with its `screen`.
export const DPH_SCREEN = {
    labels: {
        label: "DPH Hned, a working VAT calculator",
        title: "DPH Hned",
        netTag: "BEZ DPH",
        grossTag: "S DPH",
        rateLabel: "VAT rate",
        commaLabel: "Decimal comma",
        decimalMark: ",",
        deleteLabel: "Delete",
    } satisfies DphLabels,
    country: "CZ",
    currency: "Kč",
    // Sample prices; the second is the 404 page's.
    price: "1210",
    notFoundPrice: "404",
};
