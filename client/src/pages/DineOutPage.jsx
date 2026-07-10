import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { createBooking, getMyBookings } from "../utils/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineStar, HiOutlineClock, HiOutlineUserGroup, HiOutlineCalendar } from "react-icons/hi";

const restaurants = [
  { name: "Paradise Biryani", cuisine: "Biryani, North Indian", rating: 4.5, time: "Open till 11 PM", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80", tables: 12 },
  { name: "Pizza Hub", cuisine: "Pizza, Italian, Pasta", rating: 4.3, time: "Open till 12 AM", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80", tables: 8 },
  { name: "Punjab Grill", cuisine: "North Indian, Mughlai", rating: 4.8, time: "Open till 11:30 PM", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&q=80", tables: 15 },
  { name: "Wok Express", cuisine: "Chinese, Thai, Asian", rating: 4.2, time: "Open till 10:30 PM", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80", tables: 10 },
  { name: "Sagar Ratna", cuisine: "South Indian, Dosa", rating: 4.5, time: "Open till 10 PM", image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80", tables: 20 },
  { name: "Cafe Mocha", cuisine: "Cafe, Desserts, Coffee", rating: 4.4, time: "Open till 11 PM", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80", tables: 6 },
  { name: "The Great Indian Thali", cuisine: "North Indian, Rajasthani", rating: 4.6, time: "Open till 10:30 PM", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80", tables: 18 },
  { name: "Bistro 57", cuisine: "Cafe, Continental", rating: 4.3, time: "Open till 11:30 PM", image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=400&q=80", tables: 14 },
  { name: "Nawabi Feast", cuisine: "Mughlai, Awadhi", rating: 4.7, time: "Open till 11 PM", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400&q=80", tables: 10 },
];

const DineOutPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedRest, setSelectedRest] = useState(null);
  const [booking, setBooking] = useState({ guests: 2, date: "", time: "", specialRequest: "", contactPhone: "" });
  const [loading, setLoading] = useState(false);
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    if (user) {
      const fetchBookings = async () => {
        try {
          const { data } = await getMyBookings();
          setMyBookings(data.data);
        } catch { /* empty */ }
      };
      fetchBookings();
    }
  }, [user]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) { toast.error("Please login to book a table"); navigate("/login"); return; }
    if (!booking.date || !booking.time) { toast.error("Please select date and time"); return; }
    setLoading(true);
    try {
      await createBooking({ restaurantName: selectedRest.name, ...booking });
      toast.success(`Table booked at ${selectedRest.name}!`);
      setSelectedRest(null);
      setBooking({ guests: 2, date: "", time: "", specialRequest: "", contactPhone: "" });
      const { data } = await getMyBookings();
      setMyBookings(data.data);
    } catch (err) { toast.error(err.response?.data?.message || "Booking failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      {user && user.role !== "admin" && myBookings.length > 0 && (
        <div style={{ marginBottom: "3rem" }}>
          <h2 className="section-title" style={{ fontSize: "1.5rem" }}>My Bookings</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
            {myBookings.map((b) => (
              <div key={b._id} className="glass" style={{ padding: "1rem", borderRadius: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <h3 style={{ fontWeight: 700 }}>{b.restaurantName}</h3>
                  <span className={`badge ${b.status === "Confirmed" ? "badge-veg" : b.status === "Cancelled" ? "badge-nonveg" : "badge-offer"}`}>
                    {b.status}
                  </span>
                </div>
                <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <HiOutlineCalendar /> {new Date(b.date).toLocaleDateString()} at {b.time}
                </p>
                <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "4px", marginTop: "4px" }}>
                  <HiOutlineUserGroup /> {b.guests} Guests
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <h1 className="section-title">Dine Out</h1>
      <p className="section-subtitle">Browse restaurants and book a table for your next meal</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
        {restaurants.map((rest) => (
          <div key={rest.name} className="glass food-card" style={{ borderRadius: "20px", overflow: "hidden" }}>
            <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
              <img src={rest.image} alt={rest.name} className="food-card-image" style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "80px", background: "linear-gradient(transparent, rgba(15,15,35,0.9))" }} />
              <div style={{ position: "absolute", bottom: "12px", left: "16px", right: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", background: "rgba(34,197,94,0.2)", color: "#22c55e", padding: "0.3rem 0.7rem", borderRadius: "8px", fontWeight: 700, fontSize: "0.8rem" }}>
                  <HiOutlineStar /> {rest.rating}
                </span>
                <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <HiOutlineClock /> {rest.time}
                </span>
              </div>
            </div>
            <div style={{ padding: "1.2rem 1.5rem" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.3rem" }}>{rest.name}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginBottom: "0.8rem" }}>{rest.cuisine}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <HiOutlineUserGroup /> {rest.tables} tables available
                </span>
                {user?.role !== "admin" ? (
                  <button onClick={() => {
                    if (!user) {
                      toast.error("Please login to book a table");
                      navigate("/login");
                      return;
                    }
                    setSelectedRest(rest);
                  }} className="btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem" }}>Book a Table</button>
                ) : (
                  <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "600", padding: "0.5rem 1.2rem", background: "rgba(255,107,53,0.1)", borderRadius: "8px" }}>Admin View</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedRest && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: "1rem" }} onClick={() => setSelectedRest(null)}>
          <div className="glass animate-fade-in-up" style={{ maxWidth: "500px", width: "100%", padding: "2rem", borderRadius: "24px" }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.3rem" }}>Book a Table</h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>at {selectedRest.name}</p>
            <form onSubmit={handleBook}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", display: "block", marginBottom: "0.3rem" }}>
                    <HiOutlineCalendar style={{ marginRight: "4px", verticalAlign: "middle" }} /> Date
                  </label>
                  <input type="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} className="input-field" required />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", display: "block", marginBottom: "0.3rem" }}>
                    <HiOutlineClock style={{ marginRight: "4px", verticalAlign: "middle" }} /> Time
                  </label>
                  <input type="time" value={booking.time} onChange={(e) => setBooking({ ...booking, time: e.target.value })} className="input-field" required />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", display: "block", marginBottom: "0.3rem" }}>Guests</label>
                  <input type="number" min="1" max="20" value={booking.guests} onChange={(e) => setBooking({ ...booking, guests: parseInt(e.target.value) })} className="input-field" />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", display: "block", marginBottom: "0.3rem" }}>Phone</label>
                  <input type="tel" value={booking.contactPhone} onChange={(e) => setBooking({ ...booking, contactPhone: e.target.value })} className="input-field" placeholder="+91 98765..." />
                </div>
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", display: "block", marginBottom: "0.3rem" }}>Special Request</label>
                <textarea value={booking.specialRequest} onChange={(e) => setBooking({ ...booking, specialRequest: e.target.value })} className="input-field" placeholder="Birthday, window seat, etc." rows={2} style={{ resize: "vertical" }} />
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="button" onClick={() => setSelectedRest(null)} className="btn-outline" style={{ flex: 1 }}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={loading} style={{ flex: 1, opacity: loading ? 0.7 : 1 }}>{loading ? "Booking..." : "Confirm Booking"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DineOutPage;
