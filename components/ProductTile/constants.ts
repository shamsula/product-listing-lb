export const CLASSES = {
  tile: "product-tile",
  imageWrap: "product-tile__image-wrap",
  image: "product-tile__image",
  title: "product-tile__title",
  price: "product-tile__price",
  rating: "product-tile__rating",
  stars: "product-tile__stars",
  addToCart: "product-tile__add-to-cart",
  addToCartAdded: "product-tile__add-to-cart product-tile__add-to-cart--added",
  visuallyHidden: "visually-hidden",
} as const;

export const LABELS = {
  addToCart: "Add to Cart",
  added: "Added ✓",
  addToCartAria: (title: string) => `Add ${title} to cart`,
  ratingAria: (rate: number, count: number) =>
    `Rated ${rate} out of 5 from ${count} reviews`,
} as const;

export const IMAGE_SIZES =
  "(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw";