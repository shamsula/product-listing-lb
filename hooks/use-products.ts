"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchCategories, fetchProducts } from "@/utils/api";
import type { Product } from "@/types/product";

export type ProductsStatus = "loading" | "error" | "success";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [status, setStatus] = useState<ProductsStatus>("loading");

  const load = useCallback(async () => {
    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  const retry = useCallback(() => {
    setStatus("loading");
    void load();
  }, [load]);

  useEffect(() => {
    // Deferred to a microtask: react-hooks/set-state-in-effect forbids
    // calling a setState-containing function synchronously in an effect.
    void Promise.resolve().then(load);
  }, [load]);

  return { products, categories, status, retry };
};