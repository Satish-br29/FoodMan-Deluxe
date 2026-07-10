import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
} from "react-icons/hi";

const LoginPage = ({ defaultSignUp = false }) => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine initial view based on route path if props not specified
  const isRegisterRoute = location.pathname === "/register" || defaultSignUp;
  const [isSignUp, setIsSignUp] = useState(isRegisterRoute);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Sync state if pathname changes
  useEffect(() => {
    setIsSignUp(location.pathname === "/register");
  }, [location.pathname]);

  // Track window resizing for responsive layout
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sign In Form States
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [showSignInPass, setShowSignInPass] = useState(false);
  const [signInLoading, setSignInLoading] = useState(false);

  // Sign Up Form States
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPhone, setSignUpPhone] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpLoading, setSignUpLoading] = useState(false);

  // Toggle View Handler (also updates URL gracefully)
  const handleToggle = (toSignUp) => {
    setIsSignUp(toSignUp);
    if (toSignUp) {
      navigate("/register", { replace: true });
    } else {
      navigate("/login", { replace: true });
    }
  };

  // Sign In Form Submit
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    const emailLower = signInEmail.trim().toLowerCase();
    if (!emailLower.includes("@") || !emailLower.endsWith("@gmail.com")) {
      toast.error("Please enter a valid Gmail address (must contain @ and end with @gmail.com)");
      return;
    }
    setSignInLoading(true);
    try {
      await login(emailLower, signInPassword);
      toast.success("Welcome back to FoodMan Deluxe! 🍕");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSignInLoading(false);
    }
  };

  // Sign Up Form Submit
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    const emailLower = signUpEmail.trim().toLowerCase();
    if (!emailLower.includes("@") || !emailLower.endsWith("@gmail.com")) {
      toast.error("Please enter a valid Gmail address (must contain @ and end with @gmail.com)");
      return;
    }
    if (signUpPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setSignUpLoading(true);
    try {
      await register(signUpName.trim(), emailLower, signUpPassword, signUpPhone.trim());
      toast.success("Account created successfully! Welcome 🍕");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSignUpLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "85vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", position: "relative" }}>
      {/* Background Gradient */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 40%, rgba(255,107,53,0.08) 0%, transparent 60%)", pointerEvents: "none" }} />

      {/* Inject custom CSS for transitions */}
      <style>{`
        .auth-card-container {
          width: 800px;
          height: 480px;
          background: rgba(22, 22, 42, 0.65);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 28px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05);
          overflow: hidden;
          position: relative;
          display: flex;
        }

        .auth-form-side {
          width: 50%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 1.5rem 2.2rem;
          background: rgba(30, 41, 59, 0.45);
          transition: all 0.9s cubic-bezier(0.77, 0, 0.175, 1);
        }

        .auth-overlay-panel {
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          overflow: hidden;
          transition: transform 0.9s cubic-bezier(0.77, 0, 0.175, 1);
          z-index: 10;
        }

        .auth-overlay-inner {
          width: 200%;
          height: 100%;
          position: relative;
          left: 0;
          display: flex;
          transition: transform 0.9s cubic-bezier(0.77, 0, 0.175, 1);
          background: linear-gradient(135deg, rgba(15, 15, 25, 0.48) 0%, rgba(20, 20, 35, 0.42) 100%), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS0bZP6P7OKNRmomo0jwuDUcNG1QgK-hWvUktRvZoVdtev6RDSe5peKPgA&s=10') center/cover no-repeat;
        }

        .overlay-slide {
          width: 50%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 2rem;
          text-align: center;
          color: white;
          position: relative;
        }

        /* Slide layout styles depending on active state */
        .auth-overlay-panel.active-signup {
          transform: translateX(0%);
        }
        .auth-overlay-panel.active-signin {
          transform: translateX(100%);
        }

        .auth-overlay-inner.active-signup {
          transform: translateX(0%);
        }
        .auth-overlay-inner.active-signin {
          transform: translateX(-50%);
        }

        .btn-overlay-toggle {
          background: transparent;
          border: 2px solid white;
          color: white;
          font-weight: 700;
          padding: 0.8rem 2rem;
          border-radius: 12px;
          cursor: pointer;
          font-size: 0.95rem;
          margin-top: 1.8rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-overlay-toggle:hover {
          background: white;
          color: var(--color-primary);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .btn-overlay-toggle:active {
          transform: translateY(0);
        }

        .mobile-toggle-btn {
          color: var(--color-primary);
          background: none;
          border: none;
          font-weight: 700;
          cursor: pointer;
          font-size: 0.9rem;
          padding: 0.2rem;
          transition: color 0.2s;
        }
        .mobile-toggle-btn:hover {
          text-decoration: underline;
        }
      `}</style>

      {isMobile ? (
        /* ── Mobile Form Card View ── */
        <div className="glass animate-fade-in-up" style={{ maxWidth: "440px", width: "100%", padding: "2.5rem 2rem", borderRadius: "24px", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.4rem" }}>
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>
              {isSignUp ? "Join FoodMan Deluxe today" : "Sign in to your FoodMan account"}
            </p>
          </div>

          {isSignUp ? (
            /* Sign Up Form */
            <form onSubmit={handleSignUpSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Full Name</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineUser style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="text" value={signUpName} onChange={(e) => setSignUpName(e.target.value)} placeholder="John Doe" className="input-field" style={{ paddingLeft: "2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Email Address</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="email" value={signUpEmail} onChange={(e) => setSignUpEmail(e.target.value)} placeholder="yourname@gmail.com" className="input-field" style={{ paddingLeft: "2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Phone Number</label>
                <div style={{ position: "relative" }}>
                  <HiOutlinePhone style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="tel" value={signUpPhone} onChange={(e) => setSignUpPhone(e.target.value)} placeholder="+91 98765 43210" className="input-field" style={{ paddingLeft: "2.5rem" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineLockClosed style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="password" value={signUpPassword} onChange={(e) => setSignUpPassword(e.target.value)} placeholder="Min 6 characters" className="input-field" style={{ paddingLeft: "2.5rem" }} required />
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={signUpLoading} style={{ width: "100%", padding: "0.85rem", fontSize: "0.95rem", opacity: signUpLoading ? 0.7 : 1, marginTop: "0.5rem" }}>
                {signUpLoading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          ) : (
            /* Sign In Form */
            <form onSubmit={handleSignInSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Email Address</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="email" value={signInEmail} onChange={(e) => setSignInEmail(e.target.value)} placeholder="yourname@gmail.com" className="input-field" style={{ paddingLeft: "2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem", display: "block", color: "var(--color-text-muted)" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineLockClosed style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type={showSignInPass ? "text" : "password"} value={signInPassword} onChange={(e) => setSignInPassword(e.target.value)} placeholder="Enter password" className="input-field" style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }} required />
                  <button type="button" onClick={() => setShowSignInPass(!showSignInPass)} style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "var(--color-text-muted)", cursor: "pointer" }}>
                    {showSignInPass ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={signInLoading} style={{ width: "100%", padding: "0.85rem", fontSize: "0.95rem", opacity: signInLoading ? 0.7 : 1 }}>
                {signInLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          )}

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button className="mobile-toggle-btn" onClick={() => handleToggle(!isSignUp)}>
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      ) : (
        /* ── Desktop Split Sliding Panel View ── */
        <div className="auth-card-container animate-fade-in-up">

          {/* LEFT FORM SIDE: Sign In */}
          <div className="auth-form-side" style={{ opacity: isSignUp ? 0 : 1, zIndex: isSignUp ? 1 : 5 }}>
            <div style={{ marginBottom: "1.2rem" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, color: "#fff", marginBottom: "0.2rem" }}>
                Sign In
              </h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                Access your premium restaurant experiences.
              </p>
            </div>
            <form onSubmit={handleSignInSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.3rem", display: "block", color: "var(--color-text-muted)" }}>Email Address</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="email" value={signInEmail} onChange={(e) => setSignInEmail(e.target.value)} placeholder="yourname@gmail.com" className="input-field" style={{ paddingLeft: "2.5rem", padding: "0.65rem 1rem 0.65rem 2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.3rem", display: "block", color: "var(--color-text-muted)" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineLockClosed style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type={showSignInPass ? "text" : "password"} value={signInPassword} onChange={(e) => setSignInPassword(e.target.value)} placeholder="Enter password" className="input-field" style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem", padding: "0.65rem 2.5rem 0.65rem 2.5rem" }} required />
                  <button type="button" onClick={() => setShowSignInPass(!showSignInPass)} style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "var(--color-text-muted)", cursor: "pointer" }}>
                    {showSignInPass ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={signInLoading} style={{ padding: "0.75rem", fontSize: "0.9rem", opacity: signInLoading ? 0.7 : 1, marginTop: "0.4rem" }}>
                {signInLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>

          {/* RIGHT FORM SIDE: Sign Up */}
          <div className="auth-form-side" style={{ opacity: isSignUp ? 1 : 0, zIndex: isSignUp ? 5 : 1 }}>
            <div style={{ marginBottom: "1rem" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, color: "#fff", marginBottom: "0.2rem" }}>
                Create Account
              </h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                Start your gourmet digital food journey now.
              </p>
            </div>
            <form onSubmit={handleSignUpSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.2rem", display: "block", color: "var(--color-text-muted)" }}>Full Name</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineUser style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="text" value={signUpName} onChange={(e) => setSignUpName(e.target.value)} placeholder="John Doe" className="input-field" style={{ paddingLeft: "2.5rem", padding: "0.6rem 1rem 0.6rem 2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.2rem", display: "block", color: "var(--color-text-muted)" }}>Email Address</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="email" value={signUpEmail} onChange={(e) => setSignUpEmail(e.target.value)} placeholder="yourname@gmail.com" className="input-field" style={{ paddingLeft: "2.5rem", padding: "0.6rem 1rem 0.6rem 2.5rem" }} required />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.2rem", display: "block", color: "var(--color-text-muted)" }}>Phone Number</label>
                <div style={{ position: "relative" }}>
                  <HiOutlinePhone style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="tel" value={signUpPhone} onChange={(e) => setSignUpPhone(e.target.value)} placeholder="+91 98765 43210" className="input-field" style={{ paddingLeft: "2.5rem", padding: "0.6rem 1rem 0.6rem 2.5rem" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.2rem", display: "block", color: "var(--color-text-muted)" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineLockClosed style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                  <input type="password" value={signUpPassword} onChange={(e) => setSignUpPassword(e.target.value)} placeholder="Min 6 characters" className="input-field" style={{ paddingLeft: "2.5rem", padding: "0.6rem 1rem 0.6rem 2.5rem" }} required />
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={signUpLoading} style={{ padding: "0.75rem", fontSize: "0.9rem", opacity: signUpLoading ? 0.7 : 1, marginTop: "0.3rem" }}>
                {signUpLoading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          </div>

          {/* SLIDING OVERLAY CONTAINER */}
          <div className={`auth-overlay-panel ${isSignUp ? "active-signup" : "active-signin"}`}>
            <div className={`auth-overlay-inner ${isSignUp ? "active-signup" : "active-signin"}`}>

              {/* Overlay Left Slide (Welcome panel when Sign Up is active, overlays left Sign In) */}
              <div className="overlay-slide">
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.8rem" }}>
                  Already a Member?
                </h2>
                <p style={{ fontSize: "0.85rem", lineHeight: 1.5, opacity: 0.9, maxWidth: "250px" }}>
                  To keep connected with us, please sign in with your personal credentials.
                </p>
                <button className="btn-overlay-toggle" style={{ padding: "0.6rem 1.6rem", fontSize: "0.85rem", marginTop: "1.2rem" }} onClick={() => handleToggle(false)}>
                  <HiOutlineArrowLeft /> Sign In
                </button>
              </div>

              {/* Overlay Right Slide (Welcome panel when Sign In is active, overlays right Sign Up) */}
              <div className="overlay-slide">
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.85rem" }}>
                  New Here?
                </h2>
                <p style={{ fontSize: "0.85rem", lineHeight: 1.5, opacity: 0.9, maxWidth: "250px" }}>
                  Enter your details and start a premium food experience with FoodMan Deluxe.
                </p>
                <button className="btn-overlay-toggle" style={{ padding: "0.6rem 1.6rem", fontSize: "0.85rem", marginTop: "1.2rem" }} onClick={() => handleToggle(true)}>
                  Create Account <HiOutlineArrowRight />
                </button>
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default LoginPage;
