import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { 
  getAllFood, createFood, updateFood, deleteFood, 
  getAllOrders, updateOrderStatus, 
  getAllBookings, updateBookingStatus,
  getAdminStats
} from "../utils/api";
import toast from "react-hot-toast";
import { 
  Pencil, Trash2, Plus, RefreshCw, X, TrendingUp, ShoppingBag, Utensils, CheckCircle, Clock, XCircle
} from "lucide-react";

const categories = ["Biryani", "Pizza", "Burger", "Chinese", "North Indian", "South Indian", "Street Food", "Desserts", "Beverages", "Healthy"];
const orderStatuses = ["Pending Payment", "Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const AdminPage = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState("food");
  
  // Data
  const [stats, setStats] = useState({ totalRevenue: 0, activeOrders: 0, activeBookings: 0 });
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Modals & Forms
  const [showForm, setShowForm] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [form, setForm] = useState({ 
    name: "", description: "", price: "", category: "Biryani", 
    image: "", rating: "4.0", restaurant: "", isVeg: false, 
    isBestseller: false, offer: "", deliveryTime: "30-40 min" 
  });

  const fetchStats = async () => {
    try {
      const { data } = await getAdminStats();
      setStats(data.data);
    } catch { /* empty */ }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      if (tab === "food") { 
        const { data } = await getAllFood({}); setFoods(data.data); 
      }
      else if (tab === "orders") { 
        const { data } = await getAllOrders(); setOrders(data.data); 
      }
      else { 
        const { data } = await getAllBookings(); setBookings(data.data); 
      }
      fetchStats();
    } catch { /* empty */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [tab]);

  const handleFoodSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseFloat(form.price), rating: parseFloat(form.rating) };
      if (editingFood) {
        await updateFood(editingFood._id, payload);
        toast.success("Food updated!");
      } else {
        await createFood(payload);
        toast.success("Food added!");
      }
      setShowForm(false); setEditingFood(null);
      setForm({ name: "", description: "", price: "", category: "Biryani", image: "", rating: "4.0", restaurant: "", isVeg: false, isBestseller: false, offer: "", deliveryTime: "30-40 min" });
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || "Failed"); }
  };

  const handleDelete = async (id) => {
    toast((t) => (
      <div>
        <p style={{ marginBottom: "1rem" }}>Are you sure you want to delete this?</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
          <button onClick={() => toast.dismiss(t.id)} className="btn-outline" style={{ padding: "0.4rem 0.8rem" }}>Cancel</button>
          <button 
            onClick={async () => {
              toast.dismiss(t.id);
              try { await deleteFood(id); toast.success("Deleted successfully"); fetchData(); }
              catch { toast.error("Delete failed"); }
            }} 
            className="btn-primary" 
            style={{ padding: "0.4rem 0.8rem", background: "#ef4444" }}
          >
            Delete
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try { await updateOrderStatus(orderId, newStatus); toast.success(`Order status: ${newStatus}`); fetchData(); }
    catch { toast.error("Status update failed"); }
  };

  const handleBookingStatus = async (bookingId, newStatus) => {
    try { await updateBookingStatus(bookingId, newStatus); toast.success(`Booking status: ${newStatus}`); fetchData(); }
    catch { toast.error("Booking update failed"); }
  };

  const openEdit = (food) => {
    setEditingFood(food);
    setForm({ 
      name: food.name, description: food.description, price: food.price.toString(), 
      category: food.category, image: food.image, rating: food.rating.toString(), 
      restaurant: food.restaurant, isVeg: food.isVeg, isBestseller: food.isBestseller, 
      offer: food.offer || "", deliveryTime: food.deliveryTime 
    });
    setShowForm(true);
  };

  const openAdd = () => {
    setEditingFood(null);
    setForm({ name: "", description: "", price: "", category: "Biryani", image: "", rating: "4.0", restaurant: "", isVeg: false, isBestseller: false, offer: "", deliveryTime: "30-40 min" });
    setShowForm(true);
  };

  const tabs = [
    { id: "food", label: "Food Items" }, 
    { id: "orders", label: "Live Orders" }, 
    { id: "bookings", label: "Table Bookings" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Placed": return "rgba(156, 163, 175, 0.2)"; // Gray
      case "Preparing": return "rgba(234, 179, 8, 0.2)"; // Yellow
      case "Out for Delivery": return "rgba(59, 130, 246, 0.2)"; // Blue
      case "Delivered": return "rgba(34, 197, 94, 0.2)"; // Green
      case "Cancelled": return "rgba(239, 68, 68, 0.2)"; // Red
      default: return "rgba(255,255,255,0.1)";
    }
  };

  const getStatusTextColor = (status) => {
    switch (status) {
      case "Placed": return "#9ca3af";
      case "Preparing": return "#eab308";
      case "Out for Delivery": return "#3b82f6";
      case "Delivered": return "#22c55e";
      case "Cancelled": return "#ef4444";
      default: return "#fff";
    }
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      {/* Header & Stats */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 className="section-title" style={{ fontSize: "2rem" }}>Admin Dashboard</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>Manage operations & live metrics</p>
        </div>
        <button onClick={fetchData} className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.6rem 1.2rem", borderRadius: "10px" }}>
          <RefreshCw size={18} /> Refresh
        </button>
      </div>

      {/* Analytics Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
        <div className="glass" style={{ padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ background: "rgba(34, 197, 94, 0.1)", color: "#22c55e", padding: "1rem", borderRadius: "12px" }}>
            <TrendingUp size={28} />
          </div>
          <div>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Total Revenue</p>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700 }}>₹{stats.totalRevenue.toLocaleString()}</h3>
          </div>
        </div>
        <div className="glass" style={{ padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ background: "rgba(234, 179, 8, 0.1)", color: "#eab308", padding: "1rem", borderRadius: "12px" }}>
            <ShoppingBag size={28} />
          </div>
          <div>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Active Orders</p>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700 }}>{stats.activeOrders}</h3>
          </div>
        </div>
        <div className="glass" style={{ padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ background: "rgba(59, 130, 246, 0.1)", color: "#3b82f6", padding: "1rem", borderRadius: "12px" }}>
            <Utensils size={28} />
          </div>
          <div>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Active Bookings</p>
            <h3 style={{ fontSize: "1.8rem", fontWeight: 700 }}>{stats.activeBookings}</h3>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem" }}>
        {tabs.map((t) => (
          <button 
            key={t.id} 
            className={`category-chip ${tab === t.id ? "active" : ""}`} 
            onClick={() => setTab(t.id)}
            style={{ borderRadius: "8px", padding: "0.6rem 1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            {t.label}
            {t.id === "orders" && stats.activeOrders > 0 && (
              <span style={{
                background: tab === t.id ? "white" : "var(--color-primary)",
                color: tab === t.id ? "var(--color-primary-dark, #e55a2b)" : "white",
                fontSize: "0.75rem",
                fontWeight: "900",
                padding: "2px 6px",
                borderRadius: "10px",
                minWidth: "22px",
                textAlign: "center",
                boxShadow: tab === t.id ? "0 2px 5px rgba(0,0,0,0.2)" : "0 2px 5px rgba(255,107,53,0.4)"
              }}>
                {stats.activeOrders}
              </span>
            )}
            {t.id === "bookings" && stats.activeBookings > 0 && (
              <span style={{
                background: tab === t.id ? "white" : "var(--color-primary)",
                color: tab === t.id ? "var(--color-primary-dark, #e55a2b)" : "white",
                fontSize: "0.75rem",
                fontWeight: "900",
                padding: "2px 6px",
                borderRadius: "10px",
                minWidth: "22px",
                textAlign: "center",
                boxShadow: tab === t.id ? "0 2px 5px rgba(0,0,0,0.2)" : "0 2px 5px rgba(255,107,53,0.4)"
              }}>
                {stats.activeBookings}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Food Tab ── */}
      {tab === "food" && (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
            <button onClick={openAdd} className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem", borderRadius: "10px" }}>
              <Plus size={18} /> Add Food Item
            </button>
          </div>

          {loading ? <p style={{ textAlign: "center", padding: "2rem" }}>Loading food items...</p> : (
            <div className="glass" style={{ borderRadius: "16px", overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Item</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Category</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Price</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Rating</th>
                      <th style={{ textAlign: "right", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {foods.map((food) => (
                      <tr key={food._id} className="transition-all duration-200 hover:bg-slate-800/50" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <td style={{ padding: "1rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                          <img src={food.image} alt={food.name} style={{ width: "50px", height: "50px", borderRadius: "10px", objectFit: "cover" }} />
                          <div>
                            <p style={{ fontWeight: 600 }}>{food.name}</p>
                            <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{food.restaurant}</p>
                          </div>
                        </td>
                        <td style={{ padding: "1rem" }}><span className="badge badge-offer">{food.category}</span></td>
                        <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary)" }}>₹{food.price}</td>
                        <td style={{ padding: "1rem", fontWeight: 600 }}>⭐ {food.rating}</td>
                        <td style={{ padding: "1rem 1.5rem", textAlign: "right" }}>
                          <button onClick={() => openEdit(food)} style={{ background: "rgba(59,130,246,0.1)", border: "none", color: "#3b82f6", padding: "0.5rem", borderRadius: "8px", cursor: "pointer", marginRight: "0.5rem", transition: "0.2s" }} title="Edit"><Pencil size={18} /></button>
                          <button onClick={() => handleDelete(food._id)} style={{ background: "rgba(239,68,68,0.1)", border: "none", color: "#ef4444", padding: "0.5rem", borderRadius: "8px", cursor: "pointer", transition: "0.2s" }} title="Delete"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* ── Orders Tab ── */}
      {tab === "orders" && (
        <>
          {loading ? <p style={{ textAlign: "center", padding: "2rem" }}>Loading orders...</p> : orders.length === 0 ? <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>No live orders found</p> : (
            <div className="glass" style={{ borderRadius: "16px", overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Order ID</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Customer Details</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Items</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Total Bill</th>
                      <th style={{ textAlign: "right", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="transition-all duration-200 hover:bg-slate-800/50" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <td style={{ padding: "1rem 1.5rem", fontWeight: 700 }}>#{order._id.slice(-8).toUpperCase()}</td>
                        <td style={{ padding: "1rem" }}>
                          <p style={{ fontWeight: 600 }}>{order.user?.name}</p>
                          <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                            {order.deliveryAddress?.street}, {order.deliveryAddress?.city} - {order.deliveryAddress?.zipCode}
                          </p>
                          <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.2rem" }}>
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                        </td>
                        <td style={{ padding: "1rem", fontSize: "0.9rem" }}>{order.items.map((i) => `${i.name} (${i.quantity})`).join(", ")}</td>
                        <td style={{ padding: "1rem" }}>
                          <p style={{ fontWeight: 700, color: "var(--color-primary)" }}>₹{order.grandTotal}</p>
                          <p style={{ fontSize: "0.75rem", color: order.paymentStatus === "Paid" ? "#22c55e" : "#eab308" }}>
                            {order.paymentMethod} · {order.paymentStatus}
                          </p>
                        </td>
                        <td style={{ padding: "1rem 1.5rem", textAlign: "right" }}>
                          <select 
                            value={order.status} 
                            onChange={(e) => handleStatusChange(order._id, e.target.value)} 
                            className="input-field" 
                            style={{ 
                              width: "160px", padding: "0.5rem", fontWeight: 600,
                              background: getStatusColor(order.status),
                              color: getStatusTextColor(order.status),
                              border: `1px solid ${getStatusTextColor(order.status)}50`
                            }}
                          >
                            {orderStatuses.map((s) => <option key={s} value={s} style={{ background: "var(--color-dark)", color: "#fff" }}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* ── Bookings Tab ── */}
      {tab === "bookings" && (
        <>
          {loading ? <p style={{ textAlign: "center", padding: "2rem" }}>Loading reservations...</p> : bookings.length === 0 ? <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>No table reservations found</p> : (
            <div className="glass" style={{ borderRadius: "16px", overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Booking ID</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Customer</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Restaurant</th>
                      <th style={{ textAlign: "left", padding: "1rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Date & Time</th>
                      <th style={{ textAlign: "right", padding: "1rem 1.5rem", fontWeight: 600, color: "var(--color-text-muted)" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b._id} className="transition-all duration-200 hover:bg-slate-800/50" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <td style={{ padding: "1rem 1.5rem", fontWeight: 700 }}>#{b._id.slice(-6).toUpperCase()}</td>
                        <td style={{ padding: "1rem" }}>
                          <p style={{ fontWeight: 600 }}>{b.user?.name}</p>
                          <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{b.guests} Guests</p>
                        </td>
                        <td style={{ padding: "1rem", fontWeight: 600 }}>{b.restaurantName}</td>
                        <td style={{ padding: "1rem" }}>
                          <p>{new Date(b.date).toLocaleDateString()}</p>
                          <p style={{ fontSize: "0.8rem", color: "var(--color-primary)" }}>{b.time}</p>
                        </td>
                        <td style={{ padding: "1rem 1.5rem", textAlign: "right" }}>
                          {b.status === "Pending" ? (
                            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                              <button onClick={() => handleBookingStatus(b._id, "Confirmed")} className="btn-primary" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                                <CheckCircle size={14} /> Approve
                              </button>
                              <button onClick={() => handleBookingStatus(b._id, "Cancelled")} className="btn-outline" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.3rem", color: "#ef4444", borderColor: "#ef4444" }}>
                                <XCircle size={14} /> Reject
                              </button>
                            </div>
                          ) : (
                            <span className="badge" style={{ 
                              background: b.status === "Confirmed" ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)",
                              color: b.status === "Confirmed" ? "#22c55e" : "#ef4444",
                            }}>
                              {b.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal Overlay for Food Form */}
      {showForm && (
        <div style={{ 
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, 
          background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 
        }}>
          <form onSubmit={handleFoodSubmit} className="glass" style={{ padding: "2rem", borderRadius: "20px", width: "100%", maxWidth: "600px", position: "relative" }}>
            <button type="button" onClick={() => setShowForm(false)} style={{ position: "absolute", top: "1rem", right: "1rem", background: "none", border: "none", color: "var(--color-text)", cursor: "pointer" }}>
              <X size={24} />
            </button>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem", fontSize: "1.5rem" }}>{editingFood ? "Edit" : "Add"} Food Item</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Food Name" required />
              <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" placeholder="Price (INR)" type="number" required />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" style={{ background: "rgba(255,255,255,0.05)" }}>
                {categories.map((c) => <option key={c} value={c} style={{ background: "var(--color-dark)", color: "#fff" }}>{c}</option>)}
              </select>
              <input value={form.restaurant} onChange={(e) => setForm({ ...form, restaurant: e.target.value })} className="input-field" placeholder="Restaurant Name" />
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input-field" placeholder="Image URL / Path" style={{ gridColumn: "1 / -1" }} />
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" placeholder="Description" rows={3} style={{ gridColumn: "1 / -1", resize: "vertical" }} />
              <input value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input-field" placeholder="Rating (0-5)" type="number" step="0.1" min="0" max="5" />
              <input value={form.deliveryTime} onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })} className="input-field" placeholder="Est. Prep/Delivery Time" />
              <input value={form.offer} onChange={(e) => setForm({ ...form, offer: e.target.value })} className="input-field" placeholder="Offer Tag (e.g. 20% OFF)" />
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", fontSize: "0.9rem" }}>
                  <input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} /> Vegetarian
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", fontSize: "0.9rem" }}>
                  <input type="checkbox" checked={form.isBestseller} onChange={(e) => setForm({ ...form, isBestseller: e.target.checked })} /> Bestseller
                </label>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline" style={{ flex: 1, padding: "0.8rem" }}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ flex: 1, padding: "0.8rem" }}>{editingFood ? "Save Changes" : "Create Item"}</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default AdminPage;
