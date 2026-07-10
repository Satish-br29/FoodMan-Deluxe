import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineShoppingBag } from "react-icons/hi";

const Header = () => {
  return (
    <header className="header">
      {/* Left: Logo and DELUXE badge */}
      <div className="header-left">
        <h1 className="brand">FoodMan</h1>
        <span className="badge">DELUXE</span>
      </div>

      {/* Center: Navigation links */}
      <nav className="header-center">
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link active">
              Home
            </Link>
          </li>
          <li>
            <Link to="/menu" className="nav-link">
              Menu
            </Link>
          </li>
          <li>
            <Link to="/dine-out" className="nav-link">Dine Out</Link>
          </li>
          <li>
            <Link to="/offers" className="nav-link offers" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              Offers <span style={{ opacity: 0.6, fontSize: '0.9rem' }}>%</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Right: Cart icon and Login button */}
      <div className="header-right">
        <div className="cart-wrapper">
          <HiOutlineShoppingBag className="cart-icon" />
        </div>
        <Link to="/login" className="login-btn">
          Login / Sign Up
        </Link>
      </div>
    </header>
  );
};

export default Header;
