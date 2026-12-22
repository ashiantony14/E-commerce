import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Cart from "./pages/Cart.jsx";
import Profile from "./pages/Profile.jsx";
import Title from "./pages/title.jsx";

// "#/" -> home, "#/product/3" -> product 3, "#/cart" -> cart, etc.
const parseHash = () => {
  const match = window.location.hash.match(/^#\/product\/(.+)$/);

  if (match) return { page: "product", id: match[1] };

  const page = window.location.hash.replace("#/", "");

  return ["wishlist", "cart", "profile"].includes(page)
    ? { page }
    : { page: "home" };
};

const toggle = (id) => (list) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

const goBack = () => {
  if (window.history.length > 1) window.history.back();
  else window.location.hash = "#/";
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const [route, setRoute] = useState(parseHash);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [qty, setQty] = useState({});
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", onChange);

    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const toggleCart = (id) => setCart(toggle(id));
  const toggleWishlist = (id) => setWishlist(toggle(id));

  // Search function
  const handleSearch = (value) => {
    setSearch(value);

    if (route.page !== "home") {
      window.location.hash = "#/";
    }
  };

  const shared = {
    cart,
    onToggleCart: toggleCart,
    wishlist,
    onToggleWishlist: toggleWishlist,
  };

  // Display title page first
  if (showIntro) {
    return <Title onComplete={() => setShowIntro(false)} />;
  }

  let content;

  if (route.page === "product") {
    content = <ProductPage id={route.id} {...shared} />;
  } else if (route.page === "home") {
    content = (
      <Home
        active={active}
        onFilter={setActive}
        search={search}
        {...shared}
      />
    );
  } else if (route.page === "wishlist") {
    content = <Wishlist {...shared} />;
  } else if (route.page === "cart") {
    const onQty = (id, n) => setQty((q) => ({ ...q, [id]: n }));

    content = <Cart {...shared} qty={qty} onQty={onQty} />;
  } else {
    content = <Profile />;
  }




  return (
    <>
      <Navbar
        search={search}
        onSearch={handleSearch}
        cartCount={cart.length}
        wishlistCount={wishlist.length}
      />

      {route.page !== "home" && (
        <button
          type="button"
          onClick={goBack}
          style={{
            margin: "20px 16px 0",
            padding: "10px 20px",
            borderRadius: 999,
            border: "1px solid #dedcd3",
            background: "none",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>
      )}

      {content}
    </>
  );
}