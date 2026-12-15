import type { Product } from "@/types/product";
import type { RichGridConfig } from "@/types/rich-grid";

export type GridItem =
  | { kind: "product"; product: Product }
  | { kind: "rich"; type: string; key: string };

export const buildGridItems = (
  products: Product[],
  columnCount: number,
  config: RichGridConfig
): GridItem[] => {
  const rowCount = Math.ceil(products.length / columnCount);

  const insertionsByRow = new Map<number, string[]>();
  for (const entry of config) {
    if (entry.afterRow < 1) continue;
    // Never insert after the final row: a rich item must have products below it.
    const rows: number[] = [];
    if (entry.repeat) {
      for (let row = entry.afterRow; row < rowCount; row += entry.afterRow) {
        rows.push(row);
      }
    } else if (entry.afterRow < rowCount) {
      rows.push(entry.afterRow);
    }
    for (const row of rows) {
      const types = insertionsByRow.get(row) ?? [];
      types.push(entry.type);
      insertionsByRow.set(row, types);
    }
  }

  const items: GridItem[] = [];
  for (let row = 1; row <= rowCount; row++) {
    const rowProducts = products.slice((row - 1) * columnCount, row * columnCount);
    for (const product of rowProducts) {
      items.push({ kind: "product", product });
    }
    for (const type of insertionsByRow.get(row) ?? []) {
      items.push({ kind: "rich", type, key: `${type}-after-row-${row}` });
    }
  }
  return items;
};