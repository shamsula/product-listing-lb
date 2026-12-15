import ProductTile from "@/components/ProductTile/ProductTile";
import type { GridItem } from "@/utils/grid";
import { CLASSES } from "./constants";
import { RICH_COMPONENTS } from "./rich-registry";
import "./ProductGrid.scss";

type ProductGridProps = {
  items: GridItem[];
};

const ProductGrid = ({ items }: ProductGridProps) => {
  return (
    <ul className={CLASSES.grid}>
      {items.map((item) => {
        if (item.kind === "product") {
          return (
            <li key={item.product.id} className={CLASSES.item}>
              <ProductTile product={item.product} />
            </li>
          );
        }
        const RichComponent = RICH_COMPONENTS[item.type];
        if (!RichComponent) return null;
        return (
          <li key={item.key} className={CLASSES.richItem}>
            <RichComponent />
          </li>
        );
      })}
    </ul>
  );
};

export default ProductGrid;