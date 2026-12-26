import products from "../data/products.js";
import "./Cart.css";

const DISCOUNT = 100; // flat discount in ₹
const DELIVERY = 40;

const toNumber = (price) => Number(String(price).replace(/^\D+/, "").replace(/,/g, ""));
const money = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function Cart({ cart, onToggleCart, qty, onQty }) {
  const items = products.filter((p) => cart.includes(p.id));
  const subtotal = items.reduce((sum, p) => sum + toNumber(p.price) * (qty[p.id] || 1), 0);
  const discount = Math.min(DISCOUNT, subtotal);
  const total = subtotal - discount + DELIVERY;

  if (items.length === 0) {
    return (
      <main className="cart">
        <p>Your cart is empty. <a href="#/">Browse the collection</a></p>
      </main>
    );
  }

  return (
    <main className="cart">
      <div className="cart-layout">
        <section className="cart-list">
          {items.map((p) => {
            const count = qty[p.id] || 1;
            return (
              <article className="cart-row" key={p.id}>
                <img src={p.image} alt={p.name} />
                <div className="cart-info">
                  <h2>{p.name}</h2>
                  <strong>{money(toNumber(p.price))}</strong>
                  <div className="cart-qty">
                    <button aria-label="Decrease quantity" disabled={count === 1} onClick={() => onQty(p.id, count - 1)}>−</button>
                    <span>{count}</span>
                    <button aria-label="Increase quantity" onClick={() => onQty(p.id, count + 1)}>+</button>
                  </div>
                </div>
                <span className="cart-line">{money(toNumber(p.price) * count)}</span>
                <button className="cart-remove" aria-label={`Remove ${p.name}`} onClick={() => onToggleCart(p.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                  </svg>
                </button>
              </article>
            );
          })}
        </section>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <dl>
            <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div><dt>Discount</dt><dd className="cart-off">-{money(discount)}</dd></div>
            <div><dt>Delivery Fee</dt><dd>{money(DELIVERY)}</dd></div>
            <div className="cart-total"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <a className="cart-checkout" href="#/checkout">Proceed to Checkout →</a>
        </aside>
      </div>

      <a className="cart-back" href="#/">← Continue Shopping</a>
    </main>
  );
}