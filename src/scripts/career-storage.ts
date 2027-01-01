// Behaviour for the career storage in WorkSection.astro: picking a job block
// lights the keycaps ([data-tech]) of its tools; picking it again clears.

import { formatCommaList } from "../data/format.ts";

const initStorage = (storage: HTMLElement): void => {
    const blocks = Array.from(storage.querySelectorAll<HTMLButtonElement>("button[data-job-tech]"));
    const keys = Array.from(document.querySelectorAll<HTMLElement>("[data-tech]"));
    const hint = storage.querySelector<HTMLElement>("[data-job-hint]");
    const detail = storage.querySelector<HTMLElement>("[data-job-detail]");
    const name = storage.querySelector<HTMLElement>("[data-job-name-out]");
    const tools = storage.querySelector<HTMLElement>("[data-job-tools]");
    const note = storage.querySelector<HTMLElement>("[data-job-lit-note]");
    if (!hint || !detail || !name || !tools || !note) return;

    const select = (block: HTMLButtonElement | null): void => {
        const tech: string[] = JSON.parse(block?.dataset.jobTech ?? "[]");
        for (const other of blocks) other.setAttribute("aria-pressed", String(other === block));
        let lit = 0;
        for (const key of keys) {
            const match = tech.includes(key.dataset.tech ?? "");
            key.classList.toggle("is-lit", match);
            if (match) lit += 1;
        }
        hint.hidden = block !== null;
        detail.hidden = block === null;
        name.textContent = block?.dataset.jobName ?? "";
        tools.textContent = formatCommaList(tech);
        note.hidden = lit === 0;
    };

    for (const block of blocks) {
        block.disabled = false;
        block.addEventListener("click", () => {
            select(block.getAttribute("aria-pressed") === "true" ? null : block);
        });
    }
};

for (const storage of Array.from(document.querySelectorAll<HTMLElement>("[data-career-storage]"))) {
    initStorage(storage);
}
