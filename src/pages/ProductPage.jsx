import { products, categories } from "../data/products.js";
import "./ProductPage.css";

export default function ProductPage({ id, cart, onToggleCart }) {
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <section className="product">
        <p className="product__missing">We couldn't find that product.</p>
      </section>
    );
  }

  const { name, price, variant, badge, category, image } = product;
  const categoryLabel = categories.find((c) => c.id === category)?.label;
  const added = cart.includes(product.id);

  return (
    <section className="product">
     

      <div className="product__layout">
        <div className="product__media">
          {image && <img src={image} alt={name} />}
          {badge && <span className="product__badge">{badge}</span>}
        </div>

        <div className="product__details">
          {categoryLabel && <p className="product__category">{categoryLabel}</p>}
          <h1 className="product__name">{name}</h1>
          <p className="product__price">Rs.{price.toFixed(2)}</p>
          {variant && <p className="product__variant">{variant}</p>}

          <button
            type="button"
            className={`product__cta ${added ? "product__cta--added" : ""}`}
            aria-pressed={added}
            onClick={() => onToggleCart(product.id)}
          >
            {added ? "Added to cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </section>
  );
}