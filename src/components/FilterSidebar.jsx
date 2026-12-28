import { Funnel } from "lucide-react";
import { filtersFor } from "../data/categories";
import "./FilterSidebar.css";

const PRICES = [["0-99", "Under ₹100"], ["100-300", "₹100 – ₹300"], ["301-500", "₹300 – ₹500"], ["501-99999", "₹500+"]];

// Every change is written straight to the URL, so results update at once
export default function FilterSidebar({ params, onApply }) {
  const filters = filtersFor(params);

  const has = (key, value) => params.getAll(key).includes(value);

  const update = (key, value, single = false) => {
    const next = new URLSearchParams(params);
    const values = next.getAll(key);
    next.delete(key);
    const result = single ? [value]
      : values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
    result.forEach((v) => next.append(key, v));
    onApply(next);
  };

  // Removes the filters and price, but keeps the category, sort and view
  const clearFilters = () => {
    const next = new URLSearchParams(params);
    filters.forEach((f) => next.delete(f.key));
    next.delete("price");
    onApply(next);
  };

  const option = (key, value, label, type = "checkbox") => (
    <label key={value}>
      <input type={type} name={key} checked={has(key, value)}
        onChange={() => update(key, value, type === "radio")} />
      {label}
    </label>
  );

  return (
    <aside className="filters">
      <header>
        <h2><Funnel size={17} /> Filter By</h2>
        <button className="link" onClick={clearFilters}>Clear All</button>
      </header>

      {filters.map((f) => (
        <div key={f.key}>
          <h3>{f.label}</h3>
          {f.options.map((o) => option(f.key, o, o))}
        </div>
      ))}

      <h3>Price</h3>
      {PRICES.map(([value, label]) => option("price", value, label, "radio"))}
    </aside>
  );
}