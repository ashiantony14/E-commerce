import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Cart from "./pages/Cart.jsx";
import Profile from "./pages/Profile.jsx";
import Title from "./pages/title.jsx";
import Checkout from "./pages/Checkout.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Shop from "./pages/Shop.jsx";
import Footer from "./components/Footer.jsx"; // adjust the path



const PAGES = ["wishlist", "cart", "profile", "checkout", "login", "signup", "shop"];

// "#/" -> home, "#/product/3" -> product 3, "#/cart" -> cart, etc.
const parseHash = () => {
  const match = window.location.hash.match(/^#\/product\/(.+)$/);
  if (match) return { page: "product", id: match[1] };

  const page = window.location.hash.replace("#/", "").split("?")[0];
if (page === "shop") return { page };

  return PAGES.includes(page) ? { page } : { page: "home" };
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
  
  const [search, setSearch] = useState("");
  const [account, setAccount] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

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
  const onQty = (id, n) => setQty((q) => ({ ...q, [id]: n }));

  const handleSearch = (value) => {
    setSearch(value);
    if (route.page !== "home") window.location.hash = "#/";
  };

  const enter = () => {
    setLoggedIn(true);
    window.location.hash = "#/";
  };

  const shared = {
    cart,
    onToggleCart: toggleCart,
    wishlist,
    onToggleWishlist: toggleWishlist,
  };

  if (showIntro) {
    return <Title onDone={() => setShowIntro(false)} />;
  }

  const login = <Login account={account} onLogin={enter} />;
  const signup = (
    <Signup
      onSignup={(data) => {
        setAccount({
          ...data,
          joined: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
        });
        enter();
      }}
    />
  );

  const pages = {
    home: (
  <Home
    active="all"
    onFilter={(id) => {
      window.location.hash = id === "all" ? "#/shop" : `#/shop?category=${id}`;
    }}
    search={search}
    {...shared}
  />
),
    product: (
  <ProductPage
    key={route.id}
    id={route.id}
    {...shared}
    onOpenProduct={(id) => {
      window.location.hash = `#/product/${id}`;
    }}
  />
),
    wishlist: <Wishlist {...shared} />,
    shop: <Shop {...shared} />,
    cart: <Cart {...shared} qty={qty} onQty={onQty} />,
    checkout: (
      <Checkout
        cart={cart}
        qty={qty}
        onPlaceOrder={() => {
          setCart([]);
          setQty({});
        }}
      />
    ),
    profile: loggedIn ? (
      <Profile
        account={account}
        wishlist={wishlist}
        onLogout={() => {
          setLoggedIn(false);
          window.location.hash = "#/login";
        }}
        onSave={(data) => setAccount((a) => ({ ...a, ...data }))}
      />
    ) : (
      login
    ),
    login,
    signup,
  };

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

      {pages[route.page]}
       <Footer />
    </>
  );
}