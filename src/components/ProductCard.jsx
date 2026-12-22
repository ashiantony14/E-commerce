import "./ProductCard.css";

export default function ProductCard({ product, added, onAdd, wishlisted = false, onWishlist }) {
  const { id, name, price, variant, badge, tone, image } = product;

  return (
    <article className="card">
      <div className={`card__media card__media--${tone}`}>
        {image && <img src={image} alt={name} />}
        {badge && <span className="card__badge">{badge}</span>}

        <button
          type="button"
          className={`card__btn card__wish ${wishlisted ? "card__wish--active" : ""}`}
          aria-label={`${wishlisted ? "Remove" : "Add"} ${name} ${wishlisted ? "from" : "to"} wishlist`}
          aria-pressed={wishlisted}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWishlist?.();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21C5 15.5 2 12 2 8.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.5c0 3.5-3 7-10 12.5z" />
          </svg>
        </button>

        <button
          type="button"
          className="card__btn card__add"
          aria-label={`${added ? "Remove" : "Add"} ${name} ${added ? "from" : "to"} cart`}
          aria-pressed={added}
          onClick={onAdd}
        >
          {added ? "✓" : "+"}
        </button>
      </div>

      <div className="card__info">
        <h3 className="card__name">
          <a className="card__link" href={`#/product/${id}`}>{name}</a>
        </h3>
        <span className="card__price">Rs. {price.toFixed(2)}</span>
        {variant && <p className="card__variant">{variant}</p>}
      </div>
    </article>
  );
}