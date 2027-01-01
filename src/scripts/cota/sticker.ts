// The maths behind the try-it stickers, shared by the server render and the browser.

export const MAX_DIGITS = 4;
export const MAX_NAME = 16;
// Chinese, Japanese, Korean and full-width characters take two columns.
const WIDE =
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303F\u30FC\uFF01-\uFF60]/u;
const SCALE_STEP = 1000;
const SCALE_HEADROOM = 300;
// In the sticker's SVG user units.
const AXIS_START = 30;
const AXIS_LENGTH = 240;
const ANCHOR_START_BELOW = 110;
const ANCHOR_END_ABOVE = 190;

export interface Sticker {
    name: string;
    meters: string;
    digits: string[];
    /** Upper end of the scale, in metres. */
    top: number;
    mark: number;
    labelX: number;
    anchor: "start" | "middle" | "end";
}

export const cleanAltitude = (value: string): string =>
    value.replace(/\D/g, "").slice(0, MAX_DIGITS);

/** Cuts a name to the columns a sticker has room for. */
const fitName = (name: string): string => {
    let fitted = "";
    let columns = 0;
    for (const char of Array.from(name)) {
        columns += WIDE.test(char) ? 2 : 1;
        if (columns > MAX_NAME) break;
        fitted += char;
    }
    return fitted;
};

export const getSticker = (place: string, altitude: string, fallbackName: string): Sticker => {
    const metres = Number(cleanAltitude(altitude));
    const top = Math.max(
        SCALE_STEP,
        Math.ceil((metres + SCALE_HEADROOM) / SCALE_STEP) * SCALE_STEP
    );
    const mark = AXIS_START + (AXIS_LENGTH * metres) / top;
    let anchor: Sticker["anchor"] = "middle";
    let labelX = mark;
    if (mark > ANCHOR_END_ABOVE) {
        anchor = "end";
        labelX = AXIS_START + AXIS_LENGTH;
    } else if (mark < ANCHOR_START_BELOW) {
        anchor = "start";
        labelX = AXIS_START;
    }
    return {
        // Fit after upper-casing, which can lengthen a name (ß becomes SS).
        name: fitName((place.trim() || fallbackName).toUpperCase()),
        meters: `${metres} m`,
        digits: Array.from(String(metres)),
        top,
        mark,
        labelX,
        anchor,
    };
};
