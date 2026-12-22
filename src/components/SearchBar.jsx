import { useState } from "react";
import { products } from "../data/products.js";
import "./SearchBar.css";

export default function SearchBar({ search, onSearch }) {
  const [open, setOpen] = useState(false);
  const q = search.trim().toLowerCase();
  const list = products
    .filter((p) => p.name.toLowerCase().includes(q))
    .slice(0, 6);

  return (
    <div className="search">
      <input
        type="search"
        placeholder="Search products"
        value={search}
        onChange={(e) => {
          onSearch(e.target.value);
          setOpen(true);
        }}
        onBlur={() => setOpen(false)}
      />

      {open && q && (
        <ul className="search-list">
          {list.length === 0 && <li>No related results</li>}
          {list.map((p) => (
            <li
              key={p.id}
              onMouseDown={(e) => {
                e.preventDefault();
                onSearch(p.name);
                setOpen(false);
              }}
            >
              {p.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}