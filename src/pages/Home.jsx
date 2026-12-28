import { useRef, useState } from "react";
import Hero from "../components/Hero.jsx";
import CategoryGrid from "../components/CategoryGrid.jsx";
import Discover from "../components/Discover.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Community from "../components/Community.jsx";
import { products } from "../data/products.js";
import "./Home.css";
import Footer from "../components/Footer.jsx"; 

export default function Home({
  active, onFilter, cart, onToggleCart,
  wishlist = [], onToggleWishlist, search = "",
}) {
  const [colour, setColour] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const productsRef = useRef(null);

  const query = search.trim().toLowerCase();
  const filtering = active !== "all" || query !== "" || colour !== null;

  const matches = products.filter(
    (p) =>
      (active === "all" || p.category === active) &&
      (!colour || p.colors?.includes(colour)) &&
      p.name.toLowerCase().includes(query)
  );
  const visible = filtering || showAll ? matches : matches.slice(0, 5);

  const scrollToProducts = () =>
    productsRef.current.scrollIntoView({ behavior: "smooth" });

  const selectCategory = (id) => {
    onFilter(id);
    scrollToProducts();
  };

  const viewAll = () => {
    onFilter("all");
    setColour(null);
    setShowAll(true);
  };

  return (
    <div className="home">
      <Hero onExplore={scrollToProducts} />
      <div className="home__body">
        <CategoryGrid active={active} onSelect={selectCategory} />
        <Discover colour={colour} onColour={setColour} onSelect={selectCategory} />

        <section ref={productsRef}>
          <div className="home__head">
            <h2 className="heading">{filtering ? "Your Picks" : "Best Sellers"}</h2>
            <button className="btn btn--outline" onClick={viewAll}>View All →</button>
          </div>
          {visible.length === 0 && <p>No products match. Try another category or colour.</p>}
          <div className="home__grid">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                added={cart.includes(product.id)}
                onAdd={() => onToggleCart(product.id)}
                wishlisted={wishlist.includes(product.id)}
                onWishlist={() => onToggleWishlist(product.id)}
              />
            ))}
          </div>
        </section>

        <Community />
        <Footer />
      </div>
    </div>
  );
}