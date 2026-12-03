export const PAGE_IDS = ["dashboard", "models", "hardware", "settings"] as const;
export type PageId = (typeof PAGE_IDS)[number];
