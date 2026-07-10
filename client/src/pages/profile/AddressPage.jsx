import { useState } from "react";
import { HiOutlineHome, HiOutlineBriefcase, HiOutlineLocationMarker, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineCheck, HiOutlineX } from "react-icons/hi";
import toast from "react-hot-toast";

const mockAddresses = [
  { id: 1, tag: "Home", address: "42, Rose Garden Society, MG Road", landmark: "Near City Mall", isDefault: true },
  { id: 2, tag: "Office", address: "7th Floor, Tech Hub, Whitefield", landmark: "Opposite Metro Station", isDefault: false },
];

const tagIcons = { Home: <HiOutlineHome />, Office: <HiOutlineBriefcase />, Other: <HiOutlineLocationMarker /> };

const AddressPage = () => {
  const [roomNumber, setRoomNumber] = useState("");
  const [addresses, setAddresses] = useState(mockAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ tag: "Home", address: "", landmark: "" });

  const handleRoomSave = () => {
    if (!roomNumber.trim()) { toast.error("Please enter a room number"); return; }
    toast.success(`Room ${roomNumber} set as delivery location!`);
  };

  const handleSetDefault = (id) => {
    setAddresses(addresses.map(a => ({ ...a, isDefault: a.id === id })));
    toast.success("Default address updated!");
  };

  const handleDelete = (id) => {
    setAddresses(addresses.filter(a => a.id !== id));
    toast.success("Address removed.");
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!form.address.trim()) { toast.error("Address cannot be empty"); return; }
    if (editingId) {
      setAddresses(addresses.map(a => a.id === editingId ? { ...a, ...form } : a));
      toast.success("Address updated!");
    } else {
      setAddresses([...addresses, { id: Date.now(), ...form, isDefault: addresses.length === 0 }]);
      toast.success("Address saved!");
    }
    setShowForm(false); setEditingId(null); setForm({ tag: "Home", address: "", landmark: "" });
  };

  const openEdit = (addr) => {
    setForm({ tag: addr.tag, address: addr.address, landmark: addr.landmark });
    setEditingId(addr.id); setShowForm(true);
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <h1 className="section-title" style={{ fontSize: "2rem" }}>Manage Addresses</h1>
      <p className="section-subtitle">Choose where you'd like your food delivered.</p>

      {/* Hotel Room Section */}
      <div className="glass" style={{ padding: "2rem", borderRadius: "20px", marginBottom: "2rem", borderLeft: "4px solid var(--color-primary)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
          <div style={{ background: "rgba(255,107,53,0.1)", color: "var(--color-primary)", padding: "0.7rem", borderRadius: "12px", fontSize: "1.4rem" }}>🏨</div>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: "1.1rem" }}>Hotel Room Delivery</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Order directly to your suite</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <input
            type="text"
            className="input-field"
            placeholder="Enter Room / Suite Number (e.g. 305)"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleRoomSave} className="btn-primary" style={{ padding: "0.75rem 1.5rem", whiteSpace: "nowrap" }}>
            Set Room
          </button>
        </div>
      </div>

      {/* Saved Addresses */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 700, fontSize: "1.2rem" }}>Saved Addresses</h2>
        <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ tag: "Home", address: "", landmark: "" }); }} className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", borderRadius: "10px", fontSize: "0.85rem" }}>
          <HiOutlinePlus /> Add New
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {addresses.map((addr) => (
          <div key={addr.id} className="glass" style={{ padding: "1.5rem", borderRadius: "16px", position: "relative", borderColor: addr.isDefault ? "rgba(255,107,53,0.3)" : undefined, transition: "all 0.2s" }}>
            {addr.isDefault && (
              <span style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(34,197,94,0.15)", color: "#22c55e", fontSize: "0.7rem", fontWeight: 700, padding: "0.25rem 0.6rem", borderRadius: "6px" }}>DEFAULT</span>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "1.3rem", color: "var(--color-primary)" }}>{tagIcons[addr.tag] || <HiOutlineLocationMarker />}</span>
              <span style={{ fontWeight: 700, fontSize: "1rem" }}>{addr.tag}</span>
            </div>
            <p style={{ fontSize: "0.9rem", color: "var(--color-text)", marginBottom: "0.3rem" }}>{addr.address}</p>
            <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{addr.landmark}</p>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.2rem", flexWrap: "wrap" }}>
              {!addr.isDefault && (
                <button onClick={() => handleSetDefault(addr.id)} style={{ display: "flex", alignItems: "center", gap: "0.3rem", background: "rgba(34,197,94,0.1)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.2)", padding: "0.4rem 0.8rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 }}>
                  <HiOutlineCheck /> Set Default
                </button>
              )}
              <button onClick={() => openEdit(addr)} style={{ display: "flex", alignItems: "center", gap: "0.3rem", background: "rgba(59,130,246,0.1)", color: "#3b82f6", border: "1px solid rgba(59,130,246,0.2)", padding: "0.4rem 0.8rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 }}>
                <HiOutlinePencil /> Edit
              </button>
              <button onClick={() => handleDelete(addr.id)} style={{ display: "flex", alignItems: "center", gap: "0.3rem", background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)", padding: "0.4rem 0.8rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 }}>
                <HiOutlineTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: "1rem" }} onClick={() => setShowForm(false)}>
          <form onSubmit={handleSaveAddress} className="glass animate-fade-in-up" style={{ padding: "2.5rem", borderRadius: "24px", width: "100%", maxWidth: "480px", position: "relative" }} onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => setShowForm(false)} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: "var(--color-text)", cursor: "pointer" }}><HiOutlineX size={22} /></button>
            <h3 style={{ fontWeight: 700, fontSize: "1.5rem", marginBottom: "1.8rem" }}>{editingId ? "Edit Address" : "Add New Address"}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Address Tag</label>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {["Home", "Office", "Other"].map(tag => (
                    <button key={tag} type="button" onClick={() => setForm({ ...form, tag })} style={{ flex: 1, padding: "0.5rem", borderRadius: "10px", border: `1px solid ${form.tag === tag ? "var(--color-primary)" : "rgba(255,255,255,0.1)"}`, background: form.tag === tag ? "rgba(255,107,53,0.1)" : "transparent", color: form.tag === tag ? "var(--color-primary)" : "var(--color-text-muted)", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Full Address</label>
                <textarea className="input-field" rows={2} placeholder="Street, Area, City, State, PIN" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required style={{ resize: "vertical" }} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Landmark (Optional)</label>
                <input className="input-field" placeholder="e.g. Near City Mall" value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: "100%", padding: "0.9rem", marginTop: "2rem", fontSize: "1rem" }}>
              {editingId ? "Save Changes" : "Add Address"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddressPage;
