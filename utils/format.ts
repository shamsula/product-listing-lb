const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatPrice = (price: number): string => priceFormatter.format(price);

export const formatCategory = (category: string): string =>
  category
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const STAR_COUNT = 5;

export const formatStars = (rate: number): string => {
  const filled = Math.min(STAR_COUNT, Math.max(0, Math.round(rate)));
  return "★".repeat(filled) + "☆".repeat(STAR_COUNT - filled);
};