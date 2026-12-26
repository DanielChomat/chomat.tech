// Open Graph image for chomat.tech/patrin, rendered at build time into
// dist/patrin/og.png. Same pipeline as ../og.png.ts.

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";
import { PATRIN } from "../../data/patrin.ts";

// process.cwd(), not import.meta.url: the bundled route lives in dist/.
const fromRoot = (path: string): string => resolve(process.cwd(), path);

const [geistMedium, geistRegular, icon] = await Promise.all([
    readFile(fromRoot("src/assets/fonts/Geist-Medium.ttf")),
    readFile(fromRoot("src/assets/fonts/Geist-Regular.ttf")),
    readFile(fromRoot("public/patrin/icon.png")),
]);
const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

// Patrin's paper and green, plus the light --text and --muted from tokens.css.
const BG = "#f6f8f5";
const INK = "#1a1e2e";
const MUTED = "#5e6372";
const ACCENT = "#1f5a41";

const WIDTH = 1200;
const HEIGHT = 630;
const ICON_SIZE = 128;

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
                    color: INK,
                    fontFamily: "Geist",
                },
                children: [
                    {
                        type: "div",
                        props: {
                            style: { display: "flex", alignItems: "center", gap: "32px" },
                            children: [
                                {
                                    type: "img",
                                    props: {
                                        src: iconSrc,
                                        width: ICON_SIZE,
                                        height: ICON_SIZE,
                                        style: { borderRadius: "28px" },
                                    },
                                },
                                {
                                    type: "div",
                                    props: {
                                        style: { fontSize: 56, fontWeight: 500, color: ACCENT },
                                        children: PATRIN.name,
                                    },
                                },
                            ],
                        },
                    },
                    {
                        type: "div",
                        props: {
                            style: {
                                fontSize: 76,
                                fontWeight: 500,
                                lineHeight: 1.15,
                                letterSpacing: "-0.03em",
                            },
                            children: PATRIN.hero.headline,
                        },
                    },
                    {
                        type: "div",
                        props: {
                            style: { fontSize: 28, color: MUTED },
                            children: "chomat.tech/patrin",
                        },
                    },
                ],
            },
        },
        {
            width: WIDTH,
            height: HEIGHT,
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
