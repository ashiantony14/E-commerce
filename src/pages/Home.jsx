import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import FilterChips from "../components/FilterChips.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products, categories } from "../data/products.js";
import "./Home.css";


export default function Home({ active, onFilter, cart, onToggleCart, search = "" }) {
 const query = search.trim().toLowerCase();

const visible = products.filter(
  (p) =>
    (active === "all" || p.category === active) &&
    p.name.toLowerCase().includes(query)
);
  return (
    <section className="collection">
      <div className="collection__head">
        <div>
          <p className="collection__eyebrow">Every idea starts here</p>
          <h2 className="collection__title">Shop the collection</h2>
        </div>
        <FilterChips
          options={categories}
          active={active}
          onChange={onFilter}
        />
      </div>
    {visible.length === 0 && <p>No products match your search. Try another word or category.</p>}
      <div className="collection__grid">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            added={cart.includes(product.id)}
            onAdd={() => onToggleCart(product.id)}
          />
        ))}
      </div>
    </section>
  );
}