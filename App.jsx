import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Shop from "./pages/Shop";
import "./pages/Home.css";

const CART_KEY = "apios_cart";
const USER_KEY = "apios_user";

const TBC_LOGO_SRC =
  "data:image/png;base64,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";

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

export default function App() {
  const [cart, setCart] = useState(readCart);
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    const sync = () => {
      setCart(readCart());
      setUser(readUser());
    };
    window.addEventListener("storage", sync);
    window.addEventListener("apios-storage-update", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("apios-storage-update", sync);
    };
  }, []);

  return (
    <div className="apios-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand-group">
            <Link to="/" className="logo-text">
              APIOS
            </Link>
            <a
              href="https://www.tbceducation.ge/"
              target="_blank"
              rel="noopener noreferrer"
              className="tbc-logo-box"
              title="TBC Education"
            >
              <img src={TBC_LOGO_SRC} alt="TBC Logo" />
            </a>
          </div>

          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                მთავარი
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={({ isActive }) => (isActive ? "active" : "")}>
                მაღაზია
              </NavLink>
            </li>
            <li>
              <NavLink to="/auth" className={({ isActive }) => (isActive ? "active" : "")}>
                {user ? "ანგარიში" : "ავტორიზაცია"}
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
                კალათა ({cart.length})
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={({ isActive }) => (isActive ? "active" : "")}>
                პროფილი
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}