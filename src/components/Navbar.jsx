
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Menu,
  User,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext.jsx";

function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("userInfo"));
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState(
    () => Boolean(localStorage.getItem("adminToken"))
  );

  useEffect(() => {
    const updateAuth = () => {
      try {
        setUserInfo(JSON.parse(localStorage.getItem("userInfo")));
      } catch {
        setUserInfo(null);
      }

      setIsAdmin(Boolean(localStorage.getItem("adminToken")));
    };

    window.addEventListener("storage", updateAuth);
    window.addEventListener("userAuthChanged", updateAuth);
    window.addEventListener("adminAuthChanged", updateAuth);

    return () => {
      window.removeEventListener("storage", updateAuth);
      window.removeEventListener("userAuthChanged", updateAuth);
      window.removeEventListener("adminAuthChanged", updateAuth);
    };
  }, []);

  const handleUserLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");

    setUserInfo(null);
    window.dispatchEvent(new Event("userAuthChanged"));

    navigate("/user-login");
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");

    setIsAdmin(false);
    window.dispatchEvent(new Event("adminAuthChanged"));

    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        JERSEY<span>ZONE</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">HOME</NavLink>
        <NavLink to="/shop">SHOP</NavLink>
        <a href="/#categories">CATEGORIES</a>
        <a href="/#about">ABOUT</a>
      </div>

      <div className="nav-icons">
        <Link to="/shop" className="nav-icon-link" title="Search Jerseys">
          <Search size={20} />
        </Link>

        {/* CUSTOMER LOGIN / PROFILE */}
        {userInfo ? (
          <div className="user-nav">
            <Link
              to="/user-account"
              className="nav-icon-link user-name-link"
              title="My Account"
            >
              <User size={20} />
              <span>{userInfo.name}</span>
            </Link>

            <button
              className="user-logout-btn"
              onClick={handleUserLogout}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/user-login"
            className="nav-icon-link"
            title="User Login / Register"
          >
            <User size={20} />
          </Link>
        )}

        {/* ADMIN DASHBOARD */}
        {isAdmin && (
          <>
            <Link
              to="/admin"
              className="admin-login-link"
              title="Admin Dashboard"
            >
              <ShieldCheck size={18} />
              <span>ADMIN</span>
            </Link>

            <button
              className="user-logout-btn"
              onClick={handleAdminLogout}
              title="Admin Logout"
            >
              <LogOut size={18} />
            </button>
          </>
        )}

        {/* CART */}
        <Link to="/cart" className="cart-icon">
          <ShoppingCart size={22} />

          {cartCount > 0 && (
            <span className="cart-count">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </Link>

        <Menu size={23} className="menu-icon" />
      </div>
    </nav>
  );
}

export default Navbar;
