export const CLASSES = {
  root: "category-filter",
  label: "category-filter__label visually-hidden",
  box: "category-filter__box",
  button: "category-filter__button",
  buttonActive: "category-filter__button category-filter__button--active",
  chevron: "category-filter__chevron",
  chevronOpen: "category-filter__chevron category-filter__chevron--open",
  clear: "category-filter__clear",
  list: "category-filter__list",
  option: "category-filter__option",
  optionActiveMod: "category-filter__option--active",
  optionSelectedMod: "category-filter__option--selected",
  optionText: "category-filter__option-text",
  check: "category-filter__check",
} as const;

export const LABELS = {
  label: "Category",
  allCategories: "All categories",
  clearAria: "Clear category filter",
  clearIcon: "×",
  chevron: "▾",
  check: "✓",
} as const;

export const IDS = {
  label: "category-filter-label",
  button: "category-filter-button",
  listbox: "category-filter-listbox",
  option: (index: number) => `category-filter-option-${index}`,
} as const;

export const ALL_CATEGORIES_VALUE = "";