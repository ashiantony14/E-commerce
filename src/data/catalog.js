import { products, categories } from "./products";
export const CATEGORIES = categories
  .filter((c) => c.id !== "all")
  .map(({ id, label }) => ({ slug: id, name: label }));

export const PRODUCTS = products.map((p) => ({ ...p, name: p.name.trim() }));
