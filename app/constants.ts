export const CLASSES = {
  page: "plp",
  heading: "plp__heading",
  sentinel: "plp__sentinel",
  visuallyHidden: "visually-hidden",
} as const;

export const LABELS = {
  heading: "Products",
  loadedMore: (count: number) => `Loaded ${count} more products`,
} as const;

export const PAGE_SIZE = 8;