import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLockClosed,
  HiOutlineBell,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineTrash,
  HiOutlineExclamationCircle,
} from "react-icons/hi";
import toast from "react-hot-toast";

/* ── Toggle switch ─────────────────────────────────────── */
const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={onChange}
    style={{
      width: "52px", height: "28px", borderRadius: "20px",
      background: checked ? "var(--color-primary)" : "rgba(255,255,255,0.15)",
      position: "relative", cursor: "pointer", border: "none",
      transition: "background 0.3s", flexShrink: 0,
      boxShadow: checked ? "0 0 12px rgba(255,107,53,0.4)" : "none",
    }}
  >
    <span style={{
      position: "absolute", top: "4px",
      left: checked ? "26px" : "4px",
      width: "20px", height: "20px",
      background: "#fff", borderRadius: "50%",
      transition: "left 0.3s", boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    }} />
  </button>
);

/* ── Password input with show/hide toggle ──────────────── */
const PasswordInput = ({ placeholder, value, onChange, required }) => {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <HiOutlineLockClosed style={{
        position: "absolute", left: "1rem", top: "50%",
        transform: "translateY(-50%)", color: "var(--color-text-muted)",
      }} />
      <input
        className="input-field"
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        style={{ paddingLeft: "2.5rem", paddingRight: "2.8rem" }}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        style={{
          position: "absolute", right: "0.9rem", top: "50%",
          transform: "translateY(-50%)", background: "none",
          border: "none", cursor: "pointer",
          color: "var(--color-text-muted)", display: "flex",
        }}
        tabIndex={-1}
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <HiOutlineEyeOff size={17} /> : <HiOutlineEye size={17} />}
      </button>
    </div>
  );
};

/* ── Main Settings Page ────────────────────────────────── */
const SettingsPage = () => {
  const { user, updateUser, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [profileLoading, setProfileLoading] = useState(false);

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });
  const [pwLoading, setPwLoading] = useState(false);

  const [prefs, setPrefs] = useState({ emailReceipts: true, smsAlerts: false });

  // Delete flow states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteStep, setDeleteStep] = useState(1);
  const [deleteReason, setDeleteReason] = useState("");
  const [otherReasonText, setOtherReasonText] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);

  const deleteReasons = [
    "I found a better service",
    "Too expensive / not enough offers",
    "Technical issues / app crashes",
    "Privacy concerns",
    "Other (please specify below)",
  ];

  /* ── Save profile ─────────────────────────────────────── */
  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profile.name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    setProfileLoading(true);
    try {
      await updateUser({ name: profile.name.trim(), phone: profile.phone.trim() });
      toast.success("Profile updated successfully! ✓");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update profile");
    } finally {
      setProfileLoading(false);
    }
  };

  /* ── Change password ──────────────────────────────────── */
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!passwords.current) {
      toast.error("Please enter your current password");
      return;
    }
    if (passwords.newPass.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      toast.error("Passwords do not match");
      return;
    }
    setPwLoading(true);
    try {
      await updateUser({
        currentPassword: passwords.current,
        newPassword: passwords.newPass,
      });
      toast.success("Password changed successfully! ✓");
      setPasswords({ current: "", newPass: "", confirm: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to change password");
    } finally {
      setPwLoading(false);
    }
  };

  /* ── Handle Account Deletion ─────────────────────────── */
  const handleAccountDelete = async () => {
    setDeleteLoading(true);
    try {
      const response = await deleteAccount();
      toast.success(response.message || "Your account is schedule to delete", {
        duration: 5000,
        icon: "🗑️"
      });
      setIsDeleteModalOpen(false);
      navigate("/");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Account deletion failed");
    } finally {
      setDeleteLoading(false);
    }
  };

  const passwordsMatch =
    passwords.confirm && passwords.newPass && passwords.newPass === passwords.confirm;
  const passwordsMismatch =
    passwords.confirm && passwords.newPass !== passwords.confirm;

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <h1 className="section-title" style={{ fontSize: "2rem" }}>Account Settings</h1>
      <p className="section-subtitle">Manage your personal info and preferences.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>

        {/* ── Personal Information ── */}
        <div className="glass" style={{ padding: "2rem", borderRadius: "20px" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <HiOutlineUser style={{ color: "var(--color-primary)" }} /> Personal Information
          </h2>
          <form onSubmit={handleProfileSave} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

            {/* Full Name */}
            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <HiOutlineUser style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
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
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <HiOutlineMail style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
                  className="input-field"
                  style={{ paddingLeft: "2.5rem", opacity: 0.6, cursor: "not-allowed" }}
                  value={user?.email || ""}
                  disabled
                  title="Email cannot be changed"
                />
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.3rem" }}>
                Contact support to change your email.
              </p>
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                Phone Number
              </label>
              <div style={{ position: "relative" }}>
                <HiOutlinePhone style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
                <input
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                  placeholder="+91 98765 43210"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  type="tel"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: "0.8rem", opacity: profileLoading ? 0.7 : 1 }}
              disabled={profileLoading}
            >
              {profileLoading ? "Saving…" : "Save Profile"}
            </button>
          </form>
        </div>

        {/* ── Change Password ── */}
        <div className="glass" style={{ padding: "2rem", borderRadius: "20px" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <HiOutlineLockClosed style={{ color: "var(--color-primary)" }} /> Change Password
          </h2>
          <form onSubmit={handlePasswordChange} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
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
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                New Password
              </label>
              <PasswordInput
                placeholder="Min. 6 characters"
                value={passwords.newPass}
                onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                Confirm New Password
              </label>
              <PasswordInput
                placeholder="Re-enter new password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                required
              />
              {passwordsMismatch && (
                <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "0.3rem" }}>✗ Passwords do not match.</p>
              )}
              {passwordsMatch && (
                <p style={{ fontSize: "0.8rem", color: "#22c55e", marginTop: "0.3rem" }}>✓ Passwords match!</p>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: "0.8rem", opacity: pwLoading ? 0.7 : 1 }}
              disabled={pwLoading}
            >
              {pwLoading ? "Changing…" : "Change Password"}
            </button>
          </form>
        </div>

      </div>

      {/* ── Notification Preferences ── */}
      <div className="glass" style={{ padding: "2rem", borderRadius: "20px", marginTop: "2rem" }}>
        <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <HiOutlineBell style={{ color: "var(--color-primary)" }} /> Notification Preferences
        </h2>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "1.8rem" }}>
          Choose how you'd like to receive updates about your orders.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {[
            { key: "emailReceipts", icon: "📧", label: "Email Order Receipts", desc: "Receive a detailed invoice for every order to your email." },
            { key: "smsAlerts",     icon: "📲", label: "SMS Delivery Alerts",  desc: "Get an SMS when your order is out for delivery or confirmed." },
          ].map(({ key, icon, label, desc }) => (
            <div
              key={key}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "14px", padding: "1.2rem 1.5rem", gap: "1rem" }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span>{icon}</span> {label}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.25rem" }}>{desc}</p>
              </div>
              <Toggle
                checked={prefs[key]}
                onChange={() => {
                  const next = !prefs[key];
                  setPrefs({ ...prefs, [key]: next });
                  toast(next ? `${label} enabled` : `${label} disabled`, { icon: next ? "🔔" : "🔕" });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Danger Zone ── */}
      {user?.role === "customer" && (
        <div className="glass" style={{ padding: "2rem", borderRadius: "20px", marginTop: "2rem", border: "1px solid rgba(239, 68, 68, 0.25)" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem", color: "#ef4444" }}>
            <HiOutlineTrash /> Danger Zone
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
            Permanently delete your profile, reservations, wallet data, and order history from FoodMan Deluxe. This action is irreversible.
          </p>
          <button
            type="button"
            onClick={() => {
              setDeleteStep(1);
              setDeleteReason("");
              setOtherReasonText("");
              setIsDeleteModalOpen(true);
            }}
            style={{
              background: "linear-gradient(135deg, #ef4444, #dc2626)",
              color: "white",
              fontWeight: 600,
              padding: "0.75rem 1.5rem",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 15px rgba(239, 68, 68, 0.2)"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            Delete Account
          </button>
        </div>
      )}

      {/* ── Premium Account Deletion Modal ── */}
      {isDeleteModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(10, 10, 20, 0.85)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "1rem",
          }}
        >
          {/* Modal Card */}
          <div
            className="glass"
            style={{
              maxWidth: "520px",
              width: "100%",
              borderRadius: "28px",
              background: "rgba(22, 22, 42, 0.95)",
              border: "1px solid rgba(239, 68, 68, 0.25)",
              boxShadow: "0 25px 60px -15px rgba(239, 68, 68, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
              padding: "2.5rem 2.2rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Ambient Red Glow Backlight */}
            <div style={{
              position: "absolute",
              top: "-80px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "200px",
              height: "200px",
              background: "radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            {/* Header / Icon */}
            <div style={{ textAlign: "center", marginBottom: "1.8rem" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.2rem",
                }}
              >
                <HiOutlineExclamationCircle style={{ color: "#ef4444", fontSize: "2rem" }} />
              </div>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
                {deleteStep === 1 ? "Help Us Improve" : "Delete Your Account?"}
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.4rem" }}>
                {deleteStep === 1 
                  ? "We are sorry to see you go. Please let us know the main reason you are leaving:"
                  : "Are you sure to delete your account from FoodMan Deluxe?"
                }
              </p>
            </div>

            {/* Step 1: Selection & Input */}
            {deleteStep === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", marginBottom: "2rem" }}>
                {deleteReasons.map((reason) => {
                  const isSelected = deleteReason === reason;
                  return (
                    <label
                      key={reason}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.8rem",
                        padding: "1rem",
                        borderRadius: "14px",
                        background: isSelected ? "rgba(239, 68, 68, 0.05)" : "rgba(255,255,255,0.02)",
                        border: isSelected ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(255,255,255,0.05)",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={e => {
                        if (!isSelected) {
                          e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                        }
                      }}
                      onMouseLeave={e => {
                        if (!isSelected) {
                          e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                        }
                      }}
                    >
                      <input
                        type="radio"
                        name="deleteReason"
                        checked={isSelected}
                        onChange={() => setDeleteReason(reason)}
                        style={{
                          accentColor: "#ef4444",
                          width: "16px",
                          height: "16px",
                        }}
                      />
                      <span style={{ fontSize: "0.9rem", color: isSelected ? "#fff" : "var(--color-text)" }}>
                        {reason}
                      </span>
                    </label>
                  );
                })}

                {/* Additional Text for 'Other' option */}
                {deleteReason.startsWith("Other") && (
                  <textarea
                    className="input-field"
                    placeholder="We read all feedback. Tell us how we can make FoodMan Deluxe better..."
                    value={otherReasonText}
                    onChange={(e) => setOtherReasonText(e.target.value)}
                    rows={3}
                    style={{
                      marginTop: "0.5rem",
                      resize: "none",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                      padding: "0.8rem 1rem",
                    }}
                  />
                )}
              </div>
            )}

            {/* Step 2: Confirmation Warning */}
            {deleteStep === 2 && (
              <div style={{ marginBottom: "2rem" }}>
                <div
                  style={{
                    background: "rgba(239, 68, 68, 0.05)",
                    border: "1px solid rgba(239, 68, 68, 0.15)",
                    borderRadius: "16px",
                    padding: "1.2rem",
                    textAlign: "left",
                  }}
                >
                  <h4 style={{ color: "#ef4444", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.4rem" }}>
                    Warning: Irreversible Action
                  </h4>
                  <p style={{ color: "rgba(239, 68, 68, 0.75)", fontSize: "0.8rem", lineHeight: 1.6 }}>
                    This action will permanently delete your user profile credentials, any active table reservations, your digital wallet balance, and your complete purchase history. You will not be able to retrieve this data.
                  </p>
                </div>
              </div>
            )}

            {/* Footer Buttons */}
            <div style={{ display: "flex", gap: "1rem" }}>
              {deleteStep === 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="btn-outline"
                    style={{
                      flex: 1,
                      padding: "0.8rem",
                      borderColor: "rgba(255, 255, 255, 0.15)",
                      color: "var(--color-text-muted)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--color-text-muted)";
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!deleteReason) {
                        toast.error("Please select a reason to continue");
                        return;
                      }
                      if (deleteReason.startsWith("Other") && !otherReasonText.trim()) {
                        toast.error("Please provide some details for your feedback");
                        return;
                      }
                      setDeleteStep(2);
                    }}
                    className="btn-primary"
                    style={{
                      flex: 1,
                      padding: "0.8rem",
                      background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                    }}
                  >
                    Next
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="btn-outline"
                    style={{
                      flex: 1,
                      padding: "0.8rem",
                      borderColor: "rgba(255, 255, 255, 0.15)",
                      color: "var(--color-text-muted)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--color-text-muted)";
                    }}
                  >
                    No, Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleAccountDelete}
                    disabled={deleteLoading}
                    style={{
                      flex: 1,
                      padding: "0.8rem",
                      background: "linear-gradient(135deg, #ef4444, #dc2626)",
                      color: "white",
                      fontWeight: 600,
                      borderRadius: "12px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 4px 15px rgba(239, 68, 68, 0.2)",
                      opacity: deleteLoading ? 0.7 : 1,
                    }}
                  >
                    {deleteLoading ? "Deleting…" : "Yes, Delete"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
