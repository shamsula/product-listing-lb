"use client";

import { useCallback, useMemo, useState } from "react";
import { useProducts } from "@/hooks/use-products";
import { useColumnCount } from "@/hooks/use-column-count";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { buildGridItems } from "@/utils/grid";
import { RICH_GRID_CONFIG } from "@/config/rich-grid";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import CategoryFilter from "@/components/CategoryFilter/CategoryFilter";
import LoadingState from "@/components/LoadingState/LoadingState";
import ErrorState from "@/components/ErrorState/ErrorState";
import EmptyState from "@/components/EmptyState/EmptyState";
import { CLASSES, LABELS, PAGE_SIZE } from "./constants";
import "./page.scss";

const Home = () => {
  const { products, categories, status, retry } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [announcement, setAnnouncement] = useState("");
  const columnCount = useColumnCount();

  const filteredProducts = useMemo(
    () =>
      selectedCategory
        ? products.filter((product) => product.category === selectedCategory)
        : products,
    [products, selectedCategory]
  );

  const revealedProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const hasMore = visibleCount < filteredProducts.length;

  const loadMore = useCallback(() => {
    const remaining = filteredProducts.length - visibleCount;
    if (remaining <= 0) return;
    const added = Math.min(PAGE_SIZE, remaining);
    setVisibleCount(visibleCount + added);
    setAnnouncement(LABELS.loadedMore(added));
  }, [visibleCount, filteredProducts.length]);

  const sentinelRef = useInfiniteScroll({
    enabled: hasMore,
    onLoadMore: loadMore,
    listLength: revealedProducts.length,
  });

  const gridItems = useMemo(
    () => buildGridItems(revealedProducts, columnCount, RICH_GRID_CONFIG),
    [revealedProducts, columnCount]
  );

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setVisibleCount(PAGE_SIZE);
    setAnnouncement("");
  };

  return (
    <main className={CLASSES.page}>
      <h1 className={CLASSES.heading}>{LABELS.heading}</h1>
      {status === "success" && (
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={handleCategoryChange}
        />
      )}
      {status === "loading" && <LoadingState />}
      {status === "error" && <ErrorState onRetry={retry} />}
      {status === "success" && filteredProducts.length === 0 && <EmptyState />}
      {status === "success" && filteredProducts.length > 0 && (
        <>
          <ProductGrid items={gridItems} />
          {hasMore && <div ref={sentinelRef} className={CLASSES.sentinel} aria-hidden="true" />}
        </>
      )}
      <div className={CLASSES.visuallyHidden} role="status" aria-live="polite">
        {announcement}
      </div>
    </main>
  );
};

export default Home;