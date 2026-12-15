import type { Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getJson = async <T>(path: string): Promise<T> => {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }
  try {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Failed to fetch ${path}:`, err);
    throw err;
  }
};

export const fetchProducts = (): Promise<Product[]> => getJson<Product[]>("/products");

export const fetchCategories = (): Promise<string[]> =>
  getJson<string[]>("/products/categories");