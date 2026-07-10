import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMyOrders, getOrderById } from "../utils/api";
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineTruck, HiOutlineShoppingBag } from "react-icons/hi";

const statusSteps = ["Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];
const statusIcons = { Placed: HiOutlineShoppingBag, Confirmed: HiOutlineCheckCircle, Preparing: HiOutlineClock, "Out for Delivery": HiOutlineTruck, Delivered: HiOutlineCheckCircle };

const OrderTracker = ({ status }) => {
  const currentIdx = statusSteps.indexOf(status);
  return (
    <div style={{ display: "flex", alignItems: "flex-start", margin: "2rem 0" }}>
      {statusSteps.map((step, i) => {
        const Icon = statusIcons[step];
        const isCompleted = i < currentIdx;
        const isActive = i === currentIdx;
        return (
          <div key={step} className="status-step" style={{ flex: 1, position: "relative" }}>
            {i < statusSteps.length - 1 && (
              <div style={{ position: "absolute", top: "20px", left: "50%", width: "100%", height: "3px", background: isCompleted ? "var(--color-success)" : "rgba(255,255,255,0.1)", zIndex: 1 }} />
            )}
            <div style={{ width: "42px", height: "42px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2, background: isCompleted ? "var(--color-success)" : isActive ? "var(--color-primary)" : "var(--color-dark-surface)", border: `2px solid ${isCompleted ? "var(--color-success)" : isActive ? "var(--color-primary)" : "rgba(255,255,255,0.1)"}`, color: isCompleted || isActive ? "white" : "var(--color-text-muted)", boxShadow: isActive ? "0 0 20px rgba(255,107,53,0.4)" : "none", transition: "all 0.3s" }}>
              <Icon style={{ fontSize: "1.1rem" }} />
            </div>
            <p style={{ fontSize: "0.7rem", fontWeight: 600, marginTop: "0.5rem", textAlign: "center", color: isCompleted || isActive ? "var(--color-text)" : "var(--color-text-muted)" }}>{step}</p>
          </div>
        );
      })}
    </div>
  );
};

const OrdersPage = () => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [singleOrder, setSingleOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (id) {
          const { data } = await getOrderById(id);
          setSingleOrder(data.data);
        } else {
          const { data } = await getMyOrders();
          setOrders(data.data);
        }
      } catch { /* empty */ }
      finally { setLoading(false); }
    };
    fetchData();
  }, [id]);

  if (loading) return (
    <div className="page-container" style={{ paddingTop: "3rem", textAlign: "center" }}>
      <div style={{ width: "40px", height: "40px", border: "3px solid rgba(255,255,255,0.1)", borderTopColor: "var(--color-primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  // Single order tracking view
  if (id && singleOrder) {
    return (
      <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem", maxWidth: "800px" }}>
        <h1 className="section-title">Order Tracking</h1>
        <p className="section-subtitle">Order #{singleOrder._id.slice(-8).toUpperCase()}</p>

        <div className="glass" style={{ padding: "2rem", borderRadius: "20px", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <span className={`badge ${singleOrder.status === "Delivered" ? "badge-veg" : singleOrder.status === "Cancelled" ? "badge-nonveg" : "badge-offer"}`}>{singleOrder.status}</span>
              <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>{new Date(singleOrder.createdAt).toLocaleString()}</p>
            </div>
            <p style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--color-primary)" }}>₹{singleOrder.grandTotal}</p>
          </div>
          {singleOrder.status !== "Cancelled" && <OrderTracker status={singleOrder.status} />}
        </div>

        <div className="glass" style={{ padding: "1.5rem", borderRadius: "20px" }}>
          <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Items</h3>
          {singleOrder.items.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.8rem 0", borderBottom: i < singleOrder.items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
              <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", borderRadius: "10px", objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</p>
                <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>₹{item.price} × {item.quantity}</p>
              </div>
              <p style={{ fontWeight: 700 }}>₹{item.price * item.quantity}</p>
            </div>
          ))}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "0.5rem", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)" }}><span>Delivery</span><span>{singleOrder.deliveryCharge === 0 ? "FREE" : `₹${singleOrder.deliveryCharge}`}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)" }}><span>Tax</span><span>₹{singleOrder.tax}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.1rem", paddingTop: "0.5rem" }}><span>Total</span><span style={{ color: "var(--color-primary)" }}>₹{singleOrder.grandTotal}</span></div>
          </div>
        </div>
      </div>
    );
  }

  // Orders list
  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <h1 className="section-title">My Orders</h1>
      <p className="section-subtitle">{orders.length} order{orders.length !== 1 ? "s" : ""}</p>

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>📦</p>
          <h3 style={{ fontWeight: 700, marginBottom: "0.5rem" }}>No orders yet</h3>
          <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>Start ordering your favorite food!</p>
          <Link to="/menu" className="btn-primary" style={{ textDecoration: "none" }}>Browse Menu</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="glass food-card" style={{ textDecoration: "none", padding: "1.2rem 1.5rem", borderRadius: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: "1rem", color: "var(--color-text)" }}>Order #{order._id.slice(-8).toUpperCase()}</p>
                <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.3rem" }}>{order.items.length} item{order.items.length > 1 ? "s" : ""} · {new Date(order.createdAt).toLocaleDateString()}</p>
                <span className={`badge ${order.status === "Delivered" ? "badge-veg" : order.status === "Cancelled" ? "badge-nonveg" : "badge-offer"}`} style={{ marginTop: "0.5rem", display: "inline-block" }}>{order.status}</span>
              </div>
              <p style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--color-primary)" }}>₹{order.grandTotal}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
