import { useState, useEffect, useCallback } from "react";
import { HiOutlinePlus, HiOutlineRefresh } from "react-icons/hi";
import { getWallet, addMoneyToWallet, convertCoinsToWallet, getActiveCoupons } from "../../utils/api";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const WalletPage = () => {
  const [wallet, setWallet] = useState({ walletBalance: 0, foodmanCoins: 0, exchangeRate: 10, minCoinsToConvert: 200, coinsValue: 0 });
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addMoneyAmount, setAddMoneyAmount] = useState("");
  const [coinsToConvert, setCoinsToConvert] = useState("");
  const [adding, setAdding] = useState(false);
  const [converting, setConverting] = useState(false);
  const quickAmounts = [100, 200, 500, 1000];

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [walletRes, couponsRes] = await Promise.all([getWallet(), getActiveCoupons()]);
      setWallet(walletRes.data.data);
      setCoupons(couponsRes.data.data);
    } catch {
      toast.error("Failed to load wallet data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleAddMoney = async () => {
    const amount = parseFloat(addMoneyAmount);
    if (!amount || amount < 10) { toast.error("Minimum top-up is ₹10"); return; }
    setAdding(true);
    try {
      const { data } = await addMoneyToWallet(amount);
      setWallet(prev => ({ ...prev, walletBalance: data.data.walletBalance }));
      toast.success(`₹${amount} added to your wallet!`);
      setAddMoneyAmount("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add money");
    } finally { setAdding(false); }
  };

  const handleConvertCoins = async () => {
    const coins = parseInt(coinsToConvert);
    if (!coins) { toast.error("Enter coins to convert"); return; }
    if (coins < wallet.minCoinsToConvert) { toast.error(`Minimum ${wallet.minCoinsToConvert} coins required`); return; }
    if (coins > wallet.foodmanCoins) { toast.error("Not enough coins"); return; }
    setConverting(true);
    try {
      const { data } = await convertCoinsToWallet(coins);
      setWallet(prev => ({ ...prev, walletBalance: data.data.walletBalance, foodmanCoins: data.data.foodmanCoins, coinsValue: data.data.foodmanCoins / wallet.exchangeRate }));
      toast.success(data.message);
      setCoinsToConvert("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Conversion failed");
    } finally { setConverting(false); }
  };

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`"${code}" copied!`);
  };

  if (loading) return (
    <div className="page-container" style={{ paddingTop: "4rem", display: "flex", justifyContent: "center" }}>
      <Loader2 className="animate-spin" size={36} color="var(--color-primary)" />
    </div>
  );

  const coinsProgress = Math.min((wallet.foodmanCoins / wallet.minCoinsToConvert) * 100, 100);

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "0.5rem" }}>
        <h1 className="section-title" style={{ fontSize: "2rem", marginBottom: 0 }}>FoodMan Wallet & Rewards</h1>
        <button onClick={fetchData} style={{ background: "none", border: "none", color: "var(--color-text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.85rem" }}>
          <HiOutlineRefresh /> Refresh
        </button>
      </div>
      <p className="section-subtitle">Your live balance, coins, and exclusive offers.</p>

      {/* Balance + Coins Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>

        {/* Wallet Balance Card */}
        <div style={{ background: "linear-gradient(135deg, #1a1045 0%, #c75000 150%)", borderRadius: "24px", padding: "2.5rem", boxShadow: "0 16px 48px rgba(255,107,53,0.25)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "180px", height: "180px", background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.4rem" }}>Wallet Balance</p>
          <h2 style={{ fontSize: "3rem", fontWeight: 800, color: "#fff", marginBottom: "0.3rem" }}>₹{wallet.walletBalance.toFixed(2)}</h2>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", marginBottom: "1.8rem" }}>Used instantly at checkout</p>

          {/* Quick amounts */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
            {quickAmounts.map(amt => (
              <button key={amt} onClick={() => setAddMoneyAmount(String(amt))} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)", padding: "0.3rem 0.75rem", borderRadius: "20px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 }}>
                +₹{amt}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <input
              type="number"
              placeholder="Amount (min ₹10)"
              value={addMoneyAmount}
              onChange={(e) => setAddMoneyAmount(e.target.value)}
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "10px", padding: "0.6rem 1rem", color: "#fff", fontSize: "0.9rem", flex: 1, outline: "none" }}
            />
            <button onClick={handleAddMoney} disabled={adding} style={{ background: "#fff", color: "var(--color-primary)", border: "none", padding: "0.6rem 1.2rem", borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.3rem", whiteSpace: "nowrap", opacity: adding ? 0.7 : 1 }}>
              {adding ? <Loader2 className="animate-spin" size={16} /> : <HiOutlinePlus />} Add
            </button>
          </div>
        </div>

        {/* FoodMan Coins Card */}
        <div style={{ background: "linear-gradient(135deg, #0f2a0f 0%, #1e5c1e 100%)", borderRadius: "24px", padding: "2.5rem", boxShadow: "0 16px 48px rgba(34,197,94,0.1)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "150px", height: "150px", background: "rgba(34,197,94,0.08)", borderRadius: "50%" }} />
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.55)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.4rem" }}>FoodMan Coins</p>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.3rem" }}>
            <span style={{ fontSize: "1.8rem" }}>🪙</span>
            <h2 style={{ fontSize: "3rem", fontWeight: 800, color: "#22c55e" }}>{wallet.foodmanCoins}</h2>
          </div>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", marginBottom: "1.2rem" }}>
            ≈ ₹{wallet.coinsValue.toFixed(2)} value &nbsp;·&nbsp; Rate: {wallet.exchangeRate} coins = ₹1
          </p>

          {/* Progress to min conversion */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.4rem" }}>
              <span>Min to convert: {wallet.minCoinsToConvert} coins</span>
              <span>{Math.max(0, wallet.minCoinsToConvert - wallet.foodmanCoins)} more needed</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "10px", height: "7px", overflow: "hidden" }}>
              <div style={{ width: `${coinsProgress}%`, height: "100%", background: "linear-gradient(90deg, #22c55e, #86efac)", borderRadius: "10px", transition: "width 0.5s" }} />
            </div>
          </div>

          {/* Convert section */}
          {wallet.foodmanCoins >= wallet.minCoinsToConvert ? (
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <input
                type="number"
                placeholder={`Min ${wallet.minCoinsToConvert} coins`}
                value={coinsToConvert}
                onChange={(e) => setCoinsToConvert(e.target.value)}
                max={wallet.foodmanCoins}
                style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "10px", padding: "0.6rem 1rem", color: "#fff", fontSize: "0.9rem", flex: 1, outline: "none" }}
              />
              <button onClick={handleConvertCoins} disabled={converting} style={{ background: "#22c55e", color: "#0f2a0f", border: "none", padding: "0.6rem 1rem", borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "0.85rem", whiteSpace: "nowrap", opacity: converting ? 0.7 : 1 }}>
                {converting ? <Loader2 className="animate-spin" size={16} /> : "Convert →"}
              </button>
            </div>
          ) : (
            <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>Earn more coins by placing orders to unlock conversion!</p>
          )}
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", marginTop: "0.6rem" }}>You earn 5 coins per ₹100 spent on every delivered order.</p>
        </div>
      </div>

      {/* Available Coupons */}
      <div>
        <h2 style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1.5rem" }}>Your Available Coupons</h2>
        {coupons.length === 0 ? (
          <div className="glass" style={{ padding: "3rem", textAlign: "center", borderRadius: "16px", color: "var(--color-text-muted)" }}>No coupons available right now.</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.2rem" }}>
            {coupons.map((c, i) => (
              <div key={i} className="glass" style={{ padding: "1.5rem", borderRadius: "16px", borderLeft: "4px solid var(--color-primary)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", transition: "transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, fontSize: "1rem", color: "#FFB800", letterSpacing: "1px", fontFamily: "monospace" }}>{c.code}</p>
                  <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", marginTop: "0.3rem", lineHeight: 1.4 }}>{c.description}</p>
                </div>
                <button onClick={() => handleCopy(c.code)} style={{ background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.25)", color: "var(--color-primary)", padding: "0.5rem 0.9rem", borderRadius: "8px", cursor: "pointer", fontWeight: 700, fontSize: "0.8rem", whiteSpace: "nowrap" }}>
                  Copy
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletPage;
