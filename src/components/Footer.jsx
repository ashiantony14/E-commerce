import "./Footer.css";

const STORE_NAME = "Scriblo";

const columns = [
  { title: "Shop", links: [["All products", "/shop"], ["Wishlist", "/wishlist"], ["Cart", "/cart"]] },
  { title: "Account", links: [["Log in", "/login"], ["Your orders", "/orders"], ["Profile", "/profile"]] },
  { title: "Help", links: [["Shipping", "/shipping"], ["Returns", "/returns"], ["Contact us", "/contact"]] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <a href="/" className="footer__name">{STORE_NAME}</a>
          <p>Notebooks, pens and desk things for everyday writing.</p>
        </div>

        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="footer__title">{title}</h2>
            <ul>
              {links.map(([label, href]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} {STORE_NAME}</span>
        <span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms & Conditions</a>
        </span>
      </div>
    </footer>
  );
}