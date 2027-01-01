const TAGGED_SOURCES = ["instagram", "tiktok", "reddit"] as const;

export type Source = (typeof TAGGED_SOURCES)[number] | "direct" | "unknown";

/** Maps a query string to an allowed source, so nothing arbitrary is stored or counted. */
export const getSource = (search: string): Source => {
    const value = new URLSearchParams(search).get("utm_source");
    if (value === null) return "direct";
    const normalized = value.toLowerCase();
    return TAGGED_SOURCES.find((source) => source === normalized) ?? "unknown";
};
