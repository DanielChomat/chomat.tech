// Open Graph image for chomat.tech. Rendered at build time into
// dist/og.png and referenced by BaseLayout's og:image / twitter:image.
//
// Daylight palette, Geist Medium. Per-page variants (e.g.,
// /og/[slug].png) can land later — for now a single static image
// covers every share, which is plenty for v1.

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";
import { SITE } from "../data/site.ts";

// Resolve from process.cwd() (the project root, both for `astro dev`
// and `astro build`). `import.meta.url` points at the bundled route
// in dist/ during build, which doesn't have the source assets.
const fontsDir = resolve(process.cwd(), "src/assets/fonts");

const [geistMedium, geistRegular] = await Promise.all([
    readFile(resolve(fontsDir, "Geist-Medium.ttf")),
    readFile(resolve(fontsDir, "Geist-Regular.ttf")),
]);

// Light --bg, --text and --muted from tokens.css, as hex for Satori.
const BG = "#f7f9fd";
const TEXT = "#1a1e2e";
const MUTED = "#5e6372";

export const GET: APIRoute = async () => {
    const svg = await satori(
        {
            type: "div",
            props: {
                style: {
                    width: "100%",
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "80px",
                    background: BG,
                    color: TEXT,
                    fontFamily: "Geist",
                },
                children: [
                    {
                        type: "div",
                        props: {
                            style: { display: "flex", flexDirection: "column", gap: "24px" },
                            children: [
                                {
                                    type: "div",
                                    props: {
                                        style: {
                                            fontSize: 140,
                                            fontWeight: 500,
                                            lineHeight: 0.95,
                                        },
                                        children: SITE.homeHero.name,
                                    },
                                },
                                {
                                    type: "div",
                                    props: {
                                        style: {
                                            fontSize: 36,
                                            color: MUTED,
                                            fontWeight: 400,
                                            maxWidth: "880px",
                                            lineHeight: 1.3,
                                        },
                                        children: SITE.meta.ogTagline,
                                    },
                                },
                            ],
                        },
                    },
                    {
                        type: "div",
                        props: {
                            style: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "baseline",
                                fontSize: 22,
                                color: MUTED,
                            },
                            children: [
                                {
                                    type: "div",
                                    props: { children: "chomat.tech" },
                                },
                                {
                                    type: "div",
                                    props: {
                                        children: SITE.meta.ogLocale,
                                    },
                                },
                            ],
                        },
                    },
                ],
            },
        },
        {
            width: 1200,
            height: 630,
            fonts: [
                { name: "Geist", data: geistMedium, weight: 500, style: "normal" },
                { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
            ],
        }
    );

    const png = new Resvg(svg).render().asPng();
    return new Response(new Uint8Array(png), {
        headers: { "Content-Type": "image/png" },
    });
};
