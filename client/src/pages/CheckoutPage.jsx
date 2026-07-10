import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { checkoutOrder, validateCoupon, getCouponsForCheckout, getWallet } from "../utils/api";
import { usePayment } from "../hooks/usePayment";
import toast from "react-hot-toast";
import { HiOutlineCreditCard, HiOutlineCash, HiOutlineLocationMarker, HiX, HiOutlineTicket } from "react-icons/hi";
import { Loader2 } from "lucide-react";

const CheckoutPage = () => {
  const { cartItems, subtotal, deliveryCharge: cartDeliveryCharge, tax: cartTax, grandTotal: cartGrandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zipCode: user?.address?.zipCode || "",
  });

  // Coupon Logic
  const [couponCode, setCouponCode] = useState("");
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [loadingCoupons, setLoadingCoupons] = useState(true);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [currentDeliveryCharge, setCurrentDeliveryCharge] = useState(cartDeliveryCharge);

  // Derived Totals
  const finalGrandTotal = subtotal + currentDeliveryCharge + cartTax - discountAmount;

  // Payment UI State
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState("Card");
  const [walletBalance, setWalletBalance] = useState(0);

  const { isProcessing, processPayment } = usePayment();

  // Fetch real wallet balance
  useEffect(() => {
    getWallet().then(({ data }) => setWalletBalance(data.data.walletBalance)).catch(() => {});
  }, []);

  const handleApplyCoupon = async (codeToApply) => {
    const code = codeToApply || couponCode;
    if (!code) return;

    try {
      const { data } = await validateCoupon({ code, subtotal });
      
      if (data.success) {
        if (data.data.isFreeDelivery) {
          setCurrentDeliveryCharge(0);
          setDiscountAmount(0);
          toast.success(`Coupon applied! Free Delivery enabled.`);
        } else {
          setDiscountAmount(data.data.discountAmount);
          setCurrentDeliveryCharge(cartDeliveryCharge); // Reset delivery just in case
          toast.success(`Coupon applied! ₹${data.data.discountAmount} off.`);
        }
        setAppliedCoupon(code);
        setCouponCode(code); // ensure state is synced if called from list
      }
    } catch (err) {
      setDiscountAmount(0);
      setAppliedCoupon(null);
      setCouponCode("");
      toast.error(err.response?.data?.message || "Failed to validate coupon");
    }
  };

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const { data } = await getCouponsForCheckout();
        setAvailableCoupons(data.data);
      } catch (error) {
        console.error("Failed to load coupons", error);
      } finally {
        setLoadingCoupons(false);
      }
    };
    fetchCoupons();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCheckoutInit = async (e) => {
    e.preventDefault();
    if (!address.street || !address.city || !address.zipCode) {
      toast.error("Please fill in all required address fields");
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map((item) => ({
          foodId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        totalPrice: subtotal,
        deliveryCharge: currentDeliveryCharge,
        tax: cartTax,
        discount: discountAmount,
        grandTotal: finalGrandTotal,
        paymentMethod: selectedMethod,
        deliveryAddress: address,
        couponCode: appliedCoupon || null,
      };

      const { data } = await checkoutOrder(orderData);
      setCurrentOrderId(data.orderId);
      setShowPaymentSheet(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to initialize checkout");
    } finally {
      setLoading(false);
    }
  };

  const handlePayNow = async () => {
    try {
      // Wallet payment is already processed at checkout creation, just navigate
      if (selectedMethod === "Wallet") {
        clearCart();
        toast.success("Payment successful! Order placed.");
        navigate(`/orders/${currentOrderId}`);
        return;
      }
      const finalOrder = await processPayment(currentOrderId, selectedMethod);
      clearCart();
      toast.success("Payment successful! Order placed.");
      navigate(`/orders/${finalOrder._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  if (cartItems.length === 0) {
    navigate("/cart");
    return null;
  }

  const walletSufficient = walletBalance >= finalGrandTotal;

  const paymentMethodsList = [
    { id: "Card", label: "Credit/Debit Card", icon: HiOutlineCreditCard, desc: "Visa, Mastercard, RuPay" },
    { id: "UPI", label: "UPI / QR Code", icon: HiOutlineCreditCard, desc: "GPay, PhonePe, Paytm" },
    { id: "Wallet", label: "FoodMan Wallet", icon: HiOutlineCash, desc: walletSufficient ? `Balance: ₹${walletBalance.toFixed(2)} ✓` : `Balance: ₹${walletBalance.toFixed(2)} — Insufficient`, disabled: !walletSufficient },
    { id: "COD", label: "Cash on Delivery", icon: HiOutlineCash, desc: "Pay when you receive" },
  ];

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <h1 className="section-title">Checkout</h1>
      <p className="section-subtitle">Complete your delivery details to proceed</p>

      <form onSubmit={handleCheckoutInit} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 360px", gap: "2.5rem", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Delivery Address */}
          <div className="glass" style={{ padding: "1.5rem", borderRadius: "20px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <HiOutlineLocationMarker style={{ color: "var(--color-primary)" }} /> Delivery Address
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", marginBottom: "0.3rem", display: "block" }}>Street Address</label>
                <input value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="input-field" placeholder="42 MG Road, Koramangala" required />
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", marginBottom: "0.3rem", display: "block" }}>City</label>
                <input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input-field" placeholder="Bangalore" required />
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", marginBottom: "0.3rem", display: "block" }}>State</label>
                <input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input-field" placeholder="Karnataka" />
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-text-muted)", marginBottom: "0.3rem", display: "block" }}>ZIP Code</label>
                <input value={address.zipCode} onChange={(e) => setAddress({ ...address, zipCode: e.target.value })} className="input-field" placeholder="560001" required />
              </div>
            </div>
          </div>

          {/* Coupon Code Section */}
          <div className="glass" style={{ padding: "1.5rem", borderRadius: "20px" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <HiOutlineTicket style={{ color: "#f7c948" }} /> Available Coupons
            </h3>
            
            {loadingCoupons ? (
              <div style={{ display: "flex", justifyContent: "center", padding: "1rem 0" }}>
                <Loader2 className="animate-spin" size={24} color="var(--color-primary)" />
              </div>
            ) : availableCoupons.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {availableCoupons.map(coupon => (
                  <div key={coupon._id} style={{ 
                    border: "1px solid rgba(255,255,255,0.1)", 
                    borderRadius: "12px", 
                    padding: "1rem",
                    background: "rgba(0,0,0,0.2)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    opacity: coupon.isUsed ? 0.6 : 1,
                  }}>
                    <div>
                      <div style={{ 
                        fontWeight: 700, 
                        color: coupon.isUsed ? "var(--color-text-muted)" : "#f7c948",
                        fontFamily: "monospace",
                        fontSize: "1.1rem",
                        marginBottom: "0.3rem"
                      }}>
                        {coupon.code}
                      </div>
                      <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                        {coupon.description}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={coupon.isUsed || appliedCoupon === coupon.code}
                      onClick={() => handleApplyCoupon(coupon.code)}
                      style={{
                        padding: "0.5rem 1rem",
                        borderRadius: "8px",
                        border: "none",
                        background: coupon.isUsed ? "rgba(255,255,255,0.1)" : (appliedCoupon === coupon.code ? "#22c55e" : "var(--color-primary)"),
                        color: coupon.isUsed ? "#888" : "#fff",
                        fontWeight: 600,
                        cursor: coupon.isUsed || appliedCoupon === coupon.code ? "not-allowed" : "pointer",
                        fontSize: "0.85rem",
                        transition: "all 0.2s ease"
                      }}
                    >
                      {coupon.isUsed ? "Already Applied" : (appliedCoupon === coupon.code ? "Applied" : "Apply")}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>No coupons available right now.</p>
            )}
            
            {appliedCoupon && (
              <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#22c55e", fontWeight: 600 }}>
                ✓ Coupon {appliedCoupon} applied successfully!
              </p>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="glass" style={{ padding: "1.5rem", borderRadius: "20px", position: "sticky", top: "90px" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", paddingBottom: "0.8rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>Order Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1rem" }}>
            {cartItems.map((item) => (
              <div key={item._id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span style={{ color: "var(--color-text-muted)" }}>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "0.8rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)" }}><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)" }}><span>Delivery</span><span style={{ color: currentDeliveryCharge === 0 ? "#22c55e" : "inherit" }}>{currentDeliveryCharge === 0 ? "FREE" : `₹${currentDeliveryCharge}`}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-muted)" }}><span>Tax</span><span>₹{cartTax}</span></div>
            {discountAmount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#22c55e", fontWeight: 600 }}><span>Coupon Discount</span><span>- ₹{discountAmount}</span></div>
            )}
            {selectedMethod === "Wallet" && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#22c55e", fontWeight: 600 }}>
                <span>🪙 Wallet Payment</span><span>- ₹{finalGrandTotal}</span>
              </div>
            )}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "0.5rem", paddingTop: "0.8rem", display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.3rem" }}>
              <span>Total</span>
              <span style={{ color: selectedMethod === "Wallet" ? "#22c55e" : "var(--color-primary)" }}>₹{selectedMethod === "Wallet" ? 0 : finalGrandTotal}</span>
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={loading} style={{ width: "100%", marginTop: "1.5rem", padding: "1rem", fontSize: "1.1rem", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Processing..." : `Place Order — ₹${finalGrandTotal}`}
          </button>
        </div>
      </form>

      {/* Payment UI Overlay Sheet */}
      {showPaymentSheet && (
        <div style={{ 
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, 
          background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
          padding: "1rem"
        }}>
          <div className="glass animate-fade-in-up" style={{ 
            width: "100%", maxWidth: "460px", 
            padding: "1.5rem", borderRadius: "24px", position: "relative",
            background: "var(--color-dark)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          }}>
            {!isProcessing && (
              <button 
                onClick={() => setShowPaymentSheet(false)} 
                style={{ position: "absolute", top: "1.2rem", right: "1.2rem", background: "none", border: "none", color: "var(--color-text-muted)", cursor: "pointer" }}
              >
                <HiX size={24} />
              </button>
            )}

            <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.2rem" }}>Secure Checkout</h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>Order ID: #{currentOrderId?.slice(-6).toUpperCase()}</p>
            </div>

            {/* Total Amount Badge */}
            <div style={{ background: "rgba(255,107,53,0.1)", border: "1px solid var(--color-primary)", borderRadius: "14px", padding: "1rem", textAlign: "center", marginBottom: "1.2rem" }}>
              <p style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 600, marginBottom: "0.1rem" }}>Amount to Pay</p>
              <p style={{ fontSize: "1.8rem", fontWeight: 900 }}>₹{finalGrandTotal}</p>
            </div>

            {/* Payment Tabs */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "1.2rem" }}>
              {paymentMethodsList.map((p) => (
                <div 
                  key={p.id} 
                  onClick={() => !isProcessing && !p.disabled && setSelectedMethod(p.id)}
                  style={{ 
                    display: "flex", alignItems: "center", gap: "1rem", padding: "1rem", 
                    borderRadius: "14px", cursor: (isProcessing || p.disabled) ? "not-allowed" : "pointer", 
                    border: selectedMethod === p.id ? "2px solid var(--color-primary)" : "2px solid rgba(255,255,255,0.06)", 
                    background: selectedMethod === p.id ? "rgba(255,107,53,0.05)" : "rgba(0,0,0,0.2)", 
                    transition: "all 0.3s",
                    opacity: (isProcessing && selectedMethod !== p.id) || p.disabled ? 0.45 : 1
                  }}
                >
                  <p.icon style={{ fontSize: "1.6rem", color: selectedMethod === p.id ? "var(--color-primary)" : "var(--color-text-muted)" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: "1rem", color: selectedMethod === p.id ? "#fff" : "var(--color-text)" }}>{p.label}</p>
                    <p style={{ fontSize: "0.75rem", color: p.disabled ? "#ef4444" : "var(--color-text-muted)" }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pay Action Button */}
            <button 
              onClick={handlePayNow}
              disabled={isProcessing}
              className="btn-primary" 
              style={{ width: "100%", padding: "1rem", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem" }}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Verifying...
                </>
              ) : (
                `Pay ₹${finalGrandTotal} Now`
              )}
            </button>
            
            <div style={{ marginTop: "0.8rem", textAlign: "center" }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" style={{ height: "16px", opacity: 0.5, filter: "grayscale(100%) brightness(200%)" }} />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) { 
          form { 
            grid-template-columns: 1fr !important; 
            gap: 1.5rem !important;
          } 
          .glass { position: static !important; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default CheckoutPage;
