// The decorative QR pattern of the design: 21×21 modules, three finder squares and
// seeded noise. It encodes nothing, so don't present it as scannable.

export const QR_SIZE = 21;

const FINDERS: readonly (readonly [number, number])[] = [
    [0, 0],
    [QR_SIZE - 7, 0],
    [0, QR_SIZE - 7],
];

/** Dark or light inside a finder and its quiet ring; undefined for data modules. */
const finderModule = (x: number, y: number): boolean | undefined => {
    for (const [left, top] of FINDERS) {
        const dx = x - left;
        const dy = y - top;
        if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
            const edge = dx === 0 || dx === 6 || dy === 0 || dy === 6;
            const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
            return edge || core;
        }
        if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return false;
    }
    return undefined;
};

/** One SVG path, with each horizontal run of dark modules as a single rectangle. */
const buildPath = (): string => {
    let seed = 7;
    const random = (): number => {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
    let path = "";
    for (let y = 0; y < QR_SIZE; y++) {
        let run = 0;
        for (let x = 0; x <= QR_SIZE; x++) {
            if (x < QR_SIZE && (finderModule(x, y) ?? random() > 0.52)) {
                run++;
            } else if (run > 0) {
                path += `M${x - run} ${y}h${run}v1h-${run}z`;
                run = 0;
            }
        }
    }
    return path;
};

export const QR_PATH = buildPath();
