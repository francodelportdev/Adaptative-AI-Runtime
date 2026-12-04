export const PAGE_IDS = ["dashboard", "models", "chat", "hardware", "settings"] as const;
export type PageId = (typeof PAGE_IDS)[number];
