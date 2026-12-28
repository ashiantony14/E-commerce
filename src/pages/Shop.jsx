import { useState, useEffect } from "react";
import { LayoutGrid, List } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog";
import { categories as CATEGORY_FILTERS } from "../data/categories";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard.jsx";
import "./Shop.css";
import { filtersFor } from "../data/categories";

const PER_PAGE = 10;
const SORTS = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

// Extra filters apply only when exactly one category is selected


function matches(product, params) {
  const categories = params.getAll("category");
  const [min, max] = (params.get("price") ?? "0-99999").split("-").map(Number);
  return (!categories.length || categories.includes(product.category))
    && product.price >= min && product.price <= max
    && filtersFor(params).every((f) => {
      const chosen = params.getAll(f.key);
      return !chosen.length || chosen.includes(product[f.key]);
    });
}

export default function Shop({ cart, onToggleCart, wishlist, onToggleWishlist }) {
  // Filters live in React state; the URL is only a copy of them
  const readHash = () => new URLSearchParams(window.location.hash.split("?")[1]);
  const [params, setState] = useState(readHash);

  useEffect(() => {
    const sync = () => setState(readHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const setParams = (next) => {
    setState(new URLSearchParams(next));
    window.history.replaceState(null, "", `#/shop?${next}`);
  };
  const sort = params.get("sort") ?? "featured";
  const view = params.get("view") ?? "grid";

  const results = PRODUCTS.filter((p) => matches(p, params)).sort(SORTS[sort]);
  const pages = Math.ceil(results.length / PER_PAGE);
  const page = Math.min(Number(params.get("page") ?? 1), pages || 1);
  const start = (page - 1) * PER_PAGE;
  const visible = results.slice(start, start + PER_PAGE);

  const selected = params.getAll("category");
  const title = selected.length === 1 && CATEGORIES.find((c) => c.slug === selected[0])?.name;

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    if (key !== "page") next.delete("page");
    setParams(next);
  };

  const applyFilters = (draft) => {
    const next = new URLSearchParams(draft);
    // Drop the old category's choices when the category changes
    if (next.getAll("category").join() !== params.getAll("category").join()) {
      filtersFor(params).forEach((f) => next.delete(f.key));
    }
    next.delete("page");
    setParams(next);
  };

  return (
    <main className="shop">
      <section className="shop-banner">
        <p>{title || "Shop All"}</p>
        <h1>Find your little favourites ♡</h1>
        <p>Stationery that sparks joy, one click at a time.</p>
      </section>

      <div className="shop-layout">
        <FilterSidebar params={params} filters={filtersFor(params)} onApply={applyFilters} />

        <section>
          <div className="toolbar">
            <span>Showing {results.length ? start + 1 : 0}–{start + visible.length} of {results.length} products</span>
            <label>
              Sort by:{" "}
              <select value={sort} onChange={(e) => setParam("sort", e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
            <button aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setParam("view", "grid")}><LayoutGrid size={17} /></button>
            <button aria-label="List view" aria-pressed={view === "list"} onClick={() => setParam("view", "list")}><List size={17} /></button>
          </div>

          {visible.length ? (
            <div className={`products ${view}`}>
              {visible.map((p) => <ProductCard key={p.id} product={p}
                added={cart.includes(p.id)} onAdd={() => onToggleCart(p.id)}
                wishlisted={wishlist.includes(p.id)} onWishlist={() => onToggleWishlist(p.id)} />)}
            </div>
          ) : (
            <p>No products match these filters. Clear all to see everything.</p>
          )}

          {pages > 1 && (
            <nav className="pagination" aria-label="Pages">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} aria-current={n === page ? "page" : undefined} onClick={() => setParam("page", n)}>{n}</button>
              ))}
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}