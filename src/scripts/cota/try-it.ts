import { COTA } from "../../data/cota.ts";
import { cleanAltitude, getSticker } from "./sticker.ts";

const enhance = (root: HTMLElement): void => {
    const place = root.querySelector<HTMLInputElement>("[data-place]");
    const altitude = root.querySelector<HTMLInputElement>("[data-altitude]");
    if (!place || !altitude) return;

    const all = <T extends Element = HTMLElement>(selector: string): T[] =>
        Array.from(root.querySelectorAll<T>(selector));
    const buttons = all<HTMLButtonElement>("[data-kind]");
    const layers = all("[data-sticker]");
    const cells = all("[data-digit]");
    const names = all("[data-name]");
    const meters = all("[data-meters]");
    const tops = all("[data-top]");
    const marks = all<SVGLineElement>("[data-mark]");
    const labels = all<SVGTextElement>("[data-scale-label]");

    const setText = (elements: Element[], text: string): void => {
        for (const element of elements) element.textContent = text;
    };

    const update = (): void => {
        const cleaned = cleanAltitude(altitude.value);
        // Only on change, or the caret jumps to the end.
        if (cleaned !== altitude.value) altitude.value = cleaned;

        const sticker = getSticker(place.value, cleaned, COTA.tryIt.fallbackName);
        setText(names, sticker.name);
        setText(meters, sticker.meters);
        setText(tops, String(sticker.top));
        for (const mark of marks) {
            mark.setAttribute("x1", String(sticker.mark));
            mark.setAttribute("x2", String(sticker.mark));
        }
        for (const label of labels) {
            label.setAttribute("x", String(sticker.labelX));
            label.setAttribute("text-anchor", sticker.anchor);
        }
        cells.forEach((cell, index) => {
            const digit = sticker.digits[index];
            cell.textContent = digit ?? "";
            cell.hidden = digit === undefined;
        });
    };

    const pick = (kind: string | undefined): void => {
        for (const button of buttons) {
            button.setAttribute("aria-pressed", String(button.dataset.kind === kind));
        }
        for (const layer of layers) layer.hidden = layer.dataset.sticker !== kind;
    };

    place.addEventListener("input", update);
    altitude.addEventListener("input", update);
    for (const button of buttons) {
        button.addEventListener("click", () => pick(button.dataset.kind));
    }
    // Fires after the browser has restored field values on a reload or back navigation.
    window.addEventListener("pageshow", update);
};

const root = document.querySelector<HTMLElement>("[data-try-it]");
if (root) enhance(root);
