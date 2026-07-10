import React, { useEffect, useState } from 'react';
import { HiOutlineCreditCard, HiOutlineDeviceMobile } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getActiveCoupons, createCoupon } from '../utils/api';
import { Loader2, Plus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const OffersPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    code: "",
    discountType: "PERCENTAGE",
    discountValue: "",
    maxDiscount: "",
    minOrderAmount: "0",
    description: "",
  });

  const fetchCoupons = async () => {
    try {
      const { data } = await getActiveCoupons();
      setCoupons(data.data);
    } catch (error) {
      toast.error("Failed to load offers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, discountValue: Number(form.discountValue) || 0, minOrderAmount: Number(form.minOrderAmount) || 0 };
      if (form.maxDiscount) payload.maxDiscount = Number(form.maxDiscount);
      await createCoupon(payload);
      toast.success("Coupon created successfully!");
      setShowForm(false);
      setForm({ code: "", discountType: "PERCENTAGE", discountValue: "", maxDiscount: "", minOrderAmount: "0", description: "" });
      fetchCoupons();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create coupon");
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Coupon ${code} copied to clipboard!`);
  };

  const handleClaimOffer = (code) => {
    handleCopyCode(code);
    toast.success(`Redirecting to Menu...`);
    setTimeout(() => {
      navigate('/menu');
    }, 1000);
  };

  return (
    <div style={{ background: '#0D0E1A', minHeight: '100vh', paddingBottom: '4rem', color: '#e8e8f0' }}>
      <div className="page-container" style={{ paddingTop: '2rem' }}>
        
        {/* Section 1: Hero Promotional Banner */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: '320px',
          borderRadius: '16px',
          background: '#121324',
          overflow: 'hidden',
          marginBottom: '3rem',
          display: 'flex',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
        }}>
          {/* Left Content */}
          <div style={{
            position: 'relative',
            zIndex: 2,
            width: '60%',
            padding: '3.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <span style={{
              background: '#FF6B35',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '0.4rem 0.9rem',
              borderRadius: '50px',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              width: 'fit-content',
              marginBottom: '1.2rem',
              boxShadow: '0 4px 10px rgba(255, 107, 53, 0.3)'
            }}>
              Deal of the Day
            </span>
            <h2 style={{
              fontSize: '2.2rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              lineHeight: 1.25,
              marginBottom: '1.8rem',
              color: '#ffffff',
              letterSpacing: '-0.02em'
            }}>
              Craving Luxury? <br />
              <span style={{ color: '#FFB800' }}>Get 60% OFF up to ₹120</span> <br />
              on your first order.
            </h2>
            <button 
              onClick={() => handleClaimOffer('DELUXE60')}
              style={{
              background: '#FF6B35',
              color: '#fff',
              border: 'none',
              padding: '0.9rem 2.2rem',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              width: 'fit-content',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 20px rgba(255, 107, 53, 0.3)',
              fontFamily: 'var(--font-brand)'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 25px rgba(255, 107, 53, 0.5)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 107, 53, 0.3)'; }}
            >
              Claim Offer
            </button>
          </div>
          
          {/* Right Image */}
          <div style={{
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            width: '50%',
            zIndex: 1
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, #121324 0%, rgba(18, 19, 36, 0.9) 15%, transparent 100%)',
              zIndex: 2
            }} />
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=80" 
              alt="Gourmet Fusion Food" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                zIndex: 1
              }}
            />
          </div>
        </div>

        {/* Section 2: Coupon Codes Grid */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{
              fontSize: '1.4rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.01em',
              margin: 0
            }}>Available Coupons</h3>
            {user?.role === "admin" && (
              <button 
                onClick={() => setShowForm(true)}
                className="btn-primary" 
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", borderRadius: "10px", padding: "0.6rem 1.2rem", fontSize: "0.9rem" }}
              >
                <Plus size={16} /> Add New Coupon
              </button>
            )}
          </div>
          
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
              <Loader2 className="animate-spin" size={32} color="#FF6B35" />
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}>
              {coupons.map((coupon, index) => (
                <div key={index} style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '16px',
                  padding: '1.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => { 
                  e.currentTarget.style.borderColor = 'rgba(255, 107, 53, 0.3)'; 
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'; 
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
                }}
                onMouseOut={(e) => { 
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)'; 
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'; 
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{
                      border: '2px dashed rgba(255, 107, 53, 0.6)',
                      background: 'rgba(255, 107, 53, 0.08)',
                      padding: '0.5rem 1.2rem',
                      borderRadius: '8px',
                      fontWeight: 700,
                      letterSpacing: '1.5px',
                      color: '#FFB800',
                      fontFamily: 'monospace',
                      fontSize: '1.15rem'
                    }}>
                      {coupon.code}
                    </div>
                    <button 
                      onClick={() => handleCopyCode(coupon.code)}
                      style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#FF6B35',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.4rem',
                      transition: 'color 0.2s ease, text-shadow 0.2s ease',
                      fontFamily: 'var(--font-brand)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = '#FFB800';
                      e.currentTarget.style.textShadow = '0 0 10px rgba(255, 184, 0, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = '#FF6B35';
                      e.currentTarget.style.textShadow = 'none';
                    }}
                    >
                      Copy Code
                    </button>
                  </div>
                  <p style={{
                    color: '#9494b8',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    margin: 0,
                    fontWeight: 400
                  }}>
                    {coupon.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 3: Bank & Payment Partner Deals */}
        <div>
          <h3 style={{
            fontSize: '1.4rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            marginBottom: '1.5rem',
            color: '#ffffff',
            letterSpacing: '-0.01em'
          }}>Bank & Wallet Offers</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '1.5rem'
          }}>
            {[
              { icon: <HiOutlineCreditCard size={32} strokeWidth={1.5} />, text: 'Flat 15% Instant Discount using Premium Credit Cards', color: '#FFB800' },
              { icon: <HiOutlineDeviceMobile size={32} strokeWidth={1.5} />, text: 'Get up to ₹100 Cashback on UPI Transactions', color: '#FF6B35' }
            ].map((deal, index) => (
              <div key={index} style={{
                background: 'rgba(22, 22, 42, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => { 
                e.currentTarget.style.transform = 'translateY(-3px)'; 
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)'; 
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.background = 'rgba(22, 22, 42, 0.9)';
              }}
              onMouseOut={(e) => { 
                e.currentTarget.style.transform = 'translateY(0)'; 
                e.currentTarget.style.boxShadow = 'none'; 
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.background = 'rgba(22, 22, 42, 0.6)';
              }}
              >
                <div style={{
                  background: `rgba(${deal.color === '#FFB800' ? '255, 184, 0' : '255, 107, 53'}, 0.1)`,
                  color: deal.color,
                  width: '64px',
                  height: '64px',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: `1px solid rgba(${deal.color === '#FFB800' ? '255, 184, 0' : '255, 107, 53'}, 0.2)`
                }}>
                  {deal.icon}
                </div>
                <p style={{
                  color: '#e8e8f0',
                  fontSize: '1.05rem',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  margin: 0
                }}>
                  {deal.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Admin Create Coupon Modal */}
      {showForm && (
        <div style={{ 
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, 
          background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: "1rem" 
        }} onClick={() => setShowForm(false)}>
          <form onSubmit={handleCreateCoupon} className="glass animate-fade-in-up" style={{ padding: "2.5rem", borderRadius: "24px", width: "100%", maxWidth: "550px", position: "relative" }} onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => setShowForm(false)} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: "var(--color-text)", cursor: "pointer" }}>
              <X size={24} />
            </button>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "0.5rem", fontSize: "1.6rem" }}>Create New Coupon</h3>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "2rem" }}>Add a new discount code for your customers.</p>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Coupon Code (e.g., FESTIVE20)</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="input-field" required />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Discount Type</label>
                <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })} className="input-field" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <option value="PERCENTAGE" style={{ background: "var(--color-dark)", color: "#fff" }}>Percentage (%)</option>
                  <option value="FIXED" style={{ background: "var(--color-dark)", color: "#fff" }}>Fixed Amount (₹)</option>
                  <option value="FREE_DELIVERY" style={{ background: "var(--color-dark)", color: "#fff" }}>Free Delivery</option>
                </select>
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Discount Value</label>
                <input type="number" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} className="input-field" required={form.discountType !== "FREE_DELIVERY"} disabled={form.discountType === "FREE_DELIVERY"} />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Min Order Amount (₹)</label>
                <input type="number" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} className="input-field" />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Max Discount (₹) - Optional</label>
                <input type="number" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} className="input-field" disabled={form.discountType !== "PERCENTAGE"} />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Customer Facing Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={2} required placeholder="Get 20% off on all orders above ₹500!" style={{ resize: "vertical" }} />
              </div>
            </div>
            
            <button type="submit" className="btn-primary" style={{ width: "100%", padding: "0.9rem", marginTop: "2rem", fontSize: "1rem" }}>Publish Coupon</button>
          </form>
        </div>
      )}

    </div>
  );
};

export default OffersPage;
