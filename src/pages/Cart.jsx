import products from "../data/products.js";
import "./Cart.css";

const toNumber = (price) => Number(String(price).replace(/^\D+/, "").replace(/,/g, ""));
const money = (n) => `Rs.${n.toFixed(2)}`;

export default function Cart({ cart, onToggleCart, qty, onQty }) {
  const items = products.filter((p) => cart.includes(p.id));
  const total = items.reduce((sum, p) => sum + toNumber(p.price) * (qty[p.id] || 1), 0);

  return (
    <main className="cart">
      <h1>Your cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty. <a href="#/">Browse the collection</a></p>
      ) : (
        <>
          {items.map((p) => {
            const count = qty[p.id] || 1;
            return (
              <div className="cart-row" key={p.id}>
                <img src={p.image} alt={p.name} />
                <div className="cart-info">
                  <h2>{p.name}</h2>
                  <button className="cart-remove" onClick={() => onToggleCart(p.id)}>Remove</button>
                </div>
                <div className="cart-qty">
                  <button aria-label="Decrease quantity" disabled={count === 1} onClick={() => onQty(p.id, count - 1)}>−</button>
                  <span>{count}</span>
                  <button aria-label="Increase quantity" onClick={() => onQty(p.id, count + 1)}>+</button>
                </div>
                <strong>{money(toNumber(p.price) * count)}</strong>
              </div>
            );
          })}
          <p className="cart-total">Total <strong>{money(total)}</strong></p>
        </>
      )}
    </main>
  );
}