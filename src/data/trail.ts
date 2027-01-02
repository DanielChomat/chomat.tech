// Patrin's dotted trail, drawn on the homepage tile and the app screen: a large
// dot per month and two small ones on the way to the next. The leaf marks the end.

type Trail = {
    /** One height per month; the last one only ends the trail. */
    heights: readonly number[];
    firstX: number;
    monthStep: number;
    radius: number;
    smallRadius: number;
};

export type TrailDot = { x: string; y: string; r: number };

const DOTS_PER_MONTH = 3;

export const TILE_TRAIL: Trail = {
    heights: [128, 120, 104, 108, 90, 76, 80, 62, 50, 46, 30, 22],
    firstX: 8,
    monthStep: 26,
    radius: 3,
    smallRadius: 1.7,
};

// December to December.
export const SCREEN_TRAIL: Trail = {
    heights: [96, 92, 84, 80, 80, 70, 64, 62, 52, 44, 40, 30, 22],
    firstX: 14,
    monthStep: 20,
    radius: 2.6,
    smallRadius: 1.5,
};

/** The two halves of the leaf: this month and the ones before. */
export const LEAF_PATHS = {
    now: "M498 239 406 356 392 375 324 480 314 501 273 605 269 627 281 730 293 747 488 861Q498 867 498 855Z",
    before: "M526 785 731 665Q741 659 743 647L754 545Q755 534 751 523L710 419 700 398 632 293 618 274 533 167Q526 157 526 169Z",
};

export const trailDots = ({ heights, firstX, monthStep, radius, smallRadius }: Trail): TrailDot[] =>
    heights.slice(0, -1).flatMap((y, month) =>
        Array.from({ length: DOTS_PER_MONTH }, (_, step) => {
            const progress = step / DOTS_PER_MONTH;
            return {
                x: (firstX + (month + progress) * monthStep).toFixed(1),
                y: (y + ((heights[month + 1] ?? y) - y) * progress).toFixed(1),
                r: step === 0 ? radius : smallRadius,
            };
        })
    );
