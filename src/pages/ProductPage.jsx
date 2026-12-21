import { useState } from "react";
import { products, categories } from "../data/products.js";
import "./ProductPage.css";

export default function ProductPage({ id, cart, onToggleCart }) {
  const [wishlist, setWishlist] = useState([]);
  const [selected, setSelected] = useState(null);
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <section className="product">
        <p className="product__missing">We couldn't find that product.</p>
      </section>
    );
  }

  const { name, price, variant, badge, category, image } = product;
  const { description, features = [], images = [image] } = product;
  const categoryLabel = categories.find((c) => c.id === category)?.label;
  const added = cart.includes(product.id);
  const wished = wishlist.includes(product.id);
  const mainImage = images.includes(selected) ? selected : images[0];

  const toggleWish = () =>
    setWishlist(
      wished ? wishlist.filter((x) => x !== product.id) : [...wishlist, product.id]
    );

  return (
    <section className="product">
      <div className="product__layout">
        <div className="product__gallery">
          {images.length > 1 && (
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
          )}

          <div className="product__media">
            {mainImage && <img src={mainImage} alt={name} />}
            {badge && <span className="product__badge">{badge}</span>}
          </div>
        </div>

        <div className="product__details">
          {categoryLabel && <p className="product__category">{categoryLabel}</p>}
          <h1 className="product__name">{name}</h1>
          <p className="product__price">Rs.{price.toFixed(2)}</p>
          {variant && <p className="product__variant">{variant}</p>}
          {description && <p className="product__text">{description}</p>}

          {features.length > 0 && (
            <ul className="product__features">
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}

          <button
            type="button"
            className="product__cta"
            aria-pressed={added}
            onClick={() => onToggleCart(product.id)}
          >
            {added ? "Added to cart" : "Add to cart"}
          </button>

          <button
            type="button"
            className="product__wish"
            aria-pressed={wished}
            onClick={toggleWish}
          >
            {wished ? "♥ Saved to wishlist" : "♡ Add to wishlist"}
          </button>
        </div>
      </div>
    </section>
  );
}