import { reviews } from "../data/homeData.js";
import "./Community.css";

export default function Community() {
  return (
    <>
      <section>
        <h2 className="heading">Our Happy Customers</h2>
        <div className="reviews">
          {reviews.map(({ name, text }) => (
            <figure key={name}>
              <span aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote>{text}</blockquote>
              <figcaption>– {name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      {/* TODO: connect onSubmit to your email API */}
      <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
        <h2 className="heading">Stay in the Loop!</h2>
        <input type="email" required placeholder="Enter your email address" aria-label="Email address" />
        <button className="btn btn--wine">Subscribe →</button>
      </form>
    </>
  );
}
