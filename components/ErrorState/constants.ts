export const CLASSES = {
  root: "error-state",
  message: "error-state__message",
  retry: "error-state__retry",
} as const;

export const LABELS = {
  message: "Something went wrong while loading products.",
  retry: "Try again",
} as const;