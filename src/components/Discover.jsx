import { moods, palette } from "../data/homeData.js";
import "./Discover.css";

const banners = [
  { title: "Build Your Own Stationery Box", text: "Curate your perfect stationery kit!", action: "Start Building", category: "all", image: "/images/box.jpeg" },
  { title: "The Gift Studio", text: "Thoughtful gifts for every special moment.", action: "Explore Gifts", category: "gifts", image: "/images/gift-studio.jpeg" },
];

export default function Discover({ colour, onColour, onSelect }) {
  return (
    <>
      <div className="discover">
        <section>
          <h2 className="heading">Pick Your Palette</h2>
          <p>Find stationery in your favourite colours</p>
          <div className="swatches">
            {palette.map(({ id, hex }) => (
              <button key={id} style={{ background: hex }} aria-label={id}
                aria-pressed={colour === id}
                onClick={() => onColour(colour === id ? null : id)} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="heading">Shop by Mood</h2>
          <div className="moods">
            {moods.map((mood) => (
              <button key={mood.label} onClick={() => onSelect(mood.category)}
                style={{ backgroundImage: `url(${mood.image})` }}>
                <span>{mood.label} →</span>
              </button>
            ))}
          </div>
        </section>
      </div>
      <div className="banners">
        {banners.map((b) => (
          <article key={b.title} style={{ backgroundImage: `linear-gradient(to right, #ead8ce 35%, transparent 70%), url(${b.image})` }}>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
            <button className="btn" onClick={() => onSelect(b.category)}>{b.action} →</button>
          </article>
        ))}
      </div>
    </>
  );
}
