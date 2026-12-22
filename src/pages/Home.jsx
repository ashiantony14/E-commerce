import { useState, useEffect } from "react";
import FilterChips from "../components/FilterChips.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products, categories } from "../data/products.js";
import "./Home.css";


const slides = [
  {
    eyebrow: "A LITTLE INSPIRATION",
    title: "Make Every Day Creative.",
    description: "Discover stationery that makes every idea special.",
    button: "Explore Collection",
    image: "diary.jpeg",
    theme: "slide-one",
  },
  {
    eyebrow: "WRITE YOUR STORY",
    title: "Beautiful Pages, Endless Possibilities.",
    description: "Find notebooks and journals for all your thoughts.",
    button: "Explore Journals",
    image: "notebook.webp",
    theme: "slide-two",
  },
  {
    eyebrow: "FOR YOUR CREATIVE SIDE",
    title: "Add Colour To Your Ideas.",
    description: "Everything you need to create something wonderful.",
    button: "Explore Art Supplies",
    image: "pen.webp",
    theme: "slide-three",
  },
];

export default function Home({
  active,
  onFilter,
  cart,
  onToggleCart,
  wishlist=[],
  onToggleWishlist,
  search = "",
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const query = search.trim().toLowerCase();

  const visible = products.filter(
    (p) =>
      (active === "all" || p.category === active) &&
      p.name.toLowerCase().includes(query)
  );

  const changeSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="collection">

      {/* Promotional Slider */}
      <div className="hero-slider">

        {slides.map((slide, index) => (
          <div
  key={index}
  className={`hero-slide ${slide.theme} ${
    currentSlide === index ? "active" : ""
  }`}
>
  <div className="hero-content">
    <p className="hero-eyebrow">{slide.eyebrow}</p>
    <h1>{slide.title}</h1>
    <p className="hero-description">{slide.description}</p>

    <button className="hero-button" onClick={() => onFilter("all")}>
      {slide.button} →
    </button>
  </div>

  <div className="hero-image">
    <img src={slide.image} alt={slide.title} />
  </div>
</div>
        ))}

        {/* Slider arrows */}
        <button
          className="hero-arrow hero-prev"
          onClick={() =>
            changeSlide(
              (currentSlide - 1 + slides.length) % slides.length
            )
          }
          aria-label="Previous slide"
        >
          &#10094;
        </button>

        <button
          className="hero-arrow hero-next"
          onClick={() =>
            changeSlide((currentSlide + 1) % slides.length)
          }
          aria-label="Next slide"
        >
          &#10095;
        </button>

        {/* Slider indicators */}
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={currentSlide === index ? "active" : ""}
              onClick={() => changeSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Categories */}
      <div className="collection__head">
        <FilterChips
          options={categories}
          active={active}
          onChange={onFilter}
        />
      </div>

      {/* Products */}
      {visible.length === 0 && (
        <p>No products match your search. Try another word or category.</p>
      )}

      <div className="collection__grid">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            added={cart.includes(product.id)}
            onAdd={() => onToggleCart(product.id)}
            wishlisted={wishlist.includes(product.id)}
            onWishlist={() => onToggleWishlist(product.id)}
          />
        ))}
      </div>

    </section>
  );
}