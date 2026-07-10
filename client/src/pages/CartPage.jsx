import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  HiOutlineTrash,
  HiOutlinePlus,
  HiOutlineMinus,
  HiOutlineShoppingCart,
  HiOutlineArrowRight,
  HiOutlineTruck,
} from "react-icons/hi";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryCharge,
    tax,
    grandTotal,
    totalItems,
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div
        className="page-container"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
        }}
      >
        <HiOutlineShoppingCart
          style={{
            fontSize: "5rem",
            color: "var(--color-text-muted)",
            marginBottom: "1.5rem",
            opacity: 0.3,
          }}
        />
        <h2
          style={{
            fontSize: "1.8rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          Your cart is empty
        </h2>
        <p
          style={{
            color: "var(--color-text-muted)",
            marginBottom: "2rem",
            maxWidth: "400px",
          }}
        >
          Looks like you haven't added anything to your cart yet. Explore our
          menu and discover delicious meals!
        </p>
        <Link
          to="/menu"
          className="btn-primary"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          Browse Menu <HiOutlineArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h1 className="section-title">Your Cart</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            {totalItems} item{totalItems > 1 ? "s" : ""} in your cart
          </p>
        </div>
        <button
          onClick={clearCart}
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.2)",
            color: "var(--color-danger)",
            padding: "0.5rem 1rem",
            borderRadius: "10px",
            fontSize: "0.85rem",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "var(--font-primary)",
            display: "flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <HiOutlineTrash /> Clear All
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: "2rem",
          alignItems: "flex-start",
        }}
      >
        {/* Cart Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="glass"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                padding: "1rem 1.2rem",
                borderRadius: "16px",
                transition: "all 0.3s",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "14px",
                  objectFit: "cover",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.2rem" }}>
                  {item.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--color-text-muted)",
                    marginBottom: "0.3rem",
                  }}
                >
                  {item.restaurant}
                </p>
                <p
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--color-primary)",
                  }}
                >
                  ₹{item.price}
                </p>
              </div>

              {/* Quantity */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "12px",
                  padding: "0.3rem",
                }}
              >
                <button
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    border: "none",
                    background: "rgba(255,255,255,0.08)",
                    color: "var(--color-text)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                  }}
                >
                  <HiOutlineMinus />
                </button>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    minWidth: "24px",
                    textAlign: "center",
                  }}
                >
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    border: "none",
                    background: "var(--color-primary)",
                    color: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                  }}
                >
                  <HiOutlinePlus />
                </button>
              </div>

              {/* Subtotal & Remove */}
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                  ₹{item.price * item.quantity}
                </p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--color-danger)",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-primary)",
                    marginTop: "0.2rem",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div
          className="glass"
          style={{
            padding: "1.5rem",
            borderRadius: "20px",
            position: "sticky",
            top: "90px",
          }}
        >
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              marginBottom: "1.5rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            Order Summary
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
              }}
            >
              <span>Subtotal ({totalItems} items)</span>
              <span>₹{subtotal}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <HiOutlineTruck /> Delivery
              </span>
              <span
                style={{
                  color: deliveryCharge === 0 ? "#22c55e" : "var(--color-text-muted)",
                  fontWeight: deliveryCharge === 0 ? 600 : 400,
                }}
              >
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            {deliveryCharge > 0 && (
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#22c55e",
                  background: "rgba(34,197,94,0.1)",
                  padding: "0.4rem 0.6rem",
                  borderRadius: "8px",
                }}
              >
                Add ₹{500 - subtotal} more for free delivery
              </p>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
              }}
            >
              <span>Tax (5%)</span>
              <span>₹{tax}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 800,
                fontSize: "1.2rem",
                paddingTop: "1rem",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                marginTop: "0.5rem",
              }}
            >
              <span>Total</span>
              <span style={{ color: "var(--color-primary)" }}>₹{grandTotal}</span>
            </div>
          </div>

          {user ? (
            user.role === "customer" ? (
              <button
                className="btn-primary"
                onClick={() => navigate("/checkout")}
                style={{
                  width: "100%",
                  marginTop: "1.5rem",
                  padding: "0.9rem",
                  fontSize: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                }}
              >
                Proceed to Checkout <HiOutlineArrowRight />
              </button>
            ) : (
              <div
                style={{
                  width: "100%",
                  marginTop: "1.5rem",
                  padding: "0.9rem",
                  fontSize: "0.9rem",
                  textAlign: "center",
                  color: "var(--color-warning)",
                  background: "rgba(245, 158, 11, 0.1)",
                  borderRadius: "12px",
                  border: "1px solid rgba(245, 158, 11, 0.2)",
                }}
              >
                Admins and Delivery Partners cannot place orders.
              </div>
            )
          ) : (
            <Link
              to="/login"
              className="btn-primary"
              style={{
                width: "100%",
                marginTop: "1.5rem",
                padding: "0.9rem",
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Login to Proceed <HiOutlineArrowRight />
            </Link>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .page-container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CartPage;
