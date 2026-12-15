"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/types/product";
import { formatPrice, formatStars } from "@/utils/format";
import { CLASSES, IMAGE_SIZES, LABELS } from "./constants";
import "./ProductTile.scss";

type ProductTileProps = {
  product: Product;
};

const ProductTile = ({ product }: ProductTileProps) => {
  const [added, setAdded] = useState(false);

  return (
    <article className={CLASSES.tile}>
      <div className={CLASSES.imageWrap}>
        <Image
          className={CLASSES.image}
          src={product.image}
          alt={product.title}
          fill
          sizes={IMAGE_SIZES}
        />
      </div>
      <h3 className={CLASSES.title}>{product.title}</h3>
      <p className={CLASSES.price}>{formatPrice(product.price)}</p>
      <p className={CLASSES.rating}>
        <span className={CLASSES.stars} aria-hidden="true">
          {formatStars(product.rating.rate)}
        </span>
        <span className={CLASSES.visuallyHidden}>
          {LABELS.ratingAria(product.rating.rate, product.rating.count)}
        </span>
      </p>
      <button
        type="button"
        className={added ? CLASSES.addToCartAdded : CLASSES.addToCart}
        aria-label={LABELS.addToCartAria(product.title)}
        onClick={() => setAdded(true)}
      >
        {added ? LABELS.added : LABELS.addToCart}
      </button>
    </article>
  );
};

export default ProductTile;