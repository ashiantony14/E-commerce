import { useState } from "react";
import { Search, Heart, ShoppingCart, User } from "lucide-react";
import { products } from "../data/products.js";
import "./Navbar.css";
import "./SearchBar.css"; // styles for the suggestion list
import SideMenu from "./Sidemenu.jsx";

const links = [
  { to: "#/", label: "Home" },
  { to: "#/shop", label: "Shop" },
  { to: "#/about", label: "About Us" },
  { to: "#/contact", label: "Contact" },
];

export default function Navbar({ search = "", onSearch, wishlistCount = 0, cartCount = 0 }) {
  const actions = [
    { to: "#/wishlist", label: "Wishlist", Icon: Heart, count: wishlistCount },
    { to: "#/cart", label: "Cart", Icon: ShoppingCart, count: cartCount },
    { to: "#/profile", label: "Profile", Icon: User },
  ];

  const [open, setOpen] = useState(false);
  const q = search.trim().toLowerCase();
  const suggestions = products
    .filter((p) => p.name.toLowerCase().includes(q))
    .slice(0, 6);

  return (
    <header>
      <p className="announcement">
        <span>★ Free Shipping on Orders Above ₹499</span>
        <span>10% OFF on Your First Order ★</span>
      </p>

      <div className="navbar">
        <div className="brandStack">
        <a href="#/" className="navbar-logo">Scriblo</a>
          <SideMenu>
        <nav className="navbar-links" aria-label="Main">
          {links.map(({ to, label }) => (
            <a key={to} href={to}>{label}</a>
          ))}
        </nav>
</SideMenu>
</div>
        <form
          className="navbar-search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
        >
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search for notebooks, pens..."
            aria-label="Search products"
            value={search}
            onChange={(e) => {
              onSearch(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
          />

          {open && q && (
            <ul className="search-list">
              {suggestions.length === 0 && <li>No related results</li>}
              {suggestions.map((p) => (
                <li
                  key={p.id}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onSearch(p.name);
                    setOpen(false);
                  }}
                >
                  {p.name}
                </li>
              ))}
            </ul>
          )}
        </form>

        <div className="navbar-actions">
          {actions.map(({ to, label, Icon, count }) => (
            <a key={to} href={to} className="navbar-icon" aria-label={count ? `${label}, ${count} items` : label}>
              <Icon size={21} strokeWidth={1.6} />
              {count > 0 && <span className="navbar-badge">{count}</span>}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}