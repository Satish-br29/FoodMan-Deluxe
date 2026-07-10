import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineShieldCheck,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import toast from "react-hot-toast";

/* ── Password input with show/hide ─────────────────────── */
const PasswordInput = ({ placeholder, value, onChange, required }) => {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <input
        type={show ? "text" : "password"}
        className="input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        style={{ paddingRight: "2.8rem" }}
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        style={{
          position: "absolute", right: "0.9rem", top: "50%",
          transform: "translateY(-50%)", background: "none",
          border: "none", cursor: "pointer", color: "var(--color-text-muted)",
          display: "flex",
        }}
      >
        {show ? <HiOutlineEyeOff size={17} /> : <HiOutlineEye size={17} />}
      </button>
    </div>
  );
};

/* ── Admin Settings Page ───────────────────────────────── */
const AdminSettingsPage = () => {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || "",
  });
  const [profileLoading, setProfileLoading] = useState(false);

  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [pwLoading, setPwLoading] = useState(false);

  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  /* ── Update profile name ────────────────────────────── */
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!profile.name.trim()) { toast.error("Name cannot be empty"); return; }
    setProfileLoading(true);
    try {
      await updateUser({ name: profile.name.trim() });
      toast.success("Profile updated successfully! ✓");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update profile");
    } finally {
      setProfileLoading(false);
    }
  };

  /* ── Change password ────────────────────────────────── */
  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (!passwords.current) { toast.error("Enter your current password"); return; }
    if (passwords.new.length < 6) { toast.error("New password must be at least 6 characters"); return; }
    if (passwords.new !== passwords.confirm) { toast.error("New passwords do not match"); return; }
    setPwLoading(true);
    try {
      await updateUser({ currentPassword: passwords.current, newPassword: passwords.new });
      toast.success("Password changed successfully! ✓");
      setPasswords({ current: "", new: "", confirm: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to change password");
    } finally {
      setPwLoading(false);
    }
  };

  const toggle2FA = () => {
    setIs2FAEnabled((prev) => {
      toast(`2FA ${!prev ? "Enabled" : "Disabled"}`, { icon: !prev ? "🔐" : "🔓" });
      return !prev;
    });
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      <h1 className="section-title">Account Settings</h1>
      <p className="section-subtitle">Manage your admin security and personal credentials.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>

        {/* ── Profile Information ── */}
        <div className="glass" style={{ padding: "2rem", borderRadius: "16px" }}>
          <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "1.2rem", fontWeight: 600 }}>
            <HiOutlineUser style={{ color: "var(--color-primary)" }} /> Profile Information
          </h2>
          <form onSubmit={handleProfileUpdate} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

            {/* Name */}
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <HiOutlineUser style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email (read-only) */}
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
                  type="email"
                  className="input-field"
                  style={{ paddingLeft: "2.5rem", opacity: 0.6, cursor: "not-allowed" }}
                  value={user?.email || ""}
                  disabled
                  title="Email cannot be changed here"
                />
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.3rem" }}>
                Contact the system administrator to change your email.
              </p>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ marginTop: "0.5rem", opacity: profileLoading ? 0.7 : 1 }}
              disabled={profileLoading}
            >
              {profileLoading ? "Saving…" : "Update Profile"}
            </button>
          </form>
        </div>

        {/* ── Security & Password ── */}
        <div className="glass" style={{ padding: "2rem", borderRadius: "16px" }}>
          <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "1.2rem", fontWeight: 600 }}>
            <HiOutlineLockClosed style={{ color: "var(--color-primary)" }} /> Security &amp; Password
          </h2>
          <form onSubmit={handlePasswordUpdate} style={{ display: "flex", flexDirection: "column", gap: "1.2rem", marginBottom: "2rem" }}>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                Current Password
              </label>
              <PasswordInput
                placeholder="Your current password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                New Password
              </label>
              <PasswordInput
                placeholder="Min. 6 characters"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                Confirm New Password
              </label>
              <PasswordInput
                placeholder="Re-enter new password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                required
              />
              {passwords.confirm && passwords.new !== passwords.confirm && (
                <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "0.3rem" }}>✗ Passwords do not match.</p>
              )}
              {passwords.confirm && passwords.new === passwords.confirm && passwords.new && (
                <p style={{ fontSize: "0.8rem", color: "#22c55e", marginTop: "0.3rem" }}>✓ Passwords match!</p>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ marginTop: "0.5rem", opacity: pwLoading ? 0.7 : 1 }}
              disabled={pwLoading}
            >
              {pwLoading ? "Changing…" : "Change Password"}
            </button>
          </form>

          {/* 2FA toggle */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", fontSize: "1rem", fontWeight: 600 }}>
              <HiOutlineShieldCheck style={{ color: "var(--color-primary)" }} /> Two-Factor Authentication
            </h3>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.05)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>Require 2FA</p>
                <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.2rem" }}>Adds an extra layer of security</p>
              </div>
              <button
                type="button"
                onClick={toggle2FA}
                style={{
                  width: "48px", height: "26px", borderRadius: "20px",
                  background: is2FAEnabled ? "var(--color-success)" : "rgba(255,255,255,0.2)",
                  position: "relative", cursor: "pointer", border: "none",
                  transition: "background 0.3s",
                }}
              >
                <span style={{
                  position: "absolute", top: "3px",
                  left: is2FAEnabled ? "24px" : "3px",
                  width: "20px", height: "20px",
                  background: "#fff", borderRadius: "50%",
                  transition: "left 0.3s", boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                }} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminSettingsPage;
