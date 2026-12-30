import { useState } from "react";
import { products } from "../data/products.js";
import "./ProductPage.css";
import ProductCard from "../components/ProductCard.jsx";

const ICONS = {
  truck: "M2 6h11v10H2zM13 10h4l4 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  returns: "M4 12a8 8 0 1 0 3-6M4 4v4h4",
  heart: "M12 20S3 14.500 3 8.500C3 4 9 3 12 7c3-4 9-3 9 1.500C21 14.500 12 20 12 20z",
};

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

const PERKS = [
  { icon: "truck", title: "Fast Delivery", text: "Across India" },
  { icon: "shield", title: "Secure Payment", text: "100% Secure" },
  { icon: "returns", title: "Easy Returns", text: "Within 7 Days" },
];

export default function ProductPage({ id, cart, onToggleCart, wishlist, onToggleWishlist }) {
  const [selected, setSelected] = useState(null);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <section className="product">
        <p>We couldn't find that product.</p>
      </section>
    );
  }

  const { name, price, mrp, rating, reviews, category, image } = product;
  const { description, colors = [], features = [], images = [image] } = product;
  const added = cart.includes(product.id);
  const wished = wishlist.includes(product.id);
  const mainImage = images.includes(selected) ? selected : images[0];
  const off = mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  const related = products
    .filter((p) => p.category === category && p.id !== product.id)
    .slice(0, 4);

  const toggleWish = () => onToggleWishlist(product.id);

  const tabs = [
    ["description", "Description"],
    ["reviews", reviews ? `Reviews (${reviews})` : "Reviews"],
  ];

  return (
    <section className="product">
      <div className="product__layout">
        <div className="product__gallery">
          <div className="product__thumbs">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                className="product__thumb"
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={src === mainImage}
                onClick={() => setSelected(src)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>

          <div className="product__media">
            <img src={mainImage} alt={name} />
            <button
              type="button"
              className="product__float"
              aria-label="Wishlist"
              aria-pressed={wished}
              onClick={toggleWish}
            >
              <Icon name="heart" />
            </button>
          </div>
        </div>

        <div className="product__details">
          <h1 className="product__name">{name}</h1>

          {rating && (
            <p className="product__rating">
              <span>★ {rating}</span> {reviews && `(${reviews} reviews)`}
            </p>
          )}

          <p className="product__price">
            <strong>₹{price}</strong>
            {off > 0 && (
              <>
                <del>₹{mrp}</del>
                <span className="product__off">{off}% OFF</span>
              </>
            )}
          </p>

          {colors.length > 0 && (
            <div>
              <p className="product__label">Colours:</p>
              <div className="product__colors">
                {colors.map((c, i) => (
                  <button
                    key={c}
                    type="button"
                    className="product__color"
                    style={{ background: c }}
                    aria-label={`Colour ${i + 1}`}
                    aria-pressed={color === i}
                    onClick={() => setColor(i)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="product__qty">
            <span className="product__label">Quantity:</span>
            <div className="product__stepper">
              <button type="button" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <output>{qty}</output>
              <button type="button" aria-label="Increase" onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <div className="product__actions">
            <button
              type="button"
              className="product__cta"
              aria-pressed={added}
              onClick={() => onToggleCart(product.id)}
            >
              {added ? "Added to Cart" : "Add to Cart"}
            </button>
            <button
              type="button"
              className="product__wish"
              aria-pressed={wished}
              onClick={toggleWish}
            >
              <Icon name="heart" />
              {wished ? "Wishlisted" : "Add to Wishlist"}
            </button>
          </div>

          {/* Description and Reviews, under the product details */}
          <div className="product__tabs">
            {tabs.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="product__panel">
            {tab === "description" && (
              <>
                <p>{description || "No description yet."}</p>
                {features.length > 0 && (
                  <ul>
                    {features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
              </>
            )}
            {tab === "reviews" && (
              <p>{rating ? `Rated ${rating} out of 5.` : "No reviews yet."}</p>
            )}
          </div>
        </div>

        <ul className="product__perks">
          {PERKS.map((p) => (
            <li key={p.title}>
              <Icon name={p.icon} />
              <div>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Only related products at the bottom */}
      {related.length > 0 && (
        <div className="product__bottom">
          <h2>Related Products</h2>
          <div className="product__related">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                cart={cart}
                onToggleCart={onToggleCart}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}