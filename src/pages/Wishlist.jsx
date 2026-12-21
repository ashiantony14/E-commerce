import products from "../data/products.js";
import "./Wishlist.css";

export default function Wishlist({ wishlist, onToggleWishlist, cart, onToggleCart }) {
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="wishlist">
      <h1>Your wishlist</h1>
      {items.length === 0 ? (
        <p>Nothing saved yet. <a href="#/">Browse the collection</a></p>
      ) : (
        <ul className="wishlist-grid">
          {items.map((p) => (
            <li key={p.id}>
              <a href={`#/product/${p.id}`}>
                <img src={p.image} alt={p.name} />
                <h2>{p.name}</h2>
              </a>
              <p>Rs.{String(p.price).replace(/^\D+/, "")}</p>
              <button className="wishlist-add" onClick={() => onToggleCart(p.id)}>
                {cart.includes(p.id) ? "Remove from cart" : "Add to cart"}
              </button>
              <button onClick={() => onToggleWishlist(p.id)}>Remove from wishlist</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}