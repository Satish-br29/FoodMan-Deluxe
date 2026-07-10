import { useState } from "react";
import { HiOutlineAdjustments, HiOutlineClock, HiOutlineCurrencyRupee } from "react-icons/hi";
import toast from "react-hot-toast";

const AdminConfigPage = () => {
  const [config, setConfig] = useState({
    isAcceptingOrders: true,
    openTime: "08:00",
    closeTime: "23:00",
    deliveryFee: 40,
    taxPercentage: 5,
  });

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Global Configuration Saved (Mock)");
  };

  const toggleStoreStatus = () => {
    const newState = !config.isAcceptingOrders;
    setConfig({ ...config, isAcceptingOrders: newState });
    toast(newState ? "Store is now OPEN" : "Store is now CLOSED!", {
      icon: newState ? "✅" : "🚨",
      style: {
        background: newState ? "rgba(34, 197, 94, 0.9)" : "rgba(239, 68, 68, 0.9)",
        color: "#fff",
      }
    });
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <h1 className="section-title">Store Configuration</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>Global master control for hotel food operations.</p>
        </div>
        <button className="btn-primary" onClick={handleSave}>Save Changes</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
        
        {/* Store Master Switch */}
        <div className="glass" style={{ padding: "2rem", borderRadius: "16px", borderLeft: `4px solid ${config.isAcceptingOrders ? "var(--color-success)" : "var(--color-danger)"}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.3rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                <HiOutlineAdjustments className={config.isAcceptingOrders ? "text-success" : "text-danger"} /> 
                Master Store Status
              </h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
                Instantly pause incoming orders in emergencies or busy hours.
              </p>
            </div>
            <button
              onClick={toggleStoreStatus}
              style={{
                width: "80px",
                height: "40px",
                borderRadius: "30px",
                background: config.isAcceptingOrders ? "var(--color-success)" : "var(--color-danger)",
                position: "relative",
                cursor: "pointer",
                border: "none",
                transition: "background 0.3s",
                boxShadow: `0 0 20px ${config.isAcceptingOrders ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  left: config.isAcceptingOrders ? "44px" : "4px",
                  width: "32px",
                  height: "32px",
                  background: "#fff",
                  borderRadius: "50%",
                  transition: "left 0.3s",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
                }}
              />
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {/* Operational Hours */}
          <div className="glass" style={{ padding: "2rem", borderRadius: "16px" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "1.1rem", fontWeight: "600" }}>
              <HiOutlineClock className="text-primary" /> Operational Hours
            </h3>
            <div style={{ display: "flex", gap: "1rem" }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Opening Time</label>
                <input
                  type="time"
                  className="input-field"
                  value={config.openTime}
                  onChange={(e) => setConfig({ ...config, openTime: e.target.value })}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Closing Time</label>
                <input
                  type="time"
                  className="input-field"
                  value={config.closeTime}
                  onChange={(e) => setConfig({ ...config, closeTime: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Fees & Taxes */}
          <div className="glass" style={{ padding: "2rem", borderRadius: "16px" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "1.1rem", fontWeight: "600" }}>
              <HiOutlineCurrencyRupee className="text-primary" /> Global Platform Controls
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Base Delivery Fee (₹)</label>
                <input
                  type="number"
                  className="input-field"
                  value={config.deliveryFee}
                  onChange={(e) => setConfig({ ...config, deliveryFee: Number(e.target.value) })}
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Global Tax Percentage (GST %)</label>
                <input
                  type="number"
                  className="input-field"
                  value={config.taxPercentage}
                  onChange={(e) => setConfig({ ...config, taxPercentage: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminConfigPage;
