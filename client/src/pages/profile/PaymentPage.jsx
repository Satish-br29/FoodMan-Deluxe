import { useState } from "react";
import { HiOutlineTrash, HiOutlinePlus, HiOutlineX, HiOutlineCheck } from "react-icons/hi";
import toast from "react-hot-toast";

const mockCards = [
  { id: 1, type: "Visa", last4: "4321", expiry: "08/27", name: "Amit Kumar" },
  { id: 2, type: "Mastercard", last4: "8890", expiry: "11/25", name: "Amit Kumar" },
];

const cardGradients = {
  Visa: "linear-gradient(135deg, #1a1f71 0%, #0d47a1 100%)",
  Mastercard: "linear-gradient(135deg, #eb001b 0%, #f79e1b 100%)",
  Other: "linear-gradient(135deg, #4a0080 0%, #7b1fa2 100%)",
};

const PaymentPage = () => {
  const [cards, setCards] = useState(mockCards);
  const [upiId, setUpiId] = useState("");
  const [savedUpi, setSavedUpi] = useState("user@oksbi");
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({ type: "Visa", last4: "", expiry: "", name: "" });

  const handleRemoveCard = (id) => {
    setCards(cards.filter(c => c.id !== id));
    toast.success("Card removed.");
  };

  const handleSaveUpi = () => {
    if (!upiId.includes("@")) { toast.error("Please enter a valid UPI ID (e.g. user@upi)"); return; }
    setSavedUpi(upiId);
    setUpiId("");
    toast.success("UPI ID saved successfully!");
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (newCard.last4.length !== 4) { toast.error("Please enter last 4 digits only"); return; }
    setCards([...cards, { id: Date.now(), ...newCard }]);
    toast.success("Card linked successfully!");
    setShowAddCard(false);
    setNewCard({ type: "Visa", last4: "", expiry: "", name: "" });
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <h1 className="section-title" style={{ fontSize: "2rem" }}>Payment Methods</h1>
      <p className="section-subtitle">Manage your saved cards and payment preferences.</p>

      {/* Saved Cards Section */}
      <div style={{ marginBottom: "3rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.15rem" }}>Saved Cards</h2>
          <button onClick={() => setShowAddCard(true)} className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", borderRadius: "10px", fontSize: "0.85rem" }}>
            <HiOutlinePlus /> Link New Card
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {cards.map((card) => (
            <div key={card.id} style={{ background: cardGradients[card.type] || cardGradients.Other, borderRadius: "20px", padding: "1.8rem", position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
              {/* Card shine effect */}
              <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "130px", height: "130px", background: "rgba(255,255,255,0.06)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", top: "40px", right: "-10px", width: "80px", height: "80px", background: "rgba(255,255,255,0.04)", borderRadius: "50%" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
                <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "rgba(255,255,255,0.9)", letterSpacing: "1px" }}>{card.type}</span>
                <button onClick={() => handleRemoveCard(card.id)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "rgba(255,255,255,0.7)", padding: "0.4rem", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.2s" }} title="Remove Card">
                  <HiOutlineTrash size={16} />
                </button>
              </div>
              <p style={{ fontSize: "1.3rem", fontWeight: 600, color: "rgba(255,255,255,0.85)", letterSpacing: "3px", marginBottom: "1.5rem" }}>•••• •••• •••• {card.last4}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.2rem", textTransform: "uppercase", letterSpacing: "1px" }}>Card Holder</p>
                  <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>{card.name}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.2rem", textTransform: "uppercase", letterSpacing: "1px" }}>Expires</p>
                  <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>{card.expiry}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* UPI Section */}
      <div className="glass" style={{ padding: "2rem", borderRadius: "20px", marginBottom: "3rem" }}>
        <h2 style={{ fontWeight: 700, fontSize: "1.15rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "1.4rem" }}>📱</span> UPI Settings
        </h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
          Saved UPI: <strong style={{ color: "var(--color-primary)" }}>{savedUpi}</strong>
        </p>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <input
            className="input-field"
            placeholder="New UPI ID (e.g. name@upi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleSaveUpi} className="btn-primary" style={{ padding: "0.75rem 1.5rem", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <HiOutlineCheck /> Verify & Save
          </button>
        </div>
      </div>

      {/* Add Card Modal */}
      {showAddCard && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: "1rem" }} onClick={() => setShowAddCard(false)}>
          <form onSubmit={handleAddCard} className="glass animate-fade-in-up" style={{ padding: "2.5rem", borderRadius: "24px", width: "100%", maxWidth: "460px", position: "relative" }} onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => setShowAddCard(false)} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: "var(--color-text)", cursor: "pointer" }}><HiOutlineX size={22} /></button>
            <h3 style={{ fontWeight: 700, fontSize: "1.5rem", marginBottom: "1.8rem" }}>Link New Card</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Card Type</label>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {["Visa", "Mastercard", "Other"].map(t => (
                    <button key={t} type="button" onClick={() => setNewCard({ ...newCard, type: t })} style={{ flex: 1, padding: "0.5rem", borderRadius: "10px", border: `1px solid ${newCard.type === t ? "var(--color-primary)" : "rgba(255,255,255,0.1)"}`, background: newCard.type === t ? "rgba(255,107,53,0.1)" : "transparent", color: newCard.type === t ? "var(--color-primary)" : "var(--color-text-muted)", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>{t}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Cardholder Name</label>
                <input className="input-field" placeholder="Name as on card" value={newCard.name} onChange={e => setNewCard({ ...newCard, name: e.target.value })} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Last 4 Digits</label>
                  <input className="input-field" placeholder="4321" maxLength={4} value={newCard.last4} onChange={e => setNewCard({ ...newCard, last4: e.target.value })} required />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Expiry (MM/YY)</label>
                  <input className="input-field" placeholder="08/27" value={newCard.expiry} onChange={e => setNewCard({ ...newCard, expiry: e.target.value })} required />
                </div>
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: "100%", padding: "0.9rem", marginTop: "2rem", fontSize: "1rem" }}>Link Card</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
