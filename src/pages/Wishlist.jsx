import { Heart, ArrowRight } from "lucide-react";
import { products } from "../data/products.js";
import "./Wishlist.css";

export default function Wishlist({ wishlist, onToggleWishlist, cart, onToggleCart }) {
  const items = products.filter((p) => wishlist.includes(p.id));
  const notInCart = items.filter((p) => !cart.includes(p.id));

  const moveAllToCart = () => notInCart.forEach((p) => onToggleCart(p.id));

  return (
    <section className="wishlist">
      <header className="wishlist__header">
        <h2>
          <Heart size={22} fill="currentColor" aria-hidden="true" />
          My Wishlist <span>({items.length})</span>
        </h2>

        {notInCart.length > 0 && (
          <button type="button" className="wishlist__move" onClick={moveAllToCart}>
            Move All to Cart <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <p>
          Your wishlist is empty. <a href="#/">Browse products</a>
        </p>
      ) : (
        <ul className="wishlist__grid">
          {items.map(({ id, name, price, image }) => (
            <li key={id} className="wish-card">
              <div className="wish-card__media">
                <a href={`#/product/${id}`}>
                  {image && <img src={image} alt={name} />}
                </a>
                <button
                  type="button"
                  className="wish-card__heart"
                  onClick={() => onToggleWishlist(id)}
                  aria-label={`Remove ${name} from wishlist`}
                >
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>

              <h3>{name}</h3>
              <p className="wish-card__price">₹{price}</p>

              {cart.includes(id) ? (
                <a className="wish-card__button" href="#/cart">Go to Cart</a>
              ) : (
                <button type="button" className="wish-card__button" onClick={() => onToggleCart(id)}>
                  Add to Cart
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}