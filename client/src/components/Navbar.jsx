import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  HiOutlineShoppingCart,
  HiOutlineSearch,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineUser,
  HiOutlineLogout,
  HiOutlineCog,
  HiOutlineShoppingBag,
  HiOutlineLocationMarker,
  HiOutlineCreditCard,
  HiOutlineGift,
  HiOutlineShieldCheck,
  HiOutlineAdjustments,
  HiOutlineEye,
  HiOutlineClipboardList,
} from "react-icons/hi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Dine Out", path: "/dine-out" },
    { label: "Offers", path: "/offers" },
  ];

  if (user?.role === "admin") {
    navLinks.push({ label: "Admin Dashboard", path: "/admin" });
  }
  if (user?.role === "delivery") {
    navLinks.push({ label: "Deliveries", path: "/admin" });
  }

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  const renderDropdownItem = (icon, label, path, isButton = false, onClick = null, isDanger = false) => {
    const style = {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      padding: "0.7rem 1rem",
      textDecoration: "none",
      color: isDanger ? "var(--color-danger)" : "var(--color-text)",
      fontSize: "0.85rem",
      borderRadius: "10px",
      transition: "background 0.2s",
      width: "100%",
      textAlign: "left",
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontFamily: "var(--font-primary)",
    };

    const handleEnter = (e) => (e.currentTarget.style.background = isDanger ? "rgba(239,68,68,0.1)" : "rgba(255,255,255,0.05)");
    const handleLeave = (e) => (e.currentTarget.style.background = "transparent");

    if (isButton) {
      return (
        <button
          onClick={onClick}
          style={style}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          {icon} {label}
        </button>
      );
    }

    return (
      <Link
        to={path}
        onClick={() => setProfileOpen(false)}
        style={style}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {icon} {label}
      </Link>
    );
  };

  return (
    <nav
      className="glass"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderTop: "none",
        borderLeft: "none",
        borderRight: "none",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        className="page-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "1.8rem",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              background: "linear-gradient(135deg, #ff6b35, #f7c948)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            FoodMan
          </span>
          <span
            style={{
              fontSize: "0.65rem",
              fontWeight: 700,
              color: "var(--color-accent)",
              background: "rgba(247, 201, 72, 0.15)",
              padding: "0.2rem 0.5rem",
              borderRadius: "4px",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
            }}
          >
            Deluxe
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                color:
                  location.pathname === link.path
                    ? "var(--color-primary)"
                    : "var(--color-text-muted)",
                transition: "color 0.3s",
                position: "relative",
              }}
              onMouseEnter={(e) =>
                (e.target.style.color = "var(--color-primary)")
              }
              onMouseLeave={(e) =>
                (e.target.style.color =
                  location.pathname === link.path
                    ? "var(--color-primary)"
                    : "var(--color-text-muted)")
              }
            >
              {link.label}
              {location.pathname === link.path && (
                <span
                  style={{
                    position: "absolute",
                    bottom: "-4px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    borderRadius: "1px",
                    background: "var(--color-primary)",
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>

          {/* Cart */}
          {user?.role !== "admin" && (
            <Link
              to="/cart"
            style={{
              position: "relative",
              textDecoration: "none",
              color: "var(--color-text)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.06)",
              transition: "all 0.3s",
            }}
            id="cart-button"
          >
            <HiOutlineShoppingCart style={{ fontSize: "1.3rem" }} />
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: "var(--color-primary)",
                  color: "white",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(255,107,53,0.4)",
                }}
              >
                {totalItems}
              </span>
            )}
          </Link>
          )}

          {/* User */}
          {user ? (
            <div ref={profileRef} style={{ position: "relative" }}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(255,107,53,0.1)",
                  border: "1px solid rgba(255,107,53,0.2)",
                  borderRadius: "12px",
                  padding: "0.4rem 0.8rem",
                  color: "var(--color-primary)",
                  cursor: "pointer",
                  fontFamily: "var(--font-primary)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                }}
                id="profile-button"
              >
                <HiOutlineUser />
                <span className="desktop-nav">{user.name.split(" ")[0]}</span>
              </button>

              {profileOpen && (
                <div
                  className="glass"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    right: 0,
                    minWidth: "200px",
                    borderRadius: "16px",
                    padding: "0.5rem",
                    zIndex: 100,
                    backgroundColor: "rgba(15, 15, 35, 0.98)",
                  }}
                >
                  <div
                    style={{
                      padding: "0.8rem 1rem",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                      {user.name}
                    </p>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {user.email}
                    </p>
                    <span
                      className="badge"
                      style={{
                        marginTop: "0.3rem",
                        display: "inline-block",
                        background: "rgba(255,107,53,0.15)",
                        color: "var(--color-primary)",
                      }}
                    >
                      {user.role}
                    </span>
                  </div>
                  
                  {user.role === "admin" ? (
                    <>
                      {renderDropdownItem(<HiOutlineShieldCheck />, "Account Settings", "/admin/settings")}
                      {renderDropdownItem(<HiOutlineAdjustments />, "Store/Hotel Configuration", "/admin/config")}
                      {renderDropdownItem(<HiOutlineEye />, "Switch to Customer View", "/")}
                      {renderDropdownItem(<HiOutlineClipboardList />, "System Activity Log", "/admin/activity")}
                    </>
                  ) : (
                    <>
                      {renderDropdownItem(<HiOutlineShoppingBag />, "My Orders", "/orders")}
                      {renderDropdownItem(<HiOutlineLocationMarker />, "Manage Address", "/profile/addresses")}
                      {renderDropdownItem(<HiOutlineCreditCard />, "Payment Methods", "/profile/payments")}
                      {renderDropdownItem(<HiOutlineGift />, "FoodMan Wallet / Rewards", "/profile/wallet")}
                      {renderDropdownItem(<HiOutlineCog />, "Account Settings", "/profile/settings")}
                    </>
                  )}

                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", margin: "0.5rem 0" }} />

                  {renderDropdownItem(<HiOutlineLogout />, "Logout", null, true, () => {
                    logout();
                    setProfileOpen(false);
                    navigate("/");
                  }, true)}
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem", textDecoration: "none" }}>
              Login
            </Link>
          )}

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              color: "var(--color-text)",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="glass"
          style={{
            padding: "1rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.8rem",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1rem",
                color:
                  location.pathname === link.path
                    ? "var(--color-primary)"
                    : "var(--color-text)",
                padding: "0.5rem 0",
              }}
            >
              {link.label}
            </Link>
          ))}
          <form onSubmit={handleSearch} style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search food..."
              className="input-field"
              style={{ flex: 1 }}
            />
            <button className="btn-primary" style={{ padding: "0.5rem 1rem" }}>
              Search
            </button>
          </form>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
