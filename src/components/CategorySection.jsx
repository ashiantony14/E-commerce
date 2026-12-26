import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/catalog";
import "./CategorySection.css";

export default function CategorySection() {
  return (
    <section className="categories">
      <h2>Category</h2>
      <ul>
        {CATEGORIES.filter((c) => c.slug !== "washi").map(({ slug, name }) => (
          <li key={slug}>
            <Link to={`/shop?category=${slug}`}>
              <img src={`/images/categories/${slug}.jpg`} alt="" />
              <span>{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
