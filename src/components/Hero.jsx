import { useEffect, useState } from "react";
import { slides } from "../data/homeData.js";
import "./Hero.css";

export default function Hero({ onExplore }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 3000);
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <div className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <img className="hero__image" src={slide.image} alt="" style={{ backgroundImage: `linear-gradient(to right, #ead8ce 35%, transparent 70%), url(${slide.image})` }} />
      <div className="hero__copy">
        <p className="hero__kicker">A little inspiration</p>
        <h1>{slide.title[0]}<br />{slide.title[1]}</h1>
        <p>{slide.text}</p>
        <div className="hero__actions">
          <button className="btn" onClick={onExplore}>Explore Collection →</button>
          <button className="btn btn--outline" onClick={onExplore}>Shop New Arrivals</button>
        </div>
      </div>
      <button className="hero__counter" aria-label="Next slide"
        onClick={() => setIndex((index + 1) % slides.length)}>
        {index + 1} / {slides.length}
      </button>
    </div>
  );
}
