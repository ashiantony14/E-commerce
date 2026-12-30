import { useState } from "react";
import { Funnel, ChevronDown, ChevronUp, ArrowLeft } from "lucide-react";
import { filtersFor } from "../data/categories";
import "./FilterSidebar.css";

const PRICES = [["0-99", "Under ₹100"], ["100-300", "₹100 – ₹300"], ["301-500", "₹300 – ₹500"], ["501-99999", "₹500+"]];

const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

// Desktop: results update at once. Mobile: results update on "Apply Filters"
export default function FilterSidebar({ params, onApply }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(null); // unapplied choices (mobile only)

  const current = draft ?? params;
  const filters = filtersFor(current);

  const close = () => {
    setOpen(false);
    setDraft(null);
  };

  const toggleOpen = () => {
    if (open) return close();
    setDraft(isMobile() ? new URLSearchParams(params) : null);
    setOpen(true);
  };

  const change = (next) => (draft ? setDraft(next) : onApply(next));

  const has = (key, value) => current.getAll(key).includes(value);

  const update = (key, value, single = false) => {
    const next = new URLSearchParams(current);
    const values = next.getAll(key);
    next.delete(key);
    const result = single ? [value]
      : values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
    result.forEach((v) => next.append(key, v));
    change(next);
  };

  // Removes the filters and price, but keeps the category, sort and view
  const clearFilters = () => {
    const next = new URLSearchParams(current);
    filters.forEach((f) => next.delete(f.key));
    next.delete("price");
    change(next);
  };

  const applyFilters = () => {
    if (draft) onApply(draft);
    close();
  };

  const option = (key, value, label, type = "checkbox") => (
    <label key={value}>
      <input type={type} name={key} checked={has(key, value)}
        onChange={() => update(key, value, type === "radio")} />
      {label}
    </label>
  );

  return (
    <div className="filterWrap">
      <button type="button" className="filterToggle" aria-expanded={open} onClick={toggleOpen}>
        <Funnel size={17} /> Filter
        {open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
      </button>

      {open && (
        <div className="filterPage">
          <button type="button" className="filterBack" onClick={close}>
            <ArrowLeft size={18} /> Back to shop
          </button>

          <aside className="filters">
            <header>
              <h2><Funnel size={17} /> Filter By</h2>
              <button type="button" className="link" onClick={clearFilters}>Clear All</button>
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

          <button type="button" className="filterApply" onClick={applyFilters}>
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
}