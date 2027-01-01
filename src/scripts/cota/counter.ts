import { COTA_SETTINGS } from "../../data/cota.ts";
import { getSource } from "./source.ts";

const loadCounter = (): void => {
    const { goatcounterCode, productionHost } = COTA_SETTINGS;
    if (!goatcounterCode || location.hostname !== productionHost) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${goatcounterCode}.goatcounter.com/count`;
    // Counts the visit under the source (e.g. /instagram) instead of the page path.
    script.dataset.goatcounterSettings = JSON.stringify({
        path: `/${getSource(location.search)}`,
    });
    document.head.append(script);
};

loadCounter();
