import { useState } from "react";
import products from "../data/products.js";
import "./Checkout.css";

const DISCOUNT = 100; // keep same as Cart.jsx
const DELIVERY = 40;

const toNumber = (price) => Number(String(price).replace(/^\D+/, "").replace(/,/g, ""));
const money = (n) => `₹${n.toLocaleString("en-IN")}`;

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel-national", pattern: "[6-9][0-9]{9}", title: "10-digit mobile number" },
  { name: "address", label: "Address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "pin", label: "PIN code", autoComplete: "postal-code", pattern: "[1-9][0-9]{5}", title: "6-digit PIN code", inputMode: "numeric" },
];

export default function Checkout({ cart, qty, onPlaceOrder }) {
  const [payment, setPayment] = useState("Cash on Delivery");
  const [placed, setPlaced] = useState(false);

  const items = products.filter((p) => cart.includes(p.id));
  const subtotal = items.reduce((sum, p) => sum + toNumber(p.price) * (qty[p.id] || 1), 0);
  const discount = Math.min(DISCOUNT, subtotal);
  const total = subtotal - discount + DELIVERY;

  const submit = (e) => {
    e.preventDefault();
    setPlaced(true);
    onPlaceOrder();
  };

  if (placed || items.length === 0) {
    return (
      <main className="checkout checkout--message">
        <h1>{placed ? "Order placed 🎀" : "Your cart is empty"}</h1>
        <a href="#/">Continue Shopping</a>
      </main>
    );
  }

  return (
    <main className="checkout">
      <form className="checkout-layout" onSubmit={submit}>
        <div>
          <section className="checkout-box">
            <h2>Delivery address</h2>
            <div className="checkout-fields">
              {FIELDS.map(({ label, wide, ...input }) => (
                <label key={input.name} className={wide ? "wide" : ""}>
                  {label}
                  <input required {...input} />
                </label>
              ))}
            </div>
          </section>

          <section className="checkout-box">
            <h2>Payment method</h2>
            {["Cash on Delivery", "UPI"].map((m) => (
              <label className="checkout-pay" key={m}>
                <input type="radio" name="payment" checked={payment === m} onChange={() => setPayment(m)} />
                {m}
              </label>
            ))}
          </section>
        </div>

        <aside className="checkout-box">
          <h2>Order Summary</h2>
          {items.map((p) => (
            <p className="checkout-row" key={p.id}>
              <span>{p.name} × {qty[p.id] || 1}</span>
              <span>{money(toNumber(p.price) * (qty[p.id] || 1))}</span>
            </p>
          ))}
          <p className="checkout-row"><span>Discount</span><span>-{money(discount)}</span></p>
          <p className="checkout-row"><span>Delivery Fee</span><span>{money(DELIVERY)}</span></p>
          <p className="checkout-row checkout-total"><span>Total</span><span>{money(total)}</span></p>
          <button type="submit" className="checkout-btn">Place Order</button>
        </aside>
      </form>
    </main>
  );
}