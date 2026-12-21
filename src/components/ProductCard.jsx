import "./ProductCard.css";

export default function ProductCard({ product, added, onAdd }) {
  const { id, name, price, variant, badge, tone, image } = product;

  return (
    <article className="card">
      <div className={`card__media card__media--${tone}`}>
        {image && <img src={image} alt={name} />}

        {badge && <span className="card__badge">{badge}</span>}

        <button
          type="button"
          className={`card__add ${added ? "card__add--added" : ""}`}
          aria-label={`${added ? "Remove" : "Add"} ${name} ${added ? "from" : "to"} cart`}
          aria-pressed={added}
          onClick={onAdd}
        >
          {added ? "✓" : "+"}
        </button>
      </div>

      <div className="card__info">
        <h3 className="card__name">
          {/* The link's ::after stretches over the whole card, so the entire card is clickable */}
          <a className="card__link" href={`#/product/${id}`}>
            {name}
          </a>
        </h3>
        <span className="card__price">Rs.{price.toFixed(2)}</span>
        {variant && <p className="card__variant">{variant}</p>}
      </div>
    </article>
  );
}