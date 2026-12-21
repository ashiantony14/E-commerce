import { Search, Heart, ShoppingBag, User } from "lucide-react";
import "./Navbar.css";

export default function Navbar({ search, onSearch, wishlistCount = 0, cartCount = 0 }) {
  const actions = [
    { to: "#/wishlist", label: "Wishlist", Icon: Heart, count: wishlistCount },
    { to: "#/cart", label: "Cart", Icon: ShoppingBag, count: cartCount },
    { to: "#/profile", label: "Profile", Icon: User },
  ];

  return (
    <header className="navbar">
      <a href="#/" className="navbar-logo">Scriblo</a>

      <form className="navbar-search" role="search" onSubmit={(e) => e.preventDefault()}>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          placeholder="Search pens, notebooks, sticky notes"
          aria-label="Search products"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </form>

      <nav className="navbar-actions">
        {actions.map(({ to, label, Icon, count }) => (
          <a key={to} href={to} className="navbar-icon" aria-label={count ? `${label}, ${count} items` : label}>
            <Icon size={21} strokeWidth={1.6} />
            {count > 0 && <span className="navbar-badge">{count}</span>}
          </a>
        ))}
      </nav>
    </header>
  );
}