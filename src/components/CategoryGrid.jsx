import { shopCategories } from "../data/homeData.js";
import "./CategoryGrid.css";

export default function CategoryGrid({ active, onSelect }) {
  return (
    <section className="categories">
      <h2 className="heading heading--center">Category</h2>
      <ul>
        {shopCategories.map(({ id, label, image }) => (
          <li key={id}>
            <button aria-pressed={active === id} onClick={() => onSelect(id)}>
              <img src={image} alt="" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
