import { useState } from "react";
import { Funnel } from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import "./FilterSidebar.css";

const PRICES = [["0-99", "Under ₹100"], ["100-300", "₹100 – ₹300"], ["301-500", "₹300 – ₹500"], ["501-99999", "₹500+"]];

// Every change is written straight to the URL, so results update at once
export default function FilterSidebar({ params, onApply }) {
  const [showAll, setShowAll] = useState(() =>
    CATEGORIES.slice(6).some((c) => params.getAll("category").includes(c.slug)));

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
        <button className="link" onClick={() => { onApply(new URLSearchParams()); }}>Clear All</button>
      </header>

      <h3>Category</h3>
      {CATEGORIES.slice(0, showAll ? undefined : 6).map((c) => option("category", c.slug, c.name))}
      <button className="link" onClick={() => setShowAll(!showAll)}>{showAll ? "− Show Less" : "+ Show More"}</button>

      <h3>Price</h3>
      {PRICES.map(([value, label]) => option("price", value, label, "radio"))}
    </aside>
  );
}